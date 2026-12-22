#pragma once

#include <atomic>
#include <condition_variable>
#include <cstdint>
#include <exception>
#include <memory>
#include <mutex>
#include <thread>
#include <utility>
#include <vector>

#include "mr-contractor/task.hpp"

namespace mr {

struct DiscontinuousUpdate;
struct DeferredUpdate;

namespace detail {

template <typename Derived>
struct DiscontinuousUpdatePolicy {
  void update() {
    static_cast<Derived *>(this)->publish_ready(false);
  }
};

template <typename Derived>
struct DeferredUpdatePolicy {
  void update() {
    static_cast<Derived *>(this)->publish_ready(true);
  }
};

} // namespace detail

struct DiscontinuousUpdate {
  template <typename Derived>
  using Policy = detail::DiscontinuousUpdatePolicy<Derived>;
};

struct DeferredUpdate {
  template <typename Derived>
  using Policy = detail::DeferredUpdatePolicy<Derived>;
};

// Owns a task-produced object and republishes it at frame boundaries.
// A frame snapshots the published pointer, so every get() in that frame
// returns the same object. The previous object is destroyed only after every
// frame that could have observed it has ended.
template <typename T, typename Strategy = DiscontinuousUpdate>
class Reloadable : public Strategy::template Policy<Reloadable<T, Strategy>> {
  friend Strategy::template Policy<Reloadable<T, Strategy>>;

public:
  class Frame {
  public:
    Frame(Frame &&other) noexcept
      : owner_(std::exchange(other.owner_, nullptr))
      , snapshot_(std::exchange(other.snapshot_, nullptr))
      , id_(other.id_)
    {}

    Frame &operator=(Frame &&other) noexcept {
      if (this != &other) {
        release();
        owner_ = std::exchange(other.owner_, nullptr);
        snapshot_ = std::exchange(other.snapshot_, nullptr);
        id_ = other.id_;
      }
      return *this;
    }

    Frame(const Frame &) = delete;
    Frame &operator=(const Frame &) = delete;

    ~Frame() { release(); }

    [[nodiscard]] const T &get() const noexcept { return *snapshot_; }

  private:
    friend class Reloadable;

    Frame(Reloadable *owner, const T *snapshot, std::uint64_t id) noexcept
      : owner_(owner)
      , snapshot_(snapshot)
      , id_(id)
    {}

    void release() noexcept {
      if (owner_ != nullptr) {
        owner_->end_frame(id_);
        owner_ = nullptr;
        snapshot_ = nullptr;
      }
    }

    Reloadable *owner_ = nullptr;
    const T *snapshot_ = nullptr;
    std::uint64_t id_ = 0;
  };

  explicit Reloadable(Task<T> task)
    : task_(std::move(task))
  {
    task_->execute();
    slots_[0] = std::make_unique<T>(task_->result());
    published_.store(slots_[0].get(), std::memory_order_release);
    waiter_ = std::thread([this] { waiter_loop(); });
  }

  Reloadable(const Reloadable &) = delete;
  Reloadable &operator=(const Reloadable &) = delete;
  Reloadable(Reloadable &&) = delete;
  Reloadable &operator=(Reloadable &&) = delete;

  ~Reloadable() {
    {
      std::lock_guard lock(mutex_);
      stop_ = true;
    }
    cv_.notify_one();
    if (waiter_.joinable()) {
      waiter_.join();
    }
  }

  // Schedule the init task. Safe to call while frames are in flight.
  // A reload requested while one is already running is coalesced into one
  // follow-up reload.
  void reload() {
    {
      std::lock_guard lock(mutex_);
      reload_requested_ = true;
    }
    cv_.notify_one();
  }

  // True after a reload has finished and before update() publishes it.
  [[nodiscard]] bool has_pending_update() const {
    std::lock_guard lock(mutex_);
    return pending_ready_;
  }

  // Open a read region and snapshot the object this frame will observe.
  [[nodiscard]] Frame begin_frame() {
    std::uint64_t id = 0;
    {
      std::lock_guard lock(mutex_);
      id = next_frame_id_++;
      active_frames_.push_back(ActiveFrame{id, nullptr});
    }

    const T *snapshot = published_.load(std::memory_order_acquire);

    {
      std::lock_guard lock(mutex_);
      for (auto &frame : active_frames_) {
        if (frame.id == id) {
          frame.snapshot = snapshot;
          break;
        }
      }
    }

    return Frame{this, snapshot, id};
  }

private:
  struct ActiveFrame {
    std::uint64_t id = 0;
    const T *snapshot = nullptr;
  };

  void publish_ready(bool deferred) {
    std::exception_ptr error;
    {
      std::lock_guard lock(mutex_);
      reclaim_retired_locked();
      error = reload_error_;

      if (pending_ready_) {
        publish_pending_locked(deferred);
      }
    }

    if (error) {
      std::rethrow_exception(error);
    }
  }

  void publish_pending_locked(bool deferred) {

    if (deferred && !active_frames_.empty()) {
      if (deferred_failures_ < 2) {
        ++deferred_failures_;
        return;
      }
    }
    deferred_failures_ = 0;

    // Two slots: one live object and one retired object. A newer reload waits
    // until the retired slot can be reused.
    if (retired_ != nullptr) {
      return;
    }

    const int next_slot = 1 - live_slot_;
    slots_[next_slot] = std::move(pending_);
    pending_ready_ = false;

    T *previous = slots_[live_slot_].get();
    published_.store(slots_[next_slot].get(), std::memory_order_release);
    live_slot_ = next_slot;
    retired_ = previous;
    reclaim_retired_locked();
  }

  void end_frame(std::uint64_t id) noexcept {
    std::lock_guard lock(mutex_);
    for (auto it = active_frames_.begin(); it != active_frames_.end(); ++it) {
      if (it->id == id) {
        active_frames_.erase(it);
        break;
      }
    }
    reclaim_retired_locked();
  }

  void reclaim_retired_locked() {
    if (retired_ == nullptr) {
      return;
    }
    if (frame_may_observe_locked(retired_)) {
      return;
    }

    const int retired_slot = 1 - live_slot_;
    if (slots_[retired_slot].get() == retired_) {
      slots_[retired_slot].reset();
    }
    retired_ = nullptr;
  }

  [[nodiscard]] bool frame_may_observe_locked(const T *object) const {
    for (const auto &frame : active_frames_) {
      // A null snapshot means begin_frame() has registered the frame but has
      // not loaded the published pointer yet, so it may still observe object.
      if (frame.snapshot == nullptr || frame.snapshot == object) {
        return true;
      }
    }
    return false;
  }

  void waiter_loop() {
    for (;;) {
      {
        std::unique_lock lock(mutex_);
        cv_.wait(lock, [this] { return stop_ || reload_requested_; });
        if (stop_) {
          return;
        }
        reload_requested_ = false;
      }

      try {
        task_->schedule();
        task_->wait();
        auto fresh = std::make_unique<T>(task_->result());

        std::lock_guard lock(mutex_);
        pending_ = std::move(fresh);
        pending_ready_ = true;
        reload_error_ = nullptr;
      } catch (...) {
        // A getter, stage, result move, or allocation failure must not escape
        // the thread entry function. The published object stays unchanged.
        std::lock_guard lock(mutex_);
        reload_error_ = std::current_exception();
      }
    }
  }

  Task<T> task_;
  std::unique_ptr<T> slots_[2];
  std::atomic<T *> published_{nullptr};

  std::unique_ptr<T> pending_;
  bool pending_ready_ = false;
  int live_slot_ = 0;
  T *retired_ = nullptr;
  int deferred_failures_ = 0;
  std::exception_ptr reload_error_;

  mutable std::mutex mutex_;
  std::condition_variable cv_;
  std::vector<ActiveFrame> active_frames_;
  std::uint64_t next_frame_id_ = 1;
  bool reload_requested_ = false;
  bool stop_ = false;
  std::thread waiter_;
};

} // namespace mr
