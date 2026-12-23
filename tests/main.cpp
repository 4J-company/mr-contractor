#include <gtest/gtest.h>

#include <atomic>
#include <chrono>
#include <mutex>
#include <stdexcept>
#include <thread>
#include <vector>

#include <mr-contractor/contractor.hpp>

using namespace std::literals;
using namespace mr;

// Helper functions for testing
auto add_one = [](int x) { return x + 1; };
auto multiply_by_two = [](int x) { return x * 2; };
auto to_string = [](int x) { return std::to_string(x); };

TEST(SequenceTest, SingleStage) {
  auto seq = Sequence {add_one};
  auto task = mr::apply(seq, 5);
  task->schedule().wait();
  EXPECT_EQ(task->result(), 6);
}

TEST(SequenceTest, MultiStage) {
  auto seq = Sequence {add_one, multiply_by_two};
  auto task = mr::apply(seq, 5);
  task->schedule().wait();
  EXPECT_EQ(task->result(), 12);
}


TEST(ParallelTest, SingleStage) {
  auto par = Parallel {add_one};
  auto task = mr::apply(par, {1});
  task->schedule().wait();
  EXPECT_EQ(task->result(), std::tuple(2));
}

TEST(ParallelTest, MultipleStage) {
  auto par = Parallel {add_one, multiply_by_two};
  auto task = mr::apply(par, {1, 2});
  task->schedule().wait();
  EXPECT_EQ(task->result(), std::tuple(2, 4));
}


TEST(CompositeTest, SequenceOfParallels) {
  auto com = Sequence {
    Parallel {add_one, multiply_by_two},
    Parallel {to_string, to_string}
  };

  auto task = mr::apply(com, {1, 2});
  task->schedule().wait();
  EXPECT_EQ(task->result(), std::tuple("2"s, "4"s));
}

TEST(CompositeTest, SequenceOfParallelsOfSequences) {
  auto prototype = mr::Sequence {
    [](int x) -> std::tuple<int, int> { return {x, 2*x}; },
      mr::Parallel {
        mr::Sequence { // Nested Sequence inside Parallel
          [](int a) -> float { return a * 2; },
          [](float b) -> double { return b / 3.0; }
        },
        mr::Sequence { // Another nested Sequence
          [](int b) -> int { return b + 5; },
          [](int c) -> float { return c * 1.5f; }
        }
      },
      [](std::tuple<double, float> y) -> int { return std::get<0>(y) + std::get<1>(y); }
  };

  auto task = mr::apply(prototype, 47);
  task->execute();
  EXPECT_EQ(task->result(), 179);
}

TEST(CompositeTest, Decomposition) {
  auto task = mr::Sequence {
    [](int x) -> std::tuple<int, int> { return {x, x * 2}; },
    mr::Parallel {
      mr::Sequence {  // Nested sequential steps
        [](int a) -> int         { return a + 1; },
        [](int b) -> std::string { return std::to_string(b); }
      },
      [](int c) -> float { return c * 0.5f; }
    },
    [](std::tuple<std::string, float> inputs) {
      auto&& [str, flt] = inputs;
      return str + " @ " + std::to_string(flt);
    }
  };

  auto result = mr::apply(task, 5)->execute().result();
  EXPECT_EQ(result, "6 @ 5.000000"s);
}

TEST(ReferenceTest, Sequence) {
  auto seq1 = mr::Sequence {
    [](int a) -> int { return a + 47; }
  };
  auto seq2 = mr::Sequence {
    [](int a) -> int { return a + 102; }
  };
  auto func = [b = std::make_unique<int>(10)](int a) { return a + 30 + *b; };

  auto task = mr::Sequence {
    std::ref(seq1),
    std::move(seq2),
    std::ref(func)
  };

  // test using func
  auto lambda_res = func(7);
  EXPECT_EQ(lambda_res, 47);

  // test using subsequence
  auto subres = mr::apply(seq1, 0)->execute().result();
  EXPECT_EQ(subres, 0 + 47);

  auto result = mr::apply(task, 0)->execute().result();
  EXPECT_EQ(result, 0 + 47 + 102 + 30 + 10);
}

TEST(ReferenceTest, Parallel) {
  auto internal_seq = mr::Sequence {
    [](int a) -> int { return a + 47; }
  };
  auto par = mr::Parallel {
    [](int a) -> int { return a + 102; },
    std::ref(internal_seq)
  };
  auto external_seq = mr::Sequence {
    std::ref(par),
    [](std::tuple<int, int> t) -> int {
      auto [a, b] = t;
      return a + b;
    }
  };

  auto int_res = mr::apply(internal_seq, 0)->execute().result();
  EXPECT_EQ(int_res, 47);

  auto par_res = mr::apply(par, std::make_tuple(0, 0))->execute().result();
  EXPECT_EQ(par_res, std::make_tuple(0 + 102, 0 + 47));

  auto res = mr::apply(external_seq, std::make_tuple(0, 0))->execute().result();
  EXPECT_EQ(res, 0 + 102 + 0 + 47);
}

namespace {

struct TrackedAsset {
  static inline std::atomic<int> alive{0};

  int id = 0;

  explicit TrackedAsset(int value) : id(value) { alive.fetch_add(1); }
  TrackedAsset(const TrackedAsset &other) : id(other.id) { alive.fetch_add(1); }
  TrackedAsset(TrackedAsset &&other) noexcept : id(other.id) {
    other.id = -1;
  }
  TrackedAsset &operator=(const TrackedAsset &) = delete;
  TrackedAsset &operator=(TrackedAsset &&) = delete;
  ~TrackedAsset() {
    if (id != -1) {
      alive.fetch_sub(1);
    }
  }
};

template <typename Predicate>
bool wait_until(Predicate &&predicate, std::chrono::milliseconds timeout = std::chrono::seconds(2)) {
  const auto deadline = std::chrono::steady_clock::now() + timeout;
  while (std::chrono::steady_clock::now() < deadline) {
    if (predicate()) {
      return true;
    }
    std::this_thread::sleep_for(std::chrono::milliseconds(1));
  }
  return predicate();
}

} // namespace

TEST(ReloadableTest, InitialObjectVisibleInFrame) {
  auto load = Sequence { [](int version) { return version; } };
  Reloadable<int> asset(mr::apply(load, 7));

  auto frame = asset.begin_frame();
  EXPECT_EQ(frame.get(), 7);
}

TEST(ReloadableTest, ReloadDoesNotChangeOpenFrame) {
  std::atomic<int> version{1};
  auto load = Sequence { [&](int) { return version.load(); } };
  Reloadable<int> asset(mr::apply(load, 0));

  auto frame = asset.begin_frame();
  EXPECT_EQ(frame.get(), 1);

  version.store(2);
  asset.reload();
  ASSERT_TRUE(wait_until([&] {
    asset.update();
    auto probe = asset.begin_frame();
    return probe.get() == 2;
  }));

  EXPECT_EQ(frame.get(), 1);
  auto next = asset.begin_frame();
  EXPECT_EQ(next.get(), 2);
}

TEST(ReloadableTest, UpdatePublishesForNextFrame) {
  std::atomic<int> version{1};
  auto load = Sequence { [&](int) { return version.load(); } };
  Reloadable<int> asset(mr::apply(load, 0));

  version.store(2);
  asset.reload();
  ASSERT_TRUE(wait_until([&] {
    asset.update();
    auto frame = asset.begin_frame();
    return frame.get() == 2;
  }));
}

TEST(ReloadableTest, OverlappedFramesKeepTheirSnapshots) {
  std::atomic<int> version{1};
  auto load = Sequence { [&](int) { return version.load(); } };
  Reloadable<int> asset(mr::apply(load, 0));

  auto first = asset.begin_frame();
  auto second = asset.begin_frame();
  EXPECT_EQ(first.get(), 1);
  EXPECT_EQ(second.get(), 1);

  version.store(2);
  asset.reload();
  ASSERT_TRUE(wait_until([&] {
    asset.update();
    auto probe = asset.begin_frame();
    return probe.get() == 2;
  }));

  EXPECT_EQ(first.get(), 1);
  EXPECT_EQ(second.get(), 1);
}

TEST(ReloadableTest, RetiredObjectDestroyedAfterObservingFramesEnd) {
  TrackedAsset::alive.store(0);
  std::atomic<int> version{1};
  auto load = Sequence { [&](int) { return TrackedAsset{version.load()}; } };
  Reloadable<TrackedAsset> asset(mr::apply(load, 0));
  EXPECT_EQ(TrackedAsset::alive.load(), 1);

  auto first = asset.begin_frame();
  auto second = asset.begin_frame();

  version.store(2);
  asset.reload();
  ASSERT_TRUE(wait_until([&] {
    asset.update();
    auto probe = asset.begin_frame();
    return probe.get().id == 2;
  }));

  EXPECT_EQ(first.get().id, 1);
  EXPECT_EQ(second.get().id, 1);
  EXPECT_GE(TrackedAsset::alive.load(), 2);

  // first and second still observe generation 1; the probe frame ended already.
  EXPECT_EQ(TrackedAsset::alive.load(), 2);
}

TEST(ReloadableTest, RetiredObjectSurvivesUntilLastObserverEnds) {
  TrackedAsset::alive.store(0);
  std::atomic<int> version{1};
  auto load = Sequence { [&](int) { return TrackedAsset{version.load()}; } };
  Reloadable<TrackedAsset> asset(mr::apply(load, 0));

  {
    auto first = asset.begin_frame();
    {
      auto second = asset.begin_frame();

      version.store(2);
      asset.reload();
      ASSERT_TRUE(wait_until([&] {
        asset.update();
        auto probe = asset.begin_frame();
        return probe.get().id == 2;
      }));

      EXPECT_EQ(first.get().id, 1);
      EXPECT_EQ(second.get().id, 1);
      EXPECT_EQ(TrackedAsset::alive.load(), 2);
    }

    EXPECT_EQ(first.get().id, 1);
    EXPECT_EQ(TrackedAsset::alive.load(), 2);
  }

  EXPECT_EQ(TrackedAsset::alive.load(), 1);
}

TEST(ReloadableTest, GetterFailureKeepsPublishedObjectAndAllowsReload) {
  std::atomic<bool> fail{false};
  std::atomic<int> version{1};
  auto load = Sequence { [](int value) { return value; } };
  Reloadable<int> asset(mr::apply(load, FunctionWrapper<int()>{[&] {
    if (fail.load()) {
      throw std::runtime_error("getter failed");
    }
    return version.load();
  }}));

  fail.store(true);
  asset.reload();
  ASSERT_TRUE(wait_until([&] {
    try {
      asset.update();
      return false;
    } catch (const std::runtime_error &) {
      return true;
    }
  }));

  {
    auto frame = asset.begin_frame();
    EXPECT_EQ(frame.get(), 1);
  }

  fail.store(false);
  version.store(2);
  asset.reload();
  ASSERT_TRUE(wait_until([&] {
    try {
      asset.update();
    } catch (const std::runtime_error &) {
      return false;
    }
    auto frame = asset.begin_frame();
    return frame.get() == 2;
  }));
}

TEST(ReloadableTest, DeferredUpdatePublishesAfterTwoFailedAttempts) {
  std::atomic<int> version{1};
  auto load = Sequence { [&](int) { return version.load(); } };
  Reloadable<int, DeferredUpdate> asset(mr::apply(load, 0));

  auto held = asset.begin_frame();
  version.store(2);
  asset.reload();
  ASSERT_TRUE(wait_until([&] { return asset.has_pending_update(); }));

  asset.update();
  {
    auto frame = asset.begin_frame();
    EXPECT_EQ(frame.get(), 1);
  }

  asset.update();
  {
    auto frame = asset.begin_frame();
    EXPECT_EQ(frame.get(), 1);
  }

  asset.update();
  {
    auto frame = asset.begin_frame();
    EXPECT_EQ(frame.get(), 2);
  }
  EXPECT_EQ(held.get(), 1);
}

