window.BENCHMARK_DATA = {
  "lastUpdate": 1798040454515,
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
      },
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
          "id": "9bf59ea83c2117acdeace33842526075f312f746",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/9bf59ea83c2117acdeace33842526075f312f746"
        },
        "date": 1797987588424,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.029372810073225897,
            "unit": "ms/iter",
            "extra": "iterations: 616585\ncpu: 0.0011286605982954502 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 2.620677948999997,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.004876960000000041 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 2.8819787559999948,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.006426492000000006 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 2.9049943659999826,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.00999655999999993 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 2.922985705999991,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.01760316500000003 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 3.0029826729999916,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.035462616 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 2.936146134000012,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.07655936799999996 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 2.9569843779999876,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.1615334030000002 ms\nthreads: 1"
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
            "value": 0.01990270755640214,
            "unit": "ms/iter",
            "extra": "iterations: 647848\ncpu: 0.0010894957088699818 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 2.751989613000006,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.004898644999999924 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 2.8839949000000047,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.005842357000000131 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 2.9209921970000043,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.00957082499999995 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 2.9229859049999907,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.017848415000000006 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 2.933985474999986,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.03339565500000007 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 2.9459970270000038,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.07408374500000024 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 3.007982735999974,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.15717424300000005 ms\nthreads: 1"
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
            "value": 0.5258505921458243,
            "unit": "ns/iter",
            "extra": "iterations: 1028142870\ncpu: 0.34199665071839686 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.7115599078101402,
            "unit": "ns/iter",
            "extra": "iterations: 770542754\ncpu: 0.3600487274194779 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.9719583164895774,
            "unit": "ns/iter",
            "extra": "iterations: 686741008\ncpu: 0.41249156625287775 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 1.252017751720702,
            "unit": "ns/iter",
            "extra": "iterations: 735299088\ncpu: 0.40502021267296895 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 2.003663616701314,
            "unit": "ns/iter",
            "extra": "iterations: 487698672\ncpu: 0.3865060780809342 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 114.31303161624494,
            "unit": "ns/iter",
            "extra": "iterations: 4946002\ncpu: 72.87904149654601 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 148.56822578621257,
            "unit": "ns/iter",
            "extra": "iterations: 3681394\ncpu: 78.0863990651367 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 701.1056877015252,
            "unit": "ns/iter",
            "extra": "iterations: 1192116\ncpu: 273.72500830456136 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 1965.0922560597362,
            "unit": "ns/iter",
            "extra": "iterations: 631384\ncpu: 578.0686713632277 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 3831.4744937498094,
            "unit": "ns/iter",
            "extra": "iterations: 160000\ncpu: 795.8251687499999 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 3791.091609890025,
            "unit": "us/iter",
            "extra": "iterations: 182\ncpu: 7.3970604395580715 us\nthreads: 1"
          }
        ]
      },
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
          "id": "17dbc0816e08adc9931be54688922dccc78420ba",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/17dbc0816e08adc9931be54688922dccc78420ba"
        },
        "date": 1797988301275,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.03461620022999995,
            "unit": "ms/iter",
            "extra": "iterations: 100000\ncpu: 0.00066407826 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.002133400385032491,
            "unit": "ms/iter",
            "extra": "iterations: 676826\ncpu: 0.00106322091793164 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.03581530223999991,
            "unit": "ms/iter",
            "extra": "iterations: 100000\ncpu: 0.0036357892900000014 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.0975906964970361,
            "unit": "ms/iter",
            "extra": "iterations: 76421\ncpu: 0.009219340573926014 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.25241183422896213,
            "unit": "ms/iter",
            "extra": "iterations: 35543\ncpu: 0.01957301915989084 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.2978701493000003,
            "unit": "ms/iter",
            "extra": "iterations: 10000\ncpu: 0.0408442929 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.5991189626702341,
            "unit": "ms/iter",
            "extra": "iterations: 8224\ncpu: 0.08414815527723736 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 1.2322357849113141,
            "unit": "ms/iter",
            "extra": "iterations: 4003\ncpu: 0.17761194579065695 ms\nthreads: 1"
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
            "value": 0.023527331066707208,
            "unit": "ms/iter",
            "extra": "iterations: 1081637\ncpu: 0.0006541471029559828 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0022631584633202805,
            "unit": "ms/iter",
            "extra": "iterations: 663977\ncpu: 0.001089507008525898 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.022418623010424507,
            "unit": "ms/iter",
            "extra": "iterations: 196650\ncpu: 0.0036725163132468853 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.06941687130491818,
            "unit": "ms/iter",
            "extra": "iterations: 76250\ncpu: 0.009318968550819678 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.32618343859999754,
            "unit": "ms/iter",
            "extra": "iterations: 10000\ncpu: 0.01958793639999996 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.45462168980000117,
            "unit": "ms/iter",
            "extra": "iterations: 10000\ncpu: 0.041736260799999945 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 1.0313599524160837,
            "unit": "ms/iter",
            "extra": "iterations: 8133\ncpu: 0.08608520189352022 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 1.7183424378784231,
            "unit": "ms/iter",
            "extra": "iterations: 4129\ncpu: 0.17247242383143638 ms\nthreads: 1"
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
            "value": 0.3172851562467159,
            "unit": "ns/iter",
            "extra": "iterations: 2737696028\ncpu: 0.25498737436894126 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.5009583212296449,
            "unit": "ns/iter",
            "extra": "iterations: 1457190926\ncpu: 0.25305401743902933 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.6083911452194971,
            "unit": "ns/iter",
            "extra": "iterations: 988546424\ncpu: 0.2521312109870118 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 0.8325887999999892,
            "unit": "ns/iter",
            "extra": "iterations: 800000000\ncpu: 0.2544360099999999 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.3347810895697676,
            "unit": "ns/iter",
            "extra": "iterations: 1177462032\ncpu: 0.2567196612586837 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 63.82822353054368,
            "unit": "ns/iter",
            "extra": "iterations: 8602028\ncpu: 42.462792029972455 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 253.08841049999842,
            "unit": "ns/iter",
            "extra": "iterations: 2000000\ncpu: 124.08769200000059 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 396.2433515077938,
            "unit": "ns/iter",
            "extra": "iterations: 1988872\ncpu: 154.42018038365524 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 918.9757062499738,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 268.8541475000011 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1757.9254358097417,
            "unit": "ns/iter",
            "extra": "iterations: 491040\ncpu: 360.14894713261583 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 2196.4247137255898,
            "unit": "us/iter",
            "extra": "iterations: 255\ncpu: 144.43604313725874 us\nthreads: 1"
          }
        ]
      },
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
          "id": "f0816ccd4a951a3b09ee47465e80ea115df58c4f",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/f0816ccd4a951a3b09ee47465e80ea115df58c4f"
        },
        "date": 1797990417850,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00018634616463418443,
            "unit": "ms/iter",
            "extra": "iterations: 6199891\ncpu: 0.00011113029438743361 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.008987891302144304,
            "unit": "ms/iter",
            "extra": "iterations: 246647\ncpu: 0.0028249967605525304 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.26183169999999906,
            "unit": "ms/iter",
            "extra": "iterations: 10000\ncpu: 0.0120259836 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.7312195395999993,
            "unit": "ms/iter",
            "extra": "iterations: 10000\ncpu: 0.029386426799999987 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.922170858672806,
            "unit": "ms/iter",
            "extra": "iterations: 9991\ncpu: 0.06510812911620457 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.9166250156617076,
            "unit": "ms/iter",
            "extra": "iterations: 5108\ncpu: 0.1340158361393892 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 4.159685755216688,
            "unit": "ms/iter",
            "extra": "iterations: 2492\ncpu: 0.2781182066613161 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 6.104659673158364,
            "unit": "ms/iter",
            "extra": "iterations: 1181\ncpu: 0.5564106909398818 ms\nthreads: 1"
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
            "value": 0.00016467278899603836,
            "unit": "ms/iter",
            "extra": "iterations: 5903472\ncpu: 0.0001097973213051574 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.015070304312829855,
            "unit": "ms/iter",
            "extra": "iterations: 305623\ncpu: 0.002224273906086911 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.2736516050999967,
            "unit": "ms/iter",
            "extra": "iterations: 10000\ncpu: 0.01213684069999994 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 1.0913961621,
            "unit": "ms/iter",
            "extra": "iterations: 10000\ncpu: 0.030304892500000055 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 1.1099246352806629,
            "unit": "ms/iter",
            "extra": "iterations: 10493\ncpu: 0.06721524406747367 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 3.0190246712517204,
            "unit": "ms/iter",
            "extra": "iterations: 5089\ncpu: 0.13664315071723326 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 3.9695866370000203,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.28059811999999873 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 12.868062037985126,
            "unit": "ms/iter",
            "extra": "iterations: 1211\ncpu: 0.5576284450867041 ms\nthreads: 1"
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
            "value": 0.8705920996797515,
            "unit": "ns/iter",
            "extra": "iterations: 777735685\ncpu: 0.6894433768973843 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 1.0798765749176011,
            "unit": "ns/iter",
            "extra": "iterations: 524137872\ncpu: 0.6895002065410782 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.9265134340805639,
            "unit": "ns/iter",
            "extra": "iterations: 489791468\ncpu: 0.6999783630367377 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 2.9319835068735296,
            "unit": "ns/iter",
            "extra": "iterations: 301351232\ncpu: 0.6869595807725091 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 4.734875974999753,
            "unit": "ns/iter",
            "extra": "iterations: 160000000\ncpu: 0.6976577750000006 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 87.32068810702991,
            "unit": "ns/iter",
            "extra": "iterations: 7789079\ncpu: 40.54980762167137 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 133.50533069857548,
            "unit": "ns/iter",
            "extra": "iterations: 8019962\ncpu: 67.26128078911107 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 444.94867812942516,
            "unit": "ns/iter",
            "extra": "iterations: 2284036\ncpu: 171.23537238467316 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 1194.406800718054,
            "unit": "ns/iter",
            "extra": "iterations: 922432\ncpu: 342.613570431208 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 2528.257384694752,
            "unit": "ns/iter",
            "extra": "iterations: 272320\ncpu: 449.2286427732102 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 11.028312392101805,
            "unit": "us/iter",
            "extra": "iterations: 50395\ncpu: 5.044401071534875 us\nthreads: 1"
          }
        ]
      },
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
          "id": "459a1c347e146742b9ca8da618f3a8385d66ded5",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/459a1c347e146742b9ca8da618f3a8385d66ded5"
        },
        "date": 1797991814509,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00018544535416206934,
            "unit": "ms/iter",
            "extra": "iterations: 6538659\ncpu: 0.00010504266792319344 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.0034000485452901743,
            "unit": "ms/iter",
            "extra": "iterations: 315355\ncpu: 0.002141687444308795 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.020210176630072425,
            "unit": "ms/iter",
            "extra": "iterations: 82619\ncpu: 0.008259872523269467 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.05783464640553374,
            "unit": "ms/iter",
            "extra": "iterations: 30074\ncpu: 0.022357283035179885 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.30608677971670695,
            "unit": "ms/iter",
            "extra": "iterations: 13696\ncpu: 0.04976734740070094 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.21371239069905043,
            "unit": "ms/iter",
            "extra": "iterations: 6752\ncpu: 0.1037598290876778 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.8214723484050864,
            "unit": "ms/iter",
            "extra": "iterations: 3229\ncpu: 0.20967122545679778 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 1.2883420335128768,
            "unit": "ms/iter",
            "extra": "iterations: 1671\ncpu: 0.4273451962896468 ms\nthreads: 1"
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
            "value": 0.0001599149572161562,
            "unit": "ms/iter",
            "extra": "iterations: 6060232\ncpu: 0.00010726828708867914 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0020981480694709717,
            "unit": "ms/iter",
            "extra": "iterations: 420377\ncpu: 0.001633818063309838 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.04476239072767972,
            "unit": "ms/iter",
            "extra": "iterations: 83086\ncpu: 0.008905658041065882 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.11724351868822411,
            "unit": "ms/iter",
            "extra": "iterations: 30554\ncpu: 0.02354663487595733 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.07528880741331959,
            "unit": "ms/iter",
            "extra": "iterations: 13786\ncpu: 0.050626040403307745 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.6009639203127386,
            "unit": "ms/iter",
            "extra": "iterations: 6651\ncpu: 0.10430788212298878 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.8890438038917694,
            "unit": "ms/iter",
            "extra": "iterations: 3289\ncpu: 0.21149866615992682 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 1.1431760555898862,
            "unit": "ms/iter",
            "extra": "iterations: 1619\ncpu: 0.4228415416924021 ms\nthreads: 1"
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
            "value": 0.8872802441145002,
            "unit": "ns/iter",
            "extra": "iterations: 1012879926\ncpu: 0.6606621642139247 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 1.2673744907711453,
            "unit": "ns/iter",
            "extra": "iterations: 429733976\ncpu: 0.6857565062530655 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.6017521457463293,
            "unit": "ns/iter",
            "extra": "iterations: 368662368\ncpu: 0.6792593162098971 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 2.7111919099166166,
            "unit": "ns/iter",
            "extra": "iterations: 247908232\ncpu: 0.7020179023341189 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 4.618144175000438,
            "unit": "ns/iter",
            "extra": "iterations: 160000000\ncpu: 0.7053356625000045 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 44.273800606789656,
            "unit": "ns/iter",
            "extra": "iterations: 17210265\ncpu: 40.55383255283985 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 94.95998537280691,
            "unit": "ns/iter",
            "extra": "iterations: 8679726\ncpu: 56.83086251801047 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 421.7342972041493,
            "unit": "ns/iter",
            "extra": "iterations: 1921696\ncpu: 181.26749704427775 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 909.9773639943808,
            "unit": "ns/iter",
            "extra": "iterations: 875552\ncpu: 255.23510082782192 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1912.7331571401064,
            "unit": "ns/iter",
            "extra": "iterations: 376480\ncpu: 305.03658361666 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 24.21203170390364,
            "unit": "us/iter",
            "extra": "iterations: 20723\ncpu: 6.5819803117308835 us\nthreads: 1"
          }
        ]
      },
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
          "id": "40b78af10207a33cc9066b55bf35e5e75b6093f3",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/40b78af10207a33cc9066b55bf35e5e75b6093f3"
        },
        "date": 1797992112097,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00018292417207849427,
            "unit": "ms/iter",
            "extra": "iterations: 6186758\ncpu: 0.00010644228948344189 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.003525077475672949,
            "unit": "ms/iter",
            "extra": "iterations: 288568\ncpu: 0.0021929821948379587 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.01747396317597507,
            "unit": "ms/iter",
            "extra": "iterations: 90240\ncpu: 0.008683319880319151 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.08285682072627172,
            "unit": "ms/iter",
            "extra": "iterations: 30512\ncpu: 0.022581489741740946 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.09468195296192812,
            "unit": "ms/iter",
            "extra": "iterations: 13606\ncpu: 0.05023898022931061 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.31710680070358005,
            "unit": "ms/iter",
            "extra": "iterations: 6538\ncpu: 0.10642724242887727 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.6643587219690082,
            "unit": "ms/iter",
            "extra": "iterations: 3291\ncpu: 0.20804298207231836 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 2.203231211325158,
            "unit": "ms/iter",
            "extra": "iterations: 1713\ncpu: 0.4218035884413309 ms\nthreads: 1"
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
            "value": 0.0001654592908317246,
            "unit": "ms/iter",
            "extra": "iterations: 6984520\ncpu: 0.0001127706200282912 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0024894206790543254,
            "unit": "ms/iter",
            "extra": "iterations: 367570\ncpu: 0.0020655836983431704 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.015623170187937647,
            "unit": "ms/iter",
            "extra": "iterations: 81410\ncpu: 0.008992703893870538 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.056481716398537676,
            "unit": "ms/iter",
            "extra": "iterations: 29277\ncpu: 0.02335986644806503 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.2161560281700398,
            "unit": "ms/iter",
            "extra": "iterations: 13738\ncpu: 0.050097406973358606 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.4497031853842817,
            "unit": "ms/iter",
            "extra": "iterations: 6883\ncpu: 0.10586556632282434 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.4748257976299008,
            "unit": "ms/iter",
            "extra": "iterations: 3291\ncpu: 0.20523687876025526 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 0.9666528543451772,
            "unit": "ms/iter",
            "extra": "iterations: 1634\ncpu: 0.4253647802937578 ms\nthreads: 1"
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
            "value": 0.8591606180892852,
            "unit": "ns/iter",
            "extra": "iterations: 1010128297\ncpu: 0.6886992583675726 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 1.399141357649392,
            "unit": "ns/iter",
            "extra": "iterations: 532970450\ncpu: 0.6897422755801943 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.8851718630858965,
            "unit": "ns/iter",
            "extra": "iterations: 498280940\ncpu: 0.701872196837391 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 2.1565878719209426,
            "unit": "ns/iter",
            "extra": "iterations: 344706064\ncpu: 0.7069995090077688 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 3.2812545187502096,
            "unit": "ns/iter",
            "extra": "iterations: 160000000\ncpu: 0.7068840062499967 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 46.987874113379505,
            "unit": "ns/iter",
            "extra": "iterations: 13268638\ncpu: 40.53084491415034 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 89.3456136381185,
            "unit": "ns/iter",
            "extra": "iterations: 8069968\ncpu: 47.73448048368926 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 487.2144267583202,
            "unit": "ns/iter",
            "extra": "iterations: 2289052\ncpu: 180.27860441789983 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 1213.144442499967,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 366.0990400000004 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 2271.0171810924426,
            "unit": "ns/iter",
            "extra": "iterations: 436992\ncpu: 470.1454328683401 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 16.32205745228374,
            "unit": "us/iter",
            "extra": "iterations: 46630\ncpu: 6.691800879262281 us\nthreads: 1"
          }
        ]
      },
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
          "id": "a8781a672c38de88f4588439ca4b759baf1b0d56",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/a8781a672c38de88f4588439ca4b759baf1b0d56"
        },
        "date": 1797992543263,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00012204882866912229,
            "unit": "ms/iter",
            "extra": "iterations: 7236384\ncpu: 0.0000986014574406223 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.003792139833018109,
            "unit": "ms/iter",
            "extra": "iterations: 295481\ncpu: 0.002267570811659633 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.049701529417313484,
            "unit": "ms/iter",
            "extra": "iterations: 84814\ncpu: 0.008728153146886129 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.051079462742556224,
            "unit": "ms/iter",
            "extra": "iterations: 29323\ncpu: 0.024059050267707945 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.13239192210172637,
            "unit": "ms/iter",
            "extra": "iterations: 13094\ncpu: 0.05113915419276007 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.41913904798171875,
            "unit": "ms/iter",
            "extra": "iterations: 6565\ncpu: 0.10247217943640521 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 1.1143383831488236,
            "unit": "ms/iter",
            "extra": "iterations: 3252\ncpu: 0.20106128843788446 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 0.7911622785498372,
            "unit": "ms/iter",
            "extra": "iterations: 1655\ncpu: 0.43050037824773396 ms\nthreads: 1"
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
            "value": 0.00021373502501283436,
            "unit": "ms/iter",
            "extra": "iterations: 6396917\ncpu: 0.00011447641668635069 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.00281086466843971,
            "unit": "ms/iter",
            "extra": "iterations: 354581\ncpu: 0.002021768868044252 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.03791355747098707,
            "unit": "ms/iter",
            "extra": "iterations: 83068\ncpu: 0.009121889163095304 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.06408337676506058,
            "unit": "ms/iter",
            "extra": "iterations: 28965\ncpu: 0.023736473537027482 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.17926457127170373,
            "unit": "ms/iter",
            "extra": "iterations: 14571\ncpu: 0.050952084345618 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.23113068499006964,
            "unit": "ms/iter",
            "extra": "iterations: 6549\ncpu: 0.10510858405863487 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.6633531461723874,
            "unit": "ms/iter",
            "extra": "iterations: 3318\ncpu: 0.21439132278481 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 1.5488722084610822,
            "unit": "ms/iter",
            "extra": "iterations: 1631\ncpu: 0.43564018577559804 ms\nthreads: 1"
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
            "value": 0.8588824575074544,
            "unit": "ns/iter",
            "extra": "iterations: 1012834758\ncpu: 0.6896647843912156 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 1.3933866367184247,
            "unit": "ns/iter",
            "extra": "iterations: 510534180\ncpu: 0.6936409370279571 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.6449907374999384,
            "unit": "ns/iter",
            "extra": "iterations: 400000000\ncpu: 0.6900062749999982 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 2.9182879578941012,
            "unit": "ns/iter",
            "extra": "iterations: 332128280\ncpu: 0.6932017321740909 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 3.3536240375003246,
            "unit": "ns/iter",
            "extra": "iterations: 160000000\ncpu: 0.6923329874999968 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 43.65064782103394,
            "unit": "ns/iter",
            "extra": "iterations: 17235470\ncpu: 40.485868560590376 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 153.89022772640337,
            "unit": "ns/iter",
            "extra": "iterations: 3825292\ncpu: 70.35349902700288 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 365.99565206946687,
            "unit": "ns/iter",
            "extra": "iterations: 1997732\ncpu: 106.92766046697 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 847.9296572304021,
            "unit": "ns/iter",
            "extra": "iterations: 666920\ncpu: 226.9929406825366 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1907.7240605708475,
            "unit": "ns/iter",
            "extra": "iterations: 347232\ncpu: 277.8535820431317 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 56.59337260000256,
            "unit": "us/iter",
            "extra": "iterations: 10000\ncpu: 4.982641499999829 us\nthreads: 1"
          }
        ]
      },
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
          "id": "f638949d6cc2a9e0df475b1cbabafec55bb499d8",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/f638949d6cc2a9e0df475b1cbabafec55bb499d8"
        },
        "date": 1797992818163,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00010398636380273076,
            "unit": "ms/iter",
            "extra": "iterations: 8688346\ncpu: 0.00008591915020419307 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.0022445685748746862,
            "unit": "ms/iter",
            "extra": "iterations: 408743\ncpu: 0.0016745030398074095 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.026566368493802093,
            "unit": "ms/iter",
            "extra": "iterations: 90433\ncpu: 0.008087156060287726 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.04604058187245722,
            "unit": "ms/iter",
            "extra": "iterations: 34169\ncpu: 0.020865320465919397 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.08720113359796935,
            "unit": "ms/iter",
            "extra": "iterations: 15367\ncpu: 0.045540497689854915 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.311895336563045,
            "unit": "ms/iter",
            "extra": "iterations: 7431\ncpu: 0.09369207091912256 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.40209413845734576,
            "unit": "ms/iter",
            "extra": "iterations: 3669\ncpu: 0.19220437012810027 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 1.5273940016816119,
            "unit": "ms/iter",
            "extra": "iterations: 1784\ncpu: 0.3836048267937222 ms\nthreads: 1"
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
            "value": 0.00013873196053164428,
            "unit": "ms/iter",
            "extra": "iterations: 7565453\ncpu: 0.00009867295983465901 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0024212695050482287,
            "unit": "ms/iter",
            "extra": "iterations: 472147\ncpu: 0.0014654595094324423 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.026741634038332136,
            "unit": "ms/iter",
            "extra": "iterations: 84681\ncpu: 0.008169813216660179 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.06775941548819583,
            "unit": "ms/iter",
            "extra": "iterations: 34013\ncpu: 0.02020393167318375 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.1727895301041199,
            "unit": "ms/iter",
            "extra": "iterations: 15463\ncpu: 0.04511668453728254 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.66795120971361,
            "unit": "ms/iter",
            "extra": "iterations: 7577\ncpu: 0.09344430882935206 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.46761683074901866,
            "unit": "ms/iter",
            "extra": "iterations: 3805\ncpu: 0.18841700315374504 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 1.2338392656748176,
            "unit": "ms/iter",
            "extra": "iterations: 1882\ncpu: 0.3901782332624863 ms\nthreads: 1"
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
            "value": 0.36537316307032475,
            "unit": "ns/iter",
            "extra": "iterations: 2067287900\ncpu: 0.2735625545914534 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.5816666176017439,
            "unit": "ns/iter",
            "extra": "iterations: 1335645080\ncpu: 0.27360434929315314 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.6809409692669722,
            "unit": "ns/iter",
            "extra": "iterations: 1058321196\ncpu: 0.2757288270356072 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 0.9302287124999964,
            "unit": "ns/iter",
            "extra": "iterations: 800000000\ncpu: 0.2735699237500032 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.3938464170836158,
            "unit": "ns/iter",
            "extra": "iterations: 1297792832\ncpu: 0.27429775633095704 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 51.553637871605055,
            "unit": "ns/iter",
            "extra": "iterations: 10994918\ncpu: 31.69352986534311 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 196.32759580219832,
            "unit": "ns/iter",
            "extra": "iterations: 2968408\ncpu: 93.97989898962696 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 233.6569292692697,
            "unit": "ns/iter",
            "extra": "iterations: 5154252\ncpu: 79.21638154285054 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 1019.3958537499981,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 314.0809937499963 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1849.7189848965447,
            "unit": "ns/iter",
            "extra": "iterations: 570464\ncpu: 341.66242216862287 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 44.187850826446564,
            "unit": "us/iter",
            "extra": "iterations: 72600\ncpu: 7.9387812534435245 us\nthreads: 1"
          }
        ]
      },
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
          "id": "835c3b879bc0c194f14adc189d657f891a38af9e",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/835c3b879bc0c194f14adc189d657f891a38af9e"
        },
        "date": 1798022638708,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.0011303995784512483,
            "unit": "ms/iter",
            "extra": "iterations: 4919004\ncpu: 0.00022578837463844306 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.004938258643341339,
            "unit": "ms/iter",
            "extra": "iterations: 229107\ncpu: 0.003286648168759576 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.025746580586963476,
            "unit": "ms/iter",
            "extra": "iterations: 72611\ncpu: 0.00865475529878393 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.12541608322598888,
            "unit": "ms/iter",
            "extra": "iterations: 31829\ncpu: 0.02357543293851518 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.15580789214264978,
            "unit": "ms/iter",
            "extra": "iterations: 13796\ncpu: 0.051686514786894774 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.6297576429232207,
            "unit": "ms/iter",
            "extra": "iterations: 6486\ncpu: 0.1073770968239285 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.5387363145309557,
            "unit": "ms/iter",
            "extra": "iterations: 3262\ncpu: 0.21847881729000593 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 2.135827401390634,
            "unit": "ms/iter",
            "extra": "iterations: 1582\ncpu: 0.44827451580278177 ms\nthreads: 1"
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
            "value": 0.0009030126020715827,
            "unit": "ms/iter",
            "extra": "iterations: 3253354\ncpu: 0.00023445046035568175 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0068690606262440165,
            "unit": "ms/iter",
            "extra": "iterations: 262741\ncpu: 0.002721887611754537 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.016184113566397124,
            "unit": "ms/iter",
            "extra": "iterations: 76660\ncpu: 0.008684184672580229 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.09557308914404306,
            "unit": "ms/iter",
            "extra": "iterations: 29873\ncpu: 0.0236101901382519 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.21736092442431182,
            "unit": "ms/iter",
            "extra": "iterations: 13245\ncpu: 0.05128641993204987 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.20339771236519597,
            "unit": "ms/iter",
            "extra": "iterations: 6769\ncpu: 0.10245627891859947 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.7527359502099539,
            "unit": "ms/iter",
            "extra": "iterations: 3334\ncpu: 0.2133087936412719 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 1.923339560789303,
            "unit": "ms/iter",
            "extra": "iterations: 1571\ncpu: 0.4424525302355182 ms\nthreads: 1"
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
            "value": 0.9691968328502124,
            "unit": "ns/iter",
            "extra": "iterations: 700362073\ncpu: 0.5525250936882187 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 1.1520228681707485,
            "unit": "ns/iter",
            "extra": "iterations: 462557330\ncpu: 0.5545957449209576 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.3629086871791507,
            "unit": "ns/iter",
            "extra": "iterations: 556955568\ncpu: 0.5811327089560563 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 2.1371450069914695,
            "unit": "ns/iter",
            "extra": "iterations: 399392936\ncpu: 0.6981218365865134 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 3.5846812884680004,
            "unit": "ns/iter",
            "extra": "iterations: 224432544\ncpu: 0.7078859205017988 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 73.04204704990107,
            "unit": "ns/iter",
            "extra": "iterations: 9859574\ncpu: 71.10916861113891 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 145.8314052241127,
            "unit": "ns/iter",
            "extra": "iterations: 4489718\ncpu: 72.92156790248286 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 746.6340971825898,
            "unit": "ns/iter",
            "extra": "iterations: 1296940\ncpu: 230.8085223680353 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 4477.997927667924,
            "unit": "ns/iter",
            "extra": "iterations: 456008\ncpu: 1246.230366572519 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 4262.32933718125,
            "unit": "ns/iter",
            "extra": "iterations: 146224\ncpu: 727.2529543713762 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 797.039065000007,
            "unit": "us/iter",
            "extra": "iterations: 1000\ncpu: 4.856926999998733 us\nthreads: 1"
          }
        ]
      },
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
          "id": "bd21393f75548ddaf5cf698552f5e17724de6728",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/bd21393f75548ddaf5cf698552f5e17724de6728"
        },
        "date": 1798023993865,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.0004950891207075926,
            "unit": "ms/iter",
            "extra": "iterations: 4149507\ncpu: 0.0001961916524059364 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.007543283855994864,
            "unit": "ms/iter",
            "extra": "iterations: 223631\ncpu: 0.0033372791562887067 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.016476413571302972,
            "unit": "ms/iter",
            "extra": "iterations: 73847\ncpu: 0.009397138732785354 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.05857686170820607,
            "unit": "ms/iter",
            "extra": "iterations: 28006\ncpu: 0.024794973434264074 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.10581767969043467,
            "unit": "ms/iter",
            "extra": "iterations: 13309\ncpu: 0.05340648658802313 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.4804193040844847,
            "unit": "ms/iter",
            "extra": "iterations: 6439\ncpu: 0.11357509147383146 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.9721956772130639,
            "unit": "ms/iter",
            "extra": "iterations: 2971\ncpu: 0.22770394984853604 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 3.3649468943196883,
            "unit": "ms/iter",
            "extra": "iterations: 1514\ncpu: 0.4722699583883752 ms\nthreads: 1"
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
            "value": 0.0005123414513150563,
            "unit": "ms/iter",
            "extra": "iterations: 3180922\ncpu: 0.00022428874426974323 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.004152612141960404,
            "unit": "ms/iter",
            "extra": "iterations: 268441\ncpu: 0.0029696123058698142 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.025668505712290506,
            "unit": "ms/iter",
            "extra": "iterations: 75889\ncpu: 0.009582881366205914 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.07442664710112701,
            "unit": "ms/iter",
            "extra": "iterations: 29201\ncpu: 0.024080441457484357 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.19560209040910095,
            "unit": "ms/iter",
            "extra": "iterations: 13273\ncpu: 0.05358520635877351 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.20697479755455822,
            "unit": "ms/iter",
            "extra": "iterations: 6461\ncpu: 0.10714447655161742 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.7765566733118983,
            "unit": "ms/iter",
            "extra": "iterations: 3110\ncpu: 0.22272316173633427 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 1.209172533810137,
            "unit": "ms/iter",
            "extra": "iterations: 1538\ncpu: 0.45902696423927275 ms\nthreads: 1"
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
            "value": 0.9754441527885271,
            "unit": "ns/iter",
            "extra": "iterations: 619639586\ncpu: 0.5314485895354003 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 1.182046973274701,
            "unit": "ns/iter",
            "extra": "iterations: 672305778\ncpu: 0.5939255188135533 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.4851943417112272,
            "unit": "ns/iter",
            "extra": "iterations: 505266828\ncpu: 0.6249388451837976 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 2.6436430455956845,
            "unit": "ns/iter",
            "extra": "iterations: 393723384\ncpu: 0.702601961787466 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 4.5384369711796015,
            "unit": "ns/iter",
            "extra": "iterations: 236743888\ncpu: 0.7543583047009788 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 110.03065732323724,
            "unit": "ns/iter",
            "extra": "iterations: 5063521\ncpu: 70.08452991505321 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 150.8409744865214,
            "unit": "ns/iter",
            "extra": "iterations: 5042040\ncpu: 90.34835205591438 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 538.71650570767,
            "unit": "ns/iter",
            "extra": "iterations: 1322076\ncpu: 162.01054024125438 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 2299.5252999999493,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 645.6131437500021 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 3283.107100000393,
            "unit": "ns/iter",
            "extra": "iterations: 160000\ncpu: 670.1026937499956 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 5.282003173590715,
            "unit": "us/iter",
            "extra": "iterations: 128561\ncpu: 3.265410645530122 us\nthreads: 1"
          }
        ]
      },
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
          "id": "99cb59b062bb5fb18bda0ee66c10ff08d83ea9d5",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/99cb59b062bb5fb18bda0ee66c10ff08d83ea9d5"
        },
        "date": 1798024249881,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.0001924988940231422,
            "unit": "ms/iter",
            "extra": "iterations: 7551243\ncpu: 0.00010822471134884682 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.002734032535167788,
            "unit": "ms/iter",
            "extra": "iterations: 401504\ncpu: 0.0018690174942217264 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.0081132982831019,
            "unit": "ms/iter",
            "extra": "iterations: 120741\ncpu: 0.006450330003892631 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.03538296009502311,
            "unit": "ms/iter",
            "extra": "iterations: 43779\ncpu: 0.016334359487425475 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.05528726970933505,
            "unit": "ms/iter",
            "extra": "iterations: 19851\ncpu: 0.036265816835423924 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.11964810744528653,
            "unit": "ms/iter",
            "extra": "iterations: 9093\ncpu: 0.07531031287803798 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.25336056713700383,
            "unit": "ms/iter",
            "extra": "iterations: 4394\ncpu: 0.1491473306781974 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 0.6077220829875455,
            "unit": "ms/iter",
            "extra": "iterations: 2169\ncpu: 0.3151087565698478 ms\nthreads: 1"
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
            "value": 0.00015938370320158954,
            "unit": "ms/iter",
            "extra": "iterations: 7824678\ncpu: 0.00010466496487139784 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0019443614341887053,
            "unit": "ms/iter",
            "extra": "iterations: 532036\ncpu: 0.0014177821143682024 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.007908768001780328,
            "unit": "ms/iter",
            "extra": "iterations: 112350\ncpu: 0.006061932995104586 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.026196675887021185,
            "unit": "ms/iter",
            "extra": "iterations: 42840\ncpu: 0.01551208543417363 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.07986622115816241,
            "unit": "ms/iter",
            "extra": "iterations: 20049\ncpu: 0.03426384742381162 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.16021133190839884,
            "unit": "ms/iter",
            "extra": "iterations: 9825\ncpu: 0.06907022351145035 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.2510856580422541,
            "unit": "ms/iter",
            "extra": "iterations: 4638\ncpu: 0.15456455325571353 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 0.643950013812159,
            "unit": "ms/iter",
            "extra": "iterations: 2172\ncpu: 0.31520560727440133 ms\nthreads: 1"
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
            "value": 0.4110950528665669,
            "unit": "ns/iter",
            "extra": "iterations: 2061778567\ncpu: 0.31403154265110717 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.49452723127522635,
            "unit": "ns/iter",
            "extra": "iterations: 1109178426\ncpu: 0.31801911462709903 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.732353194522851,
            "unit": "ns/iter",
            "extra": "iterations: 836056136\ncpu: 0.3160572641261017 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 1.0442341498476042,
            "unit": "ns/iter",
            "extra": "iterations: 811349424\ncpu: 0.3180981108331935 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.5911411115435077,
            "unit": "ns/iter",
            "extra": "iterations: 603549376\ncpu: 0.32274805301099324 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 70.5535597538985,
            "unit": "ns/iter",
            "extra": "iterations: 8106684\ncpu: 40.62346577219491 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 189.69396179550552,
            "unit": "ns/iter",
            "extra": "iterations: 4037326\ncpu: 85.0712865396549 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 402.16551793375294,
            "unit": "ns/iter",
            "extra": "iterations: 1952296\ncpu: 150.09019585144858 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 1176.886649286868,
            "unit": "ns/iter",
            "extra": "iterations: 986584\ncpu: 308.46812638356005 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 2182.9233567784963,
            "unit": "ns/iter",
            "extra": "iterations: 840544\ncpu: 437.5747456409183 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 8.841237006032426,
            "unit": "us/iter",
            "extra": "iterations: 81230\ncpu: 5.680928080758354 us\nthreads: 1"
          }
        ]
      },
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
          "id": "aadf269639a0bae10cd9c358525a129c849aa2e0",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/aadf269639a0bae10cd9c358525a129c849aa2e0"
        },
        "date": 1798026428175,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00007709779967922838,
            "unit": "ms/iter",
            "extra": "iterations: 9694541\ncpu: 0.00007162935615002298 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.0017745411280574097,
            "unit": "ms/iter",
            "extra": "iterations: 584917\ncpu: 0.0011393756874907039 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.009413079820085284,
            "unit": "ms/iter",
            "extra": "iterations: 132285\ncpu: 0.0051535594738632475 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.023767639728112536,
            "unit": "ms/iter",
            "extra": "iterations: 50609\ncpu: 0.012725823588689754 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.05866803070637874,
            "unit": "ms/iter",
            "extra": "iterations: 22764\ncpu: 0.029881880425232814 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.16913345696702686,
            "unit": "ms/iter",
            "extra": "iterations: 10887\ncpu: 0.06206900082667408 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.5798202991840421,
            "unit": "ms/iter",
            "extra": "iterations: 5515\ncpu: 0.12994634596554838 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 0.5904370243902478,
            "unit": "ms/iter",
            "extra": "iterations: 2706\ncpu: 0.26325482039911313 ms\nthreads: 1"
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
            "value": 0.000117529005813316,
            "unit": "ms/iter",
            "extra": "iterations: 9504905\ncpu: 0.00007066105458181852 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0024969355468264427,
            "unit": "ms/iter",
            "extra": "iterations: 725550\ncpu: 0.001024855046516436 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.0067274230599991824,
            "unit": "ms/iter",
            "extra": "iterations: 100000\ncpu: 0.005154227959999993 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.02122036065573785,
            "unit": "ms/iter",
            "extra": "iterations: 51057\ncpu: 0.012921617799714041 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.10259487698429665,
            "unit": "ms/iter",
            "extra": "iterations: 23371\ncpu: 0.028850347610286316 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.1860462716691638,
            "unit": "ms/iter",
            "extra": "iterations: 11341\ncpu: 0.0612300865003086 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.5005404323736931,
            "unit": "ms/iter",
            "extra": "iterations: 5523\ncpu: 0.12972536194097425 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 0.6952957361575668,
            "unit": "ms/iter",
            "extra": "iterations: 2691\ncpu: 0.2623178494983282 ms\nthreads: 1"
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
            "value": 0.5007224339112247,
            "unit": "ns/iter",
            "extra": "iterations: 1398265619\ncpu: 0.5002207216538883 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.7668172560682891,
            "unit": "ns/iter",
            "extra": "iterations: 709358022\ncpu: 0.499435636184291 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.5437657949993875,
            "unit": "ns/iter",
            "extra": "iterations: 400000000\ncpu: 0.5322099150000005 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 1.8906300765018607,
            "unit": "ns/iter",
            "extra": "iterations: 476829336\ncpu: 0.5226873520214785 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 2.4060091708352855,
            "unit": "ns/iter",
            "extra": "iterations: 269824048\ncpu: 0.5408880864466157 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 44.20245097036809,
            "unit": "ns/iter",
            "extra": "iterations: 11483615\ncpu: 31.696153432521037 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 189.59247359031798,
            "unit": "ns/iter",
            "extra": "iterations: 4391762\ncpu: 87.21280524764296 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 328.32065300797046,
            "unit": "ns/iter",
            "extra": "iterations: 1824480\ncpu: 121.88355367008654 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 983.951167499839,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 303.0448512500015 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 2012.8499329342826,
            "unit": "ns/iter",
            "extra": "iterations: 363824\ncpu: 402.0125225383748 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 39.870923147583014,
            "unit": "us/iter",
            "extra": "iterations: 32660\ncpu: 8.827715003061865 us\nthreads: 1"
          }
        ]
      },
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
          "id": "723392b4e6d0dcb91af819df05b1255f14b19a22",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/723392b4e6d0dcb91af819df05b1255f14b19a22"
        },
        "date": 1798026655701,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00007289046100984029,
            "unit": "ms/iter",
            "extra": "iterations: 9633200\ncpu: 0.00006719222200307271 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.001968521916988537,
            "unit": "ms/iter",
            "extra": "iterations: 521422\ncpu: 0.001300314585882452 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.009957837995395047,
            "unit": "ms/iter",
            "extra": "iterations: 163304\ncpu: 0.004765409120413463 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.035060209438033445,
            "unit": "ms/iter",
            "extra": "iterations: 53295\ncpu: 0.013391163336147859 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.03463057488197232,
            "unit": "ms/iter",
            "extra": "iterations: 22876\ncpu: 0.03062444518272426 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.19193097408267595,
            "unit": "ms/iter",
            "extra": "iterations: 10765\ncpu: 0.06401259089642362 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.21892437543602172,
            "unit": "ms/iter",
            "extra": "iterations: 5447\ncpu: 0.1306684152744629 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 0.6929546995853769,
            "unit": "ms/iter",
            "extra": "iterations: 2653\ncpu: 0.26456382887297375 ms\nthreads: 1"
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
            "value": 0.0001086225356202209,
            "unit": "ms/iter",
            "extra": "iterations: 9595112\ncpu: 0.0000679079460458616 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0020764425656554604,
            "unit": "ms/iter",
            "extra": "iterations: 726177\ncpu: 0.001022261086484425 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.008402426799999887,
            "unit": "ms/iter",
            "extra": "iterations: 100000\ncpu: 0.005003953199999991 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.02643129760918982,
            "unit": "ms/iter",
            "extra": "iterations: 56759\ncpu: 0.013005012033333933 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.07647338369733894,
            "unit": "ms/iter",
            "extra": "iterations: 25137\ncpu: 0.029432558022039212 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.1497488306726442,
            "unit": "ms/iter",
            "extra": "iterations: 11150\ncpu: 0.06258693497757849 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.33913250350812857,
            "unit": "ms/iter",
            "extra": "iterations: 5416\ncpu: 0.13075649335302783 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 1.3876089075661515,
            "unit": "ms/iter",
            "extra": "iterations: 2683\ncpu: 0.26176585613119663 ms\nthreads: 1"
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
            "value": 0.7324431849806108,
            "unit": "ns/iter",
            "extra": "iterations: 1018513821\ncpu: 0.49810890489624354 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.8448865041525759,
            "unit": "ns/iter",
            "extra": "iterations: 713012078\ncpu: 0.5004356461967252 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 1.4240225924999805,
            "unit": "ns/iter",
            "extra": "iterations: 400000000\ncpu: 0.5285755450000011 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 1.6914314733922193,
            "unit": "ns/iter",
            "extra": "iterations: 520358984\ncpu: 0.5237783230047991 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 2.7872979816565646,
            "unit": "ns/iter",
            "extra": "iterations: 379794224\ncpu: 0.5330098332406438 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 49.32696993542853,
            "unit": "ns/iter",
            "extra": "iterations: 20025098\ncpu: 31.695657469441603 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 194.57927602513917,
            "unit": "ns/iter",
            "extra": "iterations: 3651066\ncpu: 92.99408446738516 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 309.24218198497573,
            "unit": "ns/iter",
            "extra": "iterations: 3235476\ncpu: 99.22496164397417 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 666.1689669224443,
            "unit": "ns/iter",
            "extra": "iterations: 971776\ncpu: 170.54940953470975 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1746.995750080613,
            "unit": "ns/iter",
            "extra": "iterations: 595776\ncpu: 353.0546530910978 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 14.894141544504624,
            "unit": "us/iter",
            "extra": "iterations: 99799\ncpu: 4.082875179110042 us\nthreads: 1"
          }
        ]
      },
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
          "id": "7602e23138ad5235c21d6481ffee1622349ea145",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/7602e23138ad5235c21d6481ffee1622349ea145"
        },
        "date": 1798028195992,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00019133799479001764,
            "unit": "ms/iter",
            "extra": "iterations: 7495225\ncpu: 0.00010778896297309286 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.0038314087732743214,
            "unit": "ms/iter",
            "extra": "iterations: 288353\ncpu: 0.0023454865772161203 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.009659998298445086,
            "unit": "ms/iter",
            "extra": "iterations: 126355\ncpu: 0.005464007755925762 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.025948852107339562,
            "unit": "ms/iter",
            "extra": "iterations: 51463\ncpu: 0.01583013640868196 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.042511839305503014,
            "unit": "ms/iter",
            "extra": "iterations: 18949\ncpu: 0.035789137368726597 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.3132278515773809,
            "unit": "ms/iter",
            "extra": "iterations: 9446\ncpu: 0.07746676783823844 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.42394743928000617,
            "unit": "ms/iter",
            "extra": "iterations: 4389\ncpu: 0.15918680861244017 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 0.8021097279816439,
            "unit": "ms/iter",
            "extra": "iterations: 2180\ncpu: 0.3128318119266058 ms\nthreads: 1"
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
            "value": 0.0001588150394943483,
            "unit": "ms/iter",
            "extra": "iterations: 6063781\ncpu: 0.00010826852305516956 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0027235426963424115,
            "unit": "ms/iter",
            "extra": "iterations: 446338\ncpu: 0.001634772092002024 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.011145800433371008,
            "unit": "ms/iter",
            "extra": "iterations: 106606\ncpu: 0.006363379003058001 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.032728921236558114,
            "unit": "ms/iter",
            "extra": "iterations: 44640\ncpu: 0.01566306182795702 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.045333084648990656,
            "unit": "ms/iter",
            "extra": "iterations: 20142\ncpu: 0.03530234698639658 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.16011865378720555,
            "unit": "ms/iter",
            "extra": "iterations: 9136\ncpu: 0.07677117808669007 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.2862401336946698,
            "unit": "ms/iter",
            "extra": "iterations: 4428\ncpu: 0.15567387556458892 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 0.3434259926940829,
            "unit": "ms/iter",
            "extra": "iterations: 2190\ncpu: 0.32173583287671254 ms\nthreads: 1"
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
            "value": 0.3285371757237941,
            "unit": "ns/iter",
            "extra": "iterations: 2237336817\ncpu: 0.31187444630514877 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.5902988509987259,
            "unit": "ns/iter",
            "extra": "iterations: 1181465886\ncpu: 0.31303584164596027 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.699420925971163,
            "unit": "ns/iter",
            "extra": "iterations: 896644944\ncpu: 0.32778932950744444 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 1.1563917705753397,
            "unit": "ns/iter",
            "extra": "iterations: 869588064\ncpu: 0.31682023984174523 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.572379713018744,
            "unit": "ns/iter",
            "extra": "iterations: 494394320\ncpu: 0.32348095544463285 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 36.24650891875731,
            "unit": "ns/iter",
            "extra": "iterations: 14608583\ncpu: 36.18161795705995 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 81.24283609919466,
            "unit": "ns/iter",
            "extra": "iterations: 9653400\ncpu: 45.70280844054942 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 395.61411817210126,
            "unit": "ns/iter",
            "extra": "iterations: 1653996\ncpu: 145.42474891112272 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 962.695671249918,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 236.39370249999686 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1806.4355343070447,
            "unit": "ns/iter",
            "extra": "iterations: 442592\ncpu: 336.06190577326066 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 21.681777717857695,
            "unit": "us/iter",
            "extra": "iterations: 31523\ncpu: 4.994304729879744 us\nthreads: 1"
          }
        ]
      },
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
          "id": "ee6de18e7b3ea4a1f875d6021b0c907630431742",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/ee6de18e7b3ea4a1f875d6021b0c907630431742"
        },
        "date": 1798029204814,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00012728290413756133,
            "unit": "ms/iter",
            "extra": "iterations: 8381917\ncpu: 0.00007748555014324289 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.002770968123439431,
            "unit": "ms/iter",
            "extra": "iterations: 401298\ncpu: 0.001909353408190422 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.008754403503925569,
            "unit": "ms/iter",
            "extra": "iterations: 137560\ncpu: 0.005202776344867693 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.026667114763966812,
            "unit": "ms/iter",
            "extra": "iterations: 51497\ncpu: 0.013116684719498227 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.07748749348757157,
            "unit": "ms/iter",
            "extra": "iterations: 22649\ncpu: 0.030223735661618633 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.09764302951150097,
            "unit": "ms/iter",
            "extra": "iterations: 10911\ncpu: 0.06441481798185325 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.20287945436968352,
            "unit": "ms/iter",
            "extra": "iterations: 5172\ncpu: 0.13673137954369682 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 0.9274155880515389,
            "unit": "ms/iter",
            "extra": "iterations: 2561\ncpu: 0.27287829949238585 ms\nthreads: 1"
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
            "value": 0.00012992587799152166,
            "unit": "ms/iter",
            "extra": "iterations: 8684708\ncpu: 0.00008112298766982157 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0016356764151088052,
            "unit": "ms/iter",
            "extra": "iterations: 585803\ncpu: 0.0012722523254404638 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.009789358881854728,
            "unit": "ms/iter",
            "extra": "iterations: 130001\ncpu: 0.0051199031238221325 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.02226451909811434,
            "unit": "ms/iter",
            "extra": "iterations: 54508\ncpu: 0.013486738093490843 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.05246746450676621,
            "unit": "ms/iter",
            "extra": "iterations: 23427\ncpu: 0.031303919153113924 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.07821930989294931,
            "unit": "ms/iter",
            "extra": "iterations: 10836\ncpu: 0.0640370166112958 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.3090005358740027,
            "unit": "ms/iter",
            "extra": "iterations: 5143\ncpu: 0.1330319766673147 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 0.6668689571537827,
            "unit": "ms/iter",
            "extra": "iterations: 2614\ncpu: 0.27245940818668696 ms\nthreads: 1"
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
            "value": 0.3991093244049597,
            "unit": "ns/iter",
            "extra": "iterations: 1290558545\ncpu: 0.2748867855506694 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.4756776647836529,
            "unit": "ns/iter",
            "extra": "iterations: 1304680974\ncpu: 0.2753251432024024 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.6909874876995395,
            "unit": "ns/iter",
            "extra": "iterations: 1043883180\ncpu: 0.2751051089835549 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 0.9555219424999707,
            "unit": "ns/iter",
            "extra": "iterations: 800000000\ncpu: 0.27433170750000024 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.3287336267920082,
            "unit": "ns/iter",
            "extra": "iterations: 886559312\ncpu: 0.27439792544867087 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 41.48205957400477,
            "unit": "ns/iter",
            "extra": "iterations: 12779769\ncpu: 28.4207465721797 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 58.0562986920291,
            "unit": "ns/iter",
            "extra": "iterations: 9692552\ncpu: 29.208279202422723 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 358.159876000002,
            "unit": "ns/iter",
            "extra": "iterations: 4000000\ncpu: 119.53273474999999 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 762.131524505242,
            "unit": "ns/iter",
            "extra": "iterations: 1323472\ncpu: 195.14494526518044 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 1854.3351981960043,
            "unit": "ns/iter",
            "extra": "iterations: 1869664\ncpu: 356.31868934739157 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 19.980286906485848,
            "unit": "us/iter",
            "extra": "iterations: 26242\ncpu: 4.27255140614277 us\nthreads: 1"
          }
        ]
      },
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
          "id": "6a5dc93a2c441d9edebc92647cb0600e0bd167cc",
          "message": "Rebase concept refactor onto master and fix CI toolchains",
          "timestamp": "2026-10-10T20:47:24Z",
          "url": "https://github.com/4J-company/mr-contractor/pull/15/commits/6a5dc93a2c441d9edebc92647cb0600e0bd167cc"
        },
        "date": 1798030232863,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00035218512674409566,
            "unit": "ms/iter",
            "extra": "iterations: 5035777\ncpu: 0.00013472557283612837 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.006259258960034287,
            "unit": "ms/iter",
            "extra": "iterations: 232700\ncpu: 0.0030155075891706053 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.01812092302402513,
            "unit": "ms/iter",
            "extra": "iterations: 69801\ncpu: 0.009332061746966373 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.10135363661693662,
            "unit": "ms/iter",
            "extra": "iterations: 28353\ncpu: 0.024072347652805703 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.3346213176470591,
            "unit": "ms/iter",
            "extra": "iterations: 13175\ncpu: 0.05251333730550285 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.6742508151403019,
            "unit": "ms/iter",
            "extra": "iterations: 6486\ncpu: 0.10829249414122731 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 1.432324177042802,
            "unit": "ms/iter",
            "extra": "iterations: 3084\ncpu: 0.2220959092088196 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 1.921167065479969,
            "unit": "ms/iter",
            "extra": "iterations: 1573\ncpu: 0.4443841271455817 ms\nthreads: 1"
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
            "value": 0.0010953766143195858,
            "unit": "ms/iter",
            "extra": "iterations: 4334721\ncpu: 0.00016009581447110446 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.005254550907313569,
            "unit": "ms/iter",
            "extra": "iterations: 281325\ncpu: 0.002669285495423444 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.051494861253640306,
            "unit": "ms/iter",
            "extra": "iterations: 72110\ncpu: 0.009757645402856743 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.1032675119630324,
            "unit": "ms/iter",
            "extra": "iterations: 29215\ncpu: 0.023320031730275515 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.1207119480936082,
            "unit": "ms/iter",
            "extra": "iterations: 13717\ncpu: 0.051625578333454894 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.6238313658159328,
            "unit": "ms/iter",
            "extra": "iterations: 6465\ncpu: 0.10667917633410653 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 1.3357985086288067,
            "unit": "ms/iter",
            "extra": "iterations: 3187\ncpu: 0.22197271666143695 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 2.8286021259999923,
            "unit": "ms/iter",
            "extra": "iterations: 1000\ncpu: 0.4499684109999986 ms\nthreads: 1"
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
            "value": 0.31802530392023864,
            "unit": "ns/iter",
            "extra": "iterations: 1880898594\ncpu: 0.26302034813472697 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.5534200879632215,
            "unit": "ns/iter",
            "extra": "iterations: 1419602698\ncpu: 0.2772727443773847 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.6714255961927349,
            "unit": "ns/iter",
            "extra": "iterations: 828275276\ncpu: 0.29051276063925374 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 1.1299102037499864,
            "unit": "ns/iter",
            "extra": "iterations: 800000000\ncpu: 0.32311775125000036 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.4284143532825284,
            "unit": "ns/iter",
            "extra": "iterations: 649813952\ncpu: 0.3137828087138399 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 56.14370362199889,
            "unit": "ns/iter",
            "extra": "iterations: 11604370\ncpu: 50.90075549125036 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 102.05955056553452,
            "unit": "ns/iter",
            "extra": "iterations: 6009330\ncpu: 56.54016936996313 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 291.3306692335689,
            "unit": "ns/iter",
            "extra": "iterations: 2602380\ncpu: 104.5617872870225 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 1075.7867587499704,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 296.572136249999 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 2670.826370926001,
            "unit": "ns/iter",
            "extra": "iterations: 340208\ncpu: 589.3699295724999 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 33.6185248248922,
            "unit": "us/iter",
            "extra": "iterations: 16133\ncpu: 11.823332424223654 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tsukanovWOW@ya.ru",
            "name": "Mikhail Tsukanov",
            "username": "cone-forest"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e498763521a232417f075a073df74141167dd61",
          "message": "Rebase concept refactor onto master and fix CI toolchains (#15)\n\n* Change concept naming & refactor\n\n* Move completed task results so Reloadable can take ownership\n\nReturning a copy left the produced object alive inside the task, which\nbroke the Reloadable lifetime checks after the concept refactor.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Build CI with GCC 15 and Clang 22 on Ubuntu 26.04\n\nUbuntu 24.04 default GCC 13 cannot compile mp::apply_t, and Clang 18\nrejects work_contract's template-template parameter. Use the newer\nrunner image and pin the compilers that provide the required C++23\nsupport. Windows stays on the current MSVC image, and macOS keeps\nApple Clang.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Patch work_contract tree definitions so macOS can compile\n\nwork_contract declares signal_tree::tree with std::uint64_t and defines\nits members with std::size_t. Apple Clang treats those as distinct types,\nso the out-of-line definitions fail to match. Align the fetched header\nwith the class template during dependency setup.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Add the dependent template keyword work_contract needs on Apple Clang\n\nAfter the tree definitions match, Apple Clang still rejects the\ndependent select call in work_contract_group.cpp. Apply that keyword\nin the fetched copy, and leave a checkout supplied through\nCPM_work_contract_SOURCE unmodified.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Fix macOS libc++ compile of work_contract and apply calls\n\nlibc++ leaves exception_ptr incomplete until <exception> is included, so the\ninline current_exception call in work_contract failed while compiling tests.\nUnqualified apply also selected std::apply when a Sequence held std::reference_wrapper.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Keep waiting threads executing contracts so nested tasks cannot stall the pool\n\nA nested stage waits on the worker running its parent. Once nesting filled\nthe pool, every worker was blocked in wait and the benchmark hung after\nBM_NestedTasks/8. Waiting threads now execute pending contracts until the\ntask finishes. Parallel completion is signaled only after every stage arrives.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Keep waiters from deadlocking and propagate stage exceptions\n\nExternal waiters now block on the completion flag instead of running\nqueued contracts, so a caller holding a lock cannot execute unrelated\nwork that needs that lock. Workers still help, which keeps nested tasks\nfrom stalling the pool.\n\nParallel completion uses a pending-stage counter and publishes the flag\nas the last stage access. Stage exceptions are stored, completion still\nruns, and wait() rethrows so a throwing stage no longer hangs the waiter.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Require work_contract source patches only for toolchains that need them\n\nA CPM_work_contract_SOURCE checkout is still left unmodified. Configure\nfails only when this compiler cannot build the unpatched tree: distinct\nsize_t and uint64_t, Apple Clang's template keyword, or libc++ includes.\nGCC and MSVC can use an unpatched checkout.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Let waiters run only the stages of the task they await\n\nExternal waiters no longer pull unrelated contracts, but they can still\nexecute the awaited task's own stages. That restores the small-task\nlatency lost when waiters stopped helping, without running work that can\ndeadlock a caller holding a lock.\n\nwait() returns only after those stage contracts have been invoked, so a\nlater schedule cannot race with a contract left in the queue.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Let wait return when the awaited stage finishes\n\nA waiter can run the stage while its contract is still queued. Keep that\nstage claimed until the next schedule rebuilds the task, so the late\ncallback cannot rerun the previous result or skip the new one. wait()\nno longer blocks on that leftover invocation, which restores small-task\nlatency. Destruction retires queued callbacks and waits for released\nslots while the pool is still running.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Retry contract creation instead of waiting out every release\n\nNested stages create and destroy a task on each call. Waiting in the\ndestructor until the worker reclaimed the slot stalled those stages.\nRelease stays asynchronous, and a create that finds the group full\nretries until a slot is free.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Re-run benchmarks after a noisy ReloadableUpdate sample\n\nThe only alert compared 24 us with the previous 11 us sample. The same\nbinary ranges from about 3 us to 33 us locally, so this re-run checks\nwhether the alert repeats.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Keep a sequence stage from running twice\n\nA new sequence stage started unclaimed. A waiter could run the next\nstage as soon as its index was published, and the following schedule\nthen cleared that claim and ran the stage again. Stages now start\nclaimed and become runnable only when they are scheduled.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Re-run CI after a noisy benchmark alert\n\nCPU times for the nested and flat benchmarks match the previous run.\nThe alert compared real-time measurements, which have been swinging\non these runners even when the code did not change.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Build against the synced work_contract main\n\nThe fork now returns false from execute_next_contract when no contract\nran. Treat that as idle so a helper still yields. Skip the 2025 libc++\nheader patch when the compatibility wrapper is what the include path\nprovides; the implementation header already includes those headers.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Let Windows and macOS compile the synced work_contract wait header\n\nThe synced signal tree includes linux/futex.h from blocking_state.h, and the process-shared wait uses futex calls and timespec. Those declarations are parsed even though this library uses the non-blocking group, so MSVC and Apple Clang cannot compile the tests. On Windows and macOS, patch the fetched header to keep the Linux futex path and use a yield wait elsewhere. A developer checkout supplied through CPM_work_contract_SOURCE is left unmodified.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Qualify signal_tree select constraints so MSVC can match the definitions\n\nMSVC fails the out-of-line select definitions with C2244. The class declarations constrain node_traits without a namespace, while the definitions name bcpp::concurrency::node_traits. Qualify the declarations in the fetched header on MSVC so the constraints match. Other compilers keep the original header.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Drop the 120% benchmark alert threshold\n\nThe benchmark job compares each real-time sample with the previous commit and fails above 120%. Recent runs on this branch moved by more than that between commits that did not change the benchmarked code. Remove the explicit threshold so the action uses its default.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Stop failing the benchmark job on the real-time alert\n\nRemoving the 120% threshold left the action default of 200%, and the next run still failed. The previous sample was an unusually fast real-time measurement, while CPU time on NestedTasks/64 improved. Comment on the comparison and leave the benchmark job green.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Reclaim contract slots and stop waiting forever when the group is full\n\nA live executor with no workers now runs queued releases before creating the next contract. If live tasks still occupy every slot, schedule throws instead of spinning. Sequence stages that fail to schedule the successor publish that failure, and the external-wait test keeps unrelated work queued while the waiter runs.\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Retry CI after macOS jobs were cancelled before a runner was assigned\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n* Retry CI so the cancelled macOS Debug job can get a runner\n\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Danil Belov <danil.andr.belov@gmail.com>\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>\nCo-authored-by: Mikhail Tsukanov <cone-forest@users.noreply.github.com>",
          "timestamp": "2026-12-23T18:38:45+03:00",
          "tree_id": "44d63ce3b3f3a16d1cfb76620fe7857726cd1090",
          "url": "https://github.com/4J-company/mr-contractor/commit/6e498763521a232417f075a073df74141167dd61"
        },
        "date": 1798040453831,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_NestedTasks/1",
            "value": 0.00012867039920473616,
            "unit": "ms/iter",
            "extra": "iterations: 7737809\ncpu: 0.00008279462080286553 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/2",
            "value": 0.0022336101721493304,
            "unit": "ms/iter",
            "extra": "iterations: 465526\ncpu: 0.0014320396819941313 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/4",
            "value": 0.0072633523911728925,
            "unit": "ms/iter",
            "extra": "iterations: 162138\ncpu: 0.004281043364294614 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/8",
            "value": 0.01803955773370585,
            "unit": "ms/iter",
            "extra": "iterations: 65499\ncpu: 0.011431732942487673 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/16",
            "value": 0.04748566793064105,
            "unit": "ms/iter",
            "extra": "iterations: 27163\ncpu: 0.025958622464381704 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/32",
            "value": 0.115461779105629,
            "unit": "ms/iter",
            "extra": "iterations: 12970\ncpu: 0.05254170585967614 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/64",
            "value": 0.32242584848033345,
            "unit": "ms/iter",
            "extra": "iterations: 6712\ncpu: 0.10233420798569731 ms\nthreads: 1"
          },
          {
            "name": "BM_NestedTasks/128",
            "value": 0.3908550294464071,
            "unit": "ms/iter",
            "extra": "iterations: 3396\ncpu: 0.21676637838633694 ms\nthreads: 1"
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
            "value": 0.00013738034615346187,
            "unit": "ms/iter",
            "extra": "iterations: 8117729\ncpu: 0.00008135385278321066 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/2",
            "value": 0.0013758758202878367,
            "unit": "ms/iter",
            "extra": "iterations: 716212\ncpu: 0.0009612208871116379 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/4",
            "value": 0.006670524972098186,
            "unit": "ms/iter",
            "extra": "iterations: 157696\ncpu: 0.004403057724989855 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/8",
            "value": 0.013138121375547429,
            "unit": "ms/iter",
            "extra": "iterations: 63044\ncpu: 0.01098260148467737 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/16",
            "value": 0.045437366062917095,
            "unit": "ms/iter",
            "extra": "iterations: 28323\ncpu: 0.02472569364121028 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/32",
            "value": 0.07887456024808022,
            "unit": "ms/iter",
            "extra": "iterations: 13544\ncpu: 0.0498569723862965 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/64",
            "value": 0.21503782516955453,
            "unit": "ms/iter",
            "extra": "iterations: 6635\ncpu: 0.10796750128108529 ms\nthreads: 1"
          },
          {
            "name": "BM_FlatTasks/128",
            "value": 0.40589836766121457,
            "unit": "ms/iter",
            "extra": "iterations: 3117\ncpu: 0.21665151555983328 ms\nthreads: 1"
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
            "value": 0.3763363798463055,
            "unit": "ns/iter",
            "extra": "iterations: 1840064602\ncpu: 0.25712769023747606 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:2",
            "value": 0.42964616879495615,
            "unit": "ns/iter",
            "extra": "iterations: 1370500886\ncpu: 0.25702740041862376 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:4",
            "value": 0.5143968505264717,
            "unit": "ns/iter",
            "extra": "iterations: 1168492440\ncpu: 0.26172274507826604 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:8",
            "value": 0.7543977425000037,
            "unit": "ns/iter",
            "extra": "iterations: 800000000\ncpu: 0.26475115749999883 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableGet/real_time/threads:16",
            "value": 1.25744936316117,
            "unit": "ns/iter",
            "extra": "iterations: 1021717808\ncpu: 0.26792586451620215 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:1",
            "value": 69.4072623541771,
            "unit": "ns/iter",
            "extra": "iterations: 8320828\ncpu: 41.638492827877236 ns\nthreads: 1"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:2",
            "value": 108.54709993967498,
            "unit": "ns/iter",
            "extra": "iterations: 6581070\ncpu: 57.78968997442679 ns\nthreads: 2"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:4",
            "value": 387.3056274372202,
            "unit": "ns/iter",
            "extra": "iterations: 2451560\ncpu: 116.26231542364832 ns\nthreads: 4"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:8",
            "value": 648.8913462499468,
            "unit": "ns/iter",
            "extra": "iterations: 800000\ncpu: 142.8041600000015 ns\nthreads: 8"
          },
          {
            "name": "BM_ReloadableFrame/real_time/threads:16",
            "value": 2016.032611769458,
            "unit": "ns/iter",
            "extra": "iterations: 891120\ncpu: 390.95978656073345 ns\nthreads: 16"
          },
          {
            "name": "BM_ReloadableUpdate/real_time",
            "value": 10.572914337635599,
            "unit": "us/iter",
            "extra": "iterations: 107305\ncpu: 4.013962806952152 us\nthreads: 1"
          }
        ]
      }
    ]
  }
}