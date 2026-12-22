#include <benchmark/benchmark.h>
#include <mr-contractor/contractor.hpp>
#include <atomic>
#include <chrono>
#include <memory>
#include <thread>

#include "maps.hpp"

// ================= Platform-Neutral Timing =================
using Clock = std::chrono::high_resolution_clock;
using time_point = std::chrono::time_point<Clock>;
using duration = std::chrono::duration<double>;

// ================= Benchmark Configuration =================
constexpr size_t kMinThreads = 1;
constexpr size_t kMaxThreads = 32;

// for measuring overhead of task nesting depth (DAG is perfect binary tree)
inline static TaskMap nested_task_map = create_nested_task_map();
// for measuring overhead of number of stages inside a task (no nested tasks)
inline static TaskMap flat_task_map = create_flat_task_map();

void BM_NestedTasks(benchmark::State& state) {
  auto &task = nested_task_map[state.range(0)];
  // mr::Executor::get().thread_count(state.range(1));
  for(auto _ : state) {
    auto x = task->execute().result();
    benchmark::DoNotOptimize(x);
  }
}
BENCHMARK(BM_NestedTasks)
  ->RangeMultiplier(2)
  ->Range(1, 128)
  // ->Ranges({{1, 128}, {1, std::thread::hardware_concurrency()}})
  ->Unit(benchmark::kMillisecond)
  ->Complexity()
;

void BM_FlatTasks(benchmark::State& state) {
  auto &task = nested_task_map[state.range(0)];
  // mr::Executor::get().thread_count(state.range(1));
  for(auto _ : state) {
    auto x = task->execute().result();
    benchmark::DoNotOptimize(x);
  }
}
BENCHMARK(BM_FlatTasks)
  ->RangeMultiplier(2)
  ->Range(1, 128)
  // ->Ranges({{1, 128}, {1, std::thread::hardware_concurrency()}})
  ->Unit(benchmark::kMillisecond)
  ->Complexity()
;

namespace {

mr::Reloadable<int> &reloadable_asset() {
  static auto load = mr::Sequence { [](int version) { return version; } };
  static mr::Reloadable<int> asset(mr::apply(load, 1));
  return asset;
}

} // namespace

void BM_ReloadableGet(benchmark::State& state) {
  auto &asset = reloadable_asset();
  auto frame = asset.begin_frame();
  for (auto _ : state) {
    int value = frame.get();
    benchmark::DoNotOptimize(value);
  }
}
BENCHMARK(BM_ReloadableGet)
  ->ThreadRange(1, 16)
  ->UseRealTime()
  ->Unit(benchmark::kNanosecond);

void BM_ReloadableFrame(benchmark::State& state) {
  auto &asset = reloadable_asset();
  for (auto _ : state) {
    auto frame = asset.begin_frame();
    int value = frame.get();
    benchmark::DoNotOptimize(value);
  }
}
BENCHMARK(BM_ReloadableFrame)
  ->ThreadRange(1, 16)
  ->UseRealTime()
  ->Unit(benchmark::kNanosecond);

void BM_ReloadableUpdate(benchmark::State& state) {
  auto version = std::make_shared<std::atomic<int>>(1);
  auto load = mr::Sequence { [version](int) { return version->load(); } };
  mr::Reloadable<int> asset(mr::apply(load, 0));
  int published = 1;
  for (auto _ : state) {
    const int next = ++published;
    version->store(next);
    asset.reload();
    for (;;) {
      asset.update();
      auto frame = asset.begin_frame();
      if (frame.get() == next) {
        break;
      }
      std::this_thread::yield();
    }
  }
}
BENCHMARK(BM_ReloadableUpdate)
  ->Unit(benchmark::kMicrosecond)
  ->UseRealTime();

// ================= Main Function =================
int main(int argc, char** argv) {
  benchmark::Initialize(&argc, argv);
  benchmark::RunSpecifiedBenchmarks();
  benchmark::Shutdown();
  return 0;
}