TEST(ReloadableTest, ConcurrentFramesReadLiveObject) {
  auto load = Sequence { [](int version) { return version; } };
  Reloadable<int> asset(mr::apply(load, 11));

  std::atomic<int> failures{0};
  std::vector<std::thread> threads;
  for (int i = 0; i < 8; ++i) {
    threads.emplace_back([&] {
      for (int n = 0; n < 1000; ++n) {
        auto frame = asset.begin_frame();
        if (frame.get() != 11) {
          failures.fetch_add(1);
        }
      }
    });
  }
  for (auto &thread : threads) {
    thread.join();
  }
  EXPECT_EQ(failures.load(), 0);
}

TEST(NestedTest, DeepSequenceDoesNotDeadlockThePool) {
  auto leaf = mr::Sequence { [](int) -> int { return 47; } };
  auto depth2 = mr::Sequence { std::ref(leaf), std::ref(leaf) };
  auto depth4 = mr::Sequence { std::ref(depth2), std::ref(depth2) };
  auto depth8 = mr::Sequence { std::ref(depth4), std::ref(depth4) };
  auto depth16 = mr::Sequence { std::ref(depth8), std::ref(depth8) };

  auto task = mr::apply(depth16, 0);
  EXPECT_EQ(task->execute().result(), 47);
}

TEST(SequenceTest, ReusedTaskKeepsStageResults) {
  auto seq = Sequence {add_one, multiply_by_two};
  auto task = mr::apply(seq, 5);
  for (int i = 0; i < 1000; ++i) {
    task->schedule().wait();
    EXPECT_EQ(task->result(), 12);
  }
}

TEST(SequenceTest, WorkerStageIsNotRunTwice) {
  auto seq = Sequence {add_one, multiply_by_two};
  for (int i = 0; i < 200; ++i) {
    auto task = mr::apply(seq, 5);
    task->schedule();
    // Let a worker finish the first stage before this thread waits. The waiter
    // can then run the second stage before that worker schedules it.
    std::this_thread::sleep_for(1ms);
    task->wait();
    std::this_thread::sleep_for(1ms);
    EXPECT_EQ(task->result(), 12);
  }
}

TEST(SequenceTest, DestroyAfterWait) {
  auto seq = Sequence {add_one, multiply_by_two};
  for (int i = 0; i < 1000; ++i) {
    auto task = mr::apply(seq, 5);
    task->schedule().wait();
    EXPECT_EQ(task->result(), 12);
  }
}

TEST(ParallelTest, DestroyAfterWait) {
  auto par = Parallel {add_one, multiply_by_two};
  for (int i = 0; i < 1000; ++i) {
    auto task = mr::apply(par, std::tuple{1, 2});
    task->schedule().wait();
    EXPECT_EQ(task->result(), std::tuple(2, 4));
  }
}

TEST(ExceptionTest, SequenceStagePropagates) {
  auto seq = Sequence {
    [](int) -> int { throw std::runtime_error("sequence stage failed"); }
  };
  auto task = mr::apply(seq, 1);
  EXPECT_THROW(task->schedule().wait(), std::runtime_error);
}

TEST(ExceptionTest, ParallelStagePropagates) {
  auto par = Parallel {
    [](int) -> int { throw std::runtime_error("parallel stage failed"); },
    multiply_by_two
  };
  auto task = mr::apply(par, std::tuple{1, 2});
  EXPECT_THROW(task->schedule().wait(), std::runtime_error);
}

TEST(ExceptionTest, ParallelStagesMayFailTogether) {
  auto par = Parallel {
    [](int) -> int { throw std::runtime_error("left"); },
    [](int) -> int { throw std::runtime_error("right"); }
  };
  auto task = mr::apply(par, std::tuple{1, 2});
  EXPECT_THROW(task->schedule().wait(), std::runtime_error);
}

