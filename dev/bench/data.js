window.BENCHMARK_DATA = {
  "lastUpdate": 1797986283339,
  "repoUrl": "https://github.com/4J-company/mr-contractor",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "name": "4J-company",
            "username": "4J-company"
          },
          "committer": {
            "name": "4J-company",
            "username": "4J-company"
          },
          "id": "6f5fdf46cfb59763df59fbca5945e8edac920dc7",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/6f5fdf46cfb59763df59fbca5945e8edac920dc7"
        },
        "date": 1797986282958,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.004937649496355643,
            "unit": "ms/iter",
            "extra": "iterations: 675973\ncpu: 0.0010689627218838623 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 1.3424993569876913,
            "unit": "ms/iter",
            "extra": "iterations: 2762\ncpu: 0.6163966864590876 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 2.9340040670000183,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.7505353049999997 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 4.549602698581572,
            "unit": "ms/iter",
            "extra": "iterations: 282\ncpu: 3.066782070921986 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 6.251869811023656,
            "unit": "ms/iter",
            "extra": "iterations: 127\ncpu: 4.578633519685035 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 5.8213907749999985,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 3.0842569309999996 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 5.817306699999989,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 2.751410651999999 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 6.615339204244043,
            "unit": "ms/iter",
            "extra": "iterations: 377\ncpu: 3.697872034482756 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks_BigO",
            "unit": "ms/iter",
            "extra": "iterations: undefined\ncpu: undefined ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks_RMS",
            "unit": "undefined/iter",
            "extra": "iterations: undefined\ncpu: undefined undefined\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/1",
            "value": 0.0028043494245069585,
            "unit": "ms/iter",
            "extra": "iterations: 709913\ncpu: 0.0009065357036707326 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 1.4031118999999783,
            "unit": "ms/iter",
            "extra": "iterations: 550\ncpu: 0.964893847272728 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 2.797420563291211,
            "unit": "ms/iter",
            "extra": "iterations: 316\ncpu: 1.928695424050635 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 4.217828117318427,
            "unit": "ms/iter",
            "extra": "iterations: 179\ncpu: 3.142884597765363 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 4.717163837104056,
            "unit": "ms/iter",
            "extra": "iterations: 442\ncpu: 1.9263606809954756 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 5.517986358000002,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 2.5485377729999996 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 6.1613776666667635,
            "unit": "ms/iter",
            "extra": "iterations: 192\ncpu: 3.2476285989583302 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 5.938373727272681,
            "unit": "ms/iter",
            "extra": "iterations: 341\ncpu: 2.706396137829912 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks_BigO",
            "unit": "ms/iter",
            "extra": "iterations: undefined\ncpu: undefined ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks_RMS",
            "unit": "undefined/iter",
            "extra": "iterations: undefined\ncpu: undefined undefined\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:1",
            "value": 0.37015197267885575,
            "unit": "ns/iter",
            "extra": "iterations: 2396368431\ncpu: 0.27380740979223844 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.5806514170936229,
            "unit": "ns/iter",
            "extra": "iterations: 1320111014\ncpu: 0.2749360623090754 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.7737393884565439,
            "unit": "ns/iter",
            "extra": "iterations: 1075516964\ncpu: 0.27348726691027825 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 1.055984907499976,
            "unit": "ns/iter",
            "extra": "iterations: 800000000\ncpu: 0.2739792487499997 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.3233538094028747,
            "unit": "ns/iter",
            "extra": "iterations: 1044873056\ncpu: 0.2738275815966689 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 43.84413664951164,
            "unit": "ns/iter",
            "extra": "iterations: 19138861\ncpu: 31.70522890573265 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 152.43196440042146,
            "unit": "ns/iter",
            "extra": "iterations: 4336906\ncpu: 82.22040482316234 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 251.06523052031648,
            "unit": "ns/iter",
            "extra": "iterations: 3589792\ncpu: 71.57091998645063 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 749.0080137500144,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 188.76836624999902 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1493.583467599577,
            "unit": "ns/iter",
            "extra": "iterations: 362464\ncpu: 310.1917211088632 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 2480.9675138889197,
            "unit": "us/iter",
            "extra": "iterations: 288\ncpu: 61.52155902778351 us\nthreads: 1"
          }
        ]
      }
    ]
  }
}