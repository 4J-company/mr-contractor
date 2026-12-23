#pragma once

#include <atomic>
#include <cstddef>
#include <exception>
#include <memory>

#include "mr-contractor/def.hpp"
#include "mr-contractor/executor.hpp"

namespace mr::detail {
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

      std::atomic_flag completion_flag{};
      std::atomic<bool> failed_{false};
      std::exception_ptr exception_{};

      SeqTaskImpl() = default;
      ~SeqTaskImpl() override = default;

      SeqTaskImpl(InputT initial)
        : _initial(std::move(initial))
      {}

      SeqTaskImpl(FunctionWrapper<InputT()> getter)
        : _getter(std::move(getter))
      {}

      SeqTaskImpl(const SeqTaskImpl&) = delete;
      SeqTaskImpl& operator=(const SeqTaskImpl&) = delete;

      SeqTaskImpl(SeqTaskImpl&& other) noexcept
        : _initial(std::move(other._initial))
        , _getter(std::move(other._getter))
        , _object(std::move(other._object))
        , contracts(std::move(other.contracts))
        , completion_flag(other.completion_flag.test())
        , failed_(other.failed_.load())
        , exception_(std::move(other.exception_)) {
          other.completion_flag.clear();
          other.failed_.store(false);
      }
      SeqTaskImpl& operator=(SeqTaskImpl&& other) noexcept {
        if (this != &other) {
          _initial = std::move(other._initial);
          _getter = std::move(other._getter);
          _object = std::move(other._object);
          contracts = std::move(other.contracts);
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

      void update_object() override final {
        this->completion_flag.clear();
        failed_.store(false, std::memory_order_relaxed);
        exception_ = nullptr;
        _object = std::make_unique<VariantT>(_getter());
      }

      TaskBase<ResultT> & schedule() override final {
        update_object();
        this->contracts.front().schedule();
        return *this;
      }

      TaskBase<ResultT> & wait() override final {
        Executor::wait_for(this->completion_flag);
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

      InputT _input;
      std::unique_ptr<ResultT> _object = std::make_unique<ResultT>();
      std::atomic_flag completion_flag{};
      std::atomic<std::size_t> pending_{size};
      std::atomic<bool> failed_{false};
      std::exception_ptr exception_{};

      ParTaskImpl() = default;
      ~ParTaskImpl() override = default;

      ParTaskImpl(const ParTaskImpl &) = delete;
      ParTaskImpl & operator=(const ParTaskImpl &) = delete;
      ParTaskImpl(ParTaskImpl &&) = default;
      ParTaskImpl & operator=(ParTaskImpl &&) = default;

      ParTaskImpl(InputT initial)
        : _initial(std::move(initial))
      {}

      ParTaskImpl(FunctionWrapper<InputT(void)> getter)
        : _getter(std::move(getter))
      {}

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

      void update_object() override final {
        _input = _getter();
      }

      TaskBase<ResultT> & wait() override final {
        Executor::wait_for(this->completion_flag);
        rethrow_if_failed();
        return *this;
      }

      TaskBase<ResultT> & schedule() override final {
        this->completion_flag.clear();
        failed_.store(false, std::memory_order_relaxed);
        exception_ = nullptr;
        pending_.store(size, std::memory_order_relaxed);
        update_object();
        for (auto &c : contracts) {
          c.schedule();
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