TEST(WaitTest, ExternalWaitDoesNotRunUnrelatedBlockingWork) {
  auto &executor = mr::Executor::get();
  int const previous_threads = executor.thread_count();
  struct RestoreThreads {
    mr::Executor &executor;
    int previous;
    ~RestoreThreads() { executor.thread_count(previous); }
  } restore{executor, previous_threads};
  executor.thread_count(1);

  std::mutex mutex;
  std::atomic<bool> worker_entered{false};
  std::atomic<bool> release_worker{false};
  std::atomic<bool> unrelated_started{false};

  auto blocker = Sequence {
    [&](int value) {
      worker_entered.store(true);
      while (!release_worker.load()) {
        std::this_thread::yield();
      }
      return value;
    }
  };
  auto blocked = mr::apply(blocker, 1);
  blocked->schedule();
  while (!worker_entered.load()) {
    std::this_thread::yield();
  }

  std::unique_lock lock(mutex);
  auto unrelated = Sequence {
    [&](int value) {
      unrelated_started.store(true);
      std::lock_guard unrelated_lock(mutex);
      return value;
    }
  };
  auto unrelated_task = mr::apply(unrelated, 2);
  unrelated_task->schedule();

  auto ready = Sequence {
    [](int value) { return value; }
  };
  auto ready_task = mr::apply(ready, 3);
  ready_task->schedule();

  std::atomic<bool> ready_finished{false};
  std::jthread waiter([&] {
    ready_task->wait();
    ready_finished.store(true);
  });
  auto const deadline = std::chrono::steady_clock::now() + std::chrono::seconds(2);
  while (!ready_finished.load() && std::chrono::steady_clock::now() < deadline) {
    std::this_thread::yield();
  }
  if (!ready_finished.load()) {
    release_worker.store(true);
    lock.unlock();
    FAIL() << "external wait did not finish while unrelated work stayed queued";
    return;
  }
  EXPECT_EQ(ready_task->result(), 3);
  EXPECT_FALSE(unrelated_started.load());

  release_worker.store(true);
  blocked->wait();
  EXPECT_EQ(blocked->result(), 1);
  lock.unlock();
  unrelated_task->wait();
  EXPECT_EQ(unrelated_task->result(), 2);
  EXPECT_TRUE(unrelated_started.load());
}

TEST(CapacityTest, ZeroWorkerExecutorReclaimsReleasedContracts) {
  auto &executor = mr::Executor::get();
  int const previous_threads = executor.thread_count();
  struct RestoreThreads {
    mr::Executor &executor;
    int previous;
    ~RestoreThreads() { executor.thread_count(previous); }
  } restore{executor, previous_threads};
  executor.thread_count(0);
  auto sequence = mr::Sequence{[](int value) { return value + 1; }};
  for (int i = 0; i < 600; ++i) {
    auto task = mr::apply(sequence, i);
    task->schedule().wait();
    EXPECT_EQ(task->result(), i + 1);
  }
}

TEST(CapacityTest, LiveTasksThatFillTheGroupMakeScheduleThrow) {
  auto sequence = mr::Sequence{[](int value) { return value; }};
  std::vector<decltype(mr::apply(sequence, 1))> live;
  live.reserve(512);
  for (int i = 0; i < 512; ++i) {
    auto task = mr::apply(sequence, i);
    task->schedule();
    live.push_back(std::move(task));
  }
  auto extra = mr::apply(sequence, 0);
  EXPECT_THROW(extra->schedule(), std::runtime_error);
  live.clear();
}

TEST(CapacityTest, FullGroupDuringSequenceChainPublishesFailure) {
  auto identity = mr::Sequence{[](int value) { return value; }};
  std::vector<decltype(mr::apply(identity, 1))> live;
  live.reserve(511);
  for (int i = 0; i < 511; ++i) {
    auto task = mr::apply(identity, i);
    task->schedule();
    live.push_back(std::move(task));
  }
  auto sequence = mr::Sequence {
    [](int value) { return value; },
    [](int value) { return value + 1; }
  };
  auto task = mr::apply(sequence, 1);
  EXPECT_THROW(task->schedule().wait(), std::runtime_error);
  live.clear();
}

TEST(NestedTest, DeepParallelDoesNotDeadlockThePool) {
  auto leaf = mr::Sequence { [](int value) -> int { return value + 1; } };
  auto depth2 = mr::Sequence { std::ref(leaf), std::ref(leaf) };
  auto depth4 = mr::Sequence { std::ref(depth2), std::ref(depth2) };
  auto nested = mr::Parallel { std::ref(depth4), std::ref(depth4), std::ref(depth4), std::ref(depth4) };

  auto task = mr::apply(nested, std::make_tuple(0, 0, 0, 0));
  EXPECT_EQ(task->execute().result(), std::make_tuple(4, 4, 4, 4));
}