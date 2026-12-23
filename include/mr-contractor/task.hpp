#pragma once

#include <array>
#include <atomic>
#include <chrono>
#include <cstddef>
#include <exception>
#include <memory>
#include <stdexcept>
#include <thread>
#include <utility>

#include "mr-contractor/def.hpp"
#include "mr-contractor/executor.hpp"

namespace mr::detail {
  // Contract callbacks capture the task. A callback may still be queued or
  // running after wait() returns, so destruction waits until every callback
  // that observed the task as alive has finished.
  struct CallbackGate {
    std::atomic<bool> alive{true};
    std::atomic<int> inflight{0};
  };

  template <std::size_t N>
  void hold_stages(std::array<std::atomic<bool>, N> &claimed) {
    for (auto &flag : claimed) {
      flag.store(true, std::memory_order_relaxed);
    }
  }

  inline void retire_gate(CallbackGate &gate) {
    gate.alive.store(false, std::memory_order_seq_cst);
    while (auto seen = gate.inflight.load(std::memory_order_seq_cst)) {
      gate.inflight.wait(seen, std::memory_order_seq_cst);
    }
  }

  // A released slot stays occupied until the release runs. Nested tasks are
  // created and destroyed on every stage, so the destructor must not wait for
  // that release. If the group is momentarily full, creation waits until a
  // slot comes back. An external thread only yields while workers are running:
  // running an unrelated contract here could deadlock a caller that holds a
  // lock. With no workers, this thread is the only one that can reclaim a
  // released slot, so it runs the queued release itself. If the queue is empty
  // and the group is still full, live tasks hold the slots and creation throws.
  template <typename Work>
  Contract make_contract(Work &&work) {
    auto &executor = Executor::get();
    auto const deadline = std::chrono::steady_clock::now() + std::chrono::seconds(2);
    for (;;) {
      if (auto contract = executor.group.create_contract(std::forward<Work>(work))) {
        return contract;
      }
      if (!Executor::workers_running()) {
        if (!executor.group.execute_next_contract()) {
          if (auto contract = executor.group.create_contract(std::forward<Work>(work))) {
            return contract;
          }
          throw std::runtime_error("mr-contractor: work contract group is full");
        }
        continue;
      }
      if (executor.waiter_should_help()) {
        executor.help();
      } else {
        std::this_thread::yield();
      }
      if (std::chrono::steady_clock::now() >= deadline) {
        if (auto contract = executor.group.create_contract(std::forward<Work>(work))) {
          return contract;
        }
        throw std::runtime_error("mr-contractor: work contract group is full");
      }
    }
  }

  // TODO:
  //    - introduce `DeferredTask`, which takes `getter` instead of `initial`
  //        - make `NestedTaskT` concept which is Deferred<Par/Seq>Task
  template <typename ResultT>
    struct TaskBase {
      TaskBase() = default;
      virtual ~TaskBase() = default;

      // customization points
      [[nodiscard]]
      virtual ResultT    result()        = 0;
      virtual void       update_object() = 0;
      virtual TaskBase & schedule()      = 0;
      virtual TaskBase & wait()          = 0;

      TaskBase & execute() {
        return schedule().wait();
      }
    };

  // `NumOfTasks` must be a std::integral_constant instance to make `mr::InstanceOf<SeqTaskImpl>` work
  template <typename NumOfTasks, typename VariantT, std::copyable InputT, typename ResultT>
    struct SeqTaskImpl : TaskBase<ResultT> {
      static constexpr auto size = NumOfTasks::value;

      InputT _initial;

      FunctionWrapper<InputT(void)> _getter = [this]() -> InputT { return _initial; };
      std::unique_ptr<VariantT> _object;

      std::array<Contract, size> contracts {};
      std::array<FunctionWrapper<void()>, size> stage_fns {};
      std::array<std::atomic<bool>, size> claimed_ {};
      std::atomic<std::size_t> next_stage_{0};
      std::shared_ptr<CallbackGate> gate_ = std::make_shared<CallbackGate>();

      std::atomic_flag completion_flag{};
      std::atomic<bool> failed_{false};
      std::exception_ptr exception_{};

      SeqTaskImpl() {
        hold_stages(claimed_);
      }
      ~SeqTaskImpl() override {
        if (gate_) {
          retire_gate(*gate_);
          for (auto &contract : contracts) {
            contract.release();
          }
        }
      }

