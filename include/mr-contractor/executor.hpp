#pragma once

#include <atomic>
#include <vector>
#include <thread>

#include "def.hpp"

namespace mr {
  struct Executor {
  public:
    inline static int threadcount = std::thread::hardware_concurrency();

    bcpp::work_contract_group group;
    std::vector<std::jthread> threads;

    static Executor & get() noexcept {
      static Executor executor {};
      return executor;
    }

    void thread_count(int n) {
      if (n != thread_count()) {
        resize(n);
      }
    }

    int thread_count() const {
      return threads.size();
    }

    // A nested task waits on the thread that is running its parent. That thread
    // has to keep executing contracts, or a deep nest can occupy every worker
    // and leave the leaf contracts with nobody to run them.
    // External waiters must not help: they can be holding a lock that a queued
    // stage needs, and running that stage here would deadlock the caller.
    void help() {
      // The synced work_contract returns false when no contract ran. The
      // previous library returned ~0 for that case, and a bool never equals
      // that sentinel, so an idle helper would spin without yielding.
      if (!group.execute_next_contract()) {
        std::this_thread::yield();
      }
    }

    bool waiter_should_help() const noexcept {
      return in_worker_ || threads.empty();
    }

    static bool workers_running() noexcept {
      return workers_running_.load(std::memory_order_acquire);
    }

    // `advance` may run a stage of the task being awaited. It must not run
    // unrelated queued contracts: an external waiter can be holding a lock
    // that some other stage needs.
    template <typename Advance>
    static void wait_for(std::atomic_flag &flag, Advance &&advance) {
      while (!flag.test(std::memory_order_acquire)) {
        if (advance()) {
          continue;
        }
        auto &executor = get();
        if (executor.waiter_should_help()) {
          executor.help();
        } else {
          flag.wait(false);
        }
      }
    }

  private:
    inline static thread_local bool in_worker_ = false;
    inline static std::atomic<bool> workers_running_{false};

    void resize(int n) {
      workers_running_.store(false, std::memory_order_release);
      threads.clear();
      threads.resize(n);
      workers_running_.store(n > 0, std::memory_order_release);
      for (int i = 0; i < n; i++) {
        threads[i] = std::jthread(
          [this](const auto &token) {
            in_worker_ = true;
            while (not token.stop_requested()) {
              group.execute_next_contract();
            }
          }
        );
      }
    }

    ~Executor() {
      workers_running_.store(false, std::memory_order_release);
      threads.clear();
    }

    Executor() noexcept {
      resize(threadcount);
    }
  };
}