      SeqTaskImpl(InputT initial)
        : _initial(std::move(initial))
      {
        hold_stages(claimed_);
      }

      SeqTaskImpl(FunctionWrapper<InputT()> getter)
        : _getter(std::move(getter))
      {
        hold_stages(claimed_);
      }

      SeqTaskImpl(const SeqTaskImpl&) = delete;
      SeqTaskImpl& operator=(const SeqTaskImpl&) = delete;

      SeqTaskImpl(SeqTaskImpl&& other) noexcept
        : _initial(std::move(other._initial))
        , _getter(std::move(other._getter))
        , _object(std::move(other._object))
        , contracts(std::move(other.contracts))
        , stage_fns(std::move(other.stage_fns))
        , gate_(std::move(other.gate_))
        , next_stage_(other.next_stage_.load())
        , completion_flag(other.completion_flag.test())
        , failed_(other.failed_.load())
        , exception_(std::move(other.exception_)) {
          for (std::size_t i = 0; i < size; ++i) {
            claimed_[i].store(other.claimed_[i].load());
            other.claimed_[i].store(false);
          }
          other.completion_flag.clear();
          other.failed_.store(false);
          other.next_stage_.store(0);
      }
      SeqTaskImpl& operator=(SeqTaskImpl&& other) noexcept {
        if (this != &other) {
          _initial = std::move(other._initial);
          _getter = std::move(other._getter);
          _object = std::move(other._object);
          contracts = std::move(other.contracts);
          stage_fns = std::move(other.stage_fns);
          gate_ = std::move(other.gate_);
          next_stage_.store(other.next_stage_.load());
          other.next_stage_.store(0);
          for (std::size_t i = 0; i < size; ++i) {
            claimed_[i].store(other.claimed_[i].load());
            other.claimed_[i].store(false);
          }
          if (other.completion_flag.test()) {
            completion_flag.test_and_set();
          }
          else {
            completion_flag.clear();
          }
          other.completion_flag.clear();
          failed_.store(other.failed_.load());
          other.failed_.store(false);
          exception_ = std::move(other.exception_);
        }
        return *this;
      }

      void store_exception(std::exception_ptr error) {
        if (!failed_.exchange(true, std::memory_order_relaxed)) {
          exception_ = std::move(error);
        }
      }

      void rethrow_if_failed() {
        if (failed_.load(std::memory_order_acquire)) {
          std::rethrow_exception(exception_);
        }
      }

      bool run_stage(std::size_t index) {
        if (claimed_[index].exchange(true, std::memory_order_acq_rel)) {
          return false;
        }
        stage_fns[index]();
        return true;
      }

      bool try_advance() {
        auto index = next_stage_.load(std::memory_order_acquire);
        if (index >= size || claimed_[index].load(std::memory_order_acquire)) {
          return false;
        }
        return run_stage(index);
      }

      // Stages start claimed, so a waiter cannot run the next stage until this
      // schedule clears that claim. Clearing the claim after the stage has
      // already run would let the stage run a second time.
      void schedule_stage(std::size_t index) {
        if (!contracts[index]) {
          contracts[index] = make_contract(
            [gate = gate_, this, index]() {
              gate->inflight.fetch_add(1, std::memory_order_seq_cst);
              if (gate->alive.load(std::memory_order_seq_cst)) {
                run_stage(index);
              }
              if (gate->inflight.fetch_sub(1, std::memory_order_seq_cst) == 1) {
                gate->inflight.notify_all();
              }
            }
          );
        }
        claimed_[index].store(false, std::memory_order_release);
        contracts[index].schedule();
      }

      void update_object() override final {
        this->completion_flag.clear();
        failed_.store(false, std::memory_order_relaxed);
        exception_ = nullptr;
        next_stage_.store(0, std::memory_order_relaxed);
        _object = std::make_unique<VariantT>(_getter());
      }

      TaskBase<ResultT> & schedule() override final {
        update_object();
        schedule_stage(0);
        return *this;
      }

      TaskBase<ResultT> & wait() override final {
        Executor::wait_for(this->completion_flag, [this] { return try_advance(); });
        rethrow_if_failed();
        return *this;
      }

      [[nodiscard]] ResultT result() override final {
        rethrow_if_failed();
        auto &v = *_object.get();
        auto &r = std::get<ResultT>(v);

        return std::move(r);
      }
    };

  // `NumOfTasks` must be a std::integral_constant instance to make `mr::InstanceOf<ParTaskImpl>` work
  template <typename NumOfTasks, typename InputT, typename ResultT>
    struct ParTaskImpl : TaskBase<ResultT> {
      static constexpr auto size = NumOfTasks::value;

      InputT _initial;

      FunctionWrapper<InputT(void)> _getter = [this]() -> InputT { return _initial; };

      std::array<Contract, size> contracts {};
      std::array<FunctionWrapper<void()>, size> stage_fns {};
      std::array<std::atomic<bool>, size> claimed_ {};
      std::shared_ptr<CallbackGate> gate_ = std::make_shared<CallbackGate>();

      InputT _input;
      std::unique_ptr<ResultT> _object = std::make_unique<ResultT>();
      std::atomic_flag completion_flag{};
      std::atomic<std::size_t> pending_{size};
      std::atomic<bool> failed_{false};
      std::exception_ptr exception_{};

      ParTaskImpl() {
        hold_stages(claimed_);
      }
      ~ParTaskImpl() override {
        if (gate_) {
          retire_gate(*gate_);
          for (auto &contract : contracts) {
            contract.release();
          }
        }
      }

      ParTaskImpl(const ParTaskImpl &) = delete;
      ParTaskImpl & operator=(const ParTaskImpl &) = delete;
      ParTaskImpl(ParTaskImpl &&) = default;
      ParTaskImpl & operator=(ParTaskImpl &&) = default;

      ParTaskImpl(InputT initial)
        : _initial(std::move(initial))
      {
        hold_stages(claimed_);
      }

      ParTaskImpl(FunctionWrapper<InputT(void)> getter)
        : _getter(std::move(getter))
      {
        hold_stages(claimed_);
      }

      void store_exception(std::exception_ptr error) {
        if (!failed_.exchange(true, std::memory_order_relaxed)) {
          exception_ = std::move(error);
        }
      }

      void rethrow_if_failed() {
        if (failed_.load(std::memory_order_acquire)) {
          std::rethrow_exception(exception_);
        }
      }

      // The last stage publishes completion as its final access to the task.
      // A barrier completion callback would publish the flag while arrive()
      // still has to update the barrier, so a waiter could return and reuse
      // or destroy the task during that later access.
      void finish_stage() {
        if (pending_.fetch_sub(1, std::memory_order_acq_rel) == 1) {
          completion_flag.test_and_set(std::memory_order_release);
          completion_flag.notify_one();
        }
      }

      bool run_stage(std::size_t index) {
        if (claimed_[index].exchange(true, std::memory_order_acq_rel)) {
          return false;
        }
        stage_fns[index]();
        return true;
      }

      bool try_advance() {
        for (std::size_t index = 0; index < size; ++index) {
          if (!claimed_[index].load(std::memory_order_acquire) && run_stage(index)) {
            return true;
          }
        }
        return false;
      }

      void schedule_stage(std::size_t index) {
        if (!contracts[index]) {
          contracts[index] = make_contract(
            [gate = gate_, this, index]() {
              gate->inflight.fetch_add(1, std::memory_order_seq_cst);
              if (gate->alive.load(std::memory_order_seq_cst)) {
                run_stage(index);
              }
              if (gate->inflight.fetch_sub(1, std::memory_order_seq_cst) == 1) {
                gate->inflight.notify_all();
              }
            }
          );
        }
        claimed_[index].store(false, std::memory_order_release);
        contracts[index].schedule();
      }

      void update_object() override final {
        _input = _getter();
      }

      TaskBase<ResultT> & wait() override final {
        Executor::wait_for(this->completion_flag, [this] { return try_advance(); });
        rethrow_if_failed();
        return *this;
      }

      TaskBase<ResultT> & schedule() override final {
        this->completion_flag.clear();
        failed_.store(false, std::memory_order_relaxed);
        exception_ = nullptr;
        pending_.store(size, std::memory_order_relaxed);
        update_object();
        for (std::size_t index = 0; index < size; ++index) {
          schedule_stage(index);
        }
        return *this;
      }

      [[nodiscard]] ResultT result() override final {
        rethrow_if_failed();
        ResultT &r = *_object.get();
        return std::move(r);
      }
    };
}

namespace mr {
  // TODO: make `Task` `Awaitable`
  template <typename ResultT> using Task = std::unique_ptr<detail::TaskBase<ResultT>>;
}
