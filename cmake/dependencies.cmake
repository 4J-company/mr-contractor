file(
  DOWNLOAD
  https://github.com/cpm-cmake/CPM.cmake/releases/download/v0.40.2/CPM.cmake
  ${CMAKE_CURRENT_BINARY_DIR}/cmake/CPM.cmake
  EXPECTED_HASH SHA256=c8cdc32c03816538ce22781ed72964dc864b2a34a310d3b7104812a5ca2d835d
)
include(${CMAKE_CURRENT_BINARY_DIR}/cmake/CPM.cmake)

CPMAddPackage("gh:4J-company/work_contract#main")

# The 2025 work_contract headers need Apple Clang and libc++ fixes:
# tree member definitions must use the class template's std::uint64_t, a
# dependent select call needs the template keyword, and the group header
# must include <exception> and <vector>. The synced library keeps the old
# include path as a wrapper and already includes those headers itself, so
# the patch runs only when the 2025 files are present.
# Only rewrite a fetched copy. A developer checkout supplied through
# CPM_work_contract_SOURCE is left untouched. Configuration fails only
# when this toolchain cannot compile the unpatched checkout.
include(CheckCXXSourceCompiles)
check_cxx_source_compiles("
  #include <cstddef>
  #include <cstdint>
  #include <type_traits>
  static_assert(!std::is_same<std::size_t, std::uint64_t>::value);
  int main() { return 0; }
" _mr_contractor_size_t_differs_from_uint64)
check_cxx_source_compiles("
  #include <version>
  #if !defined(_LIBCPP_VERSION)
  #error not libcxx
  #endif
  int main() { return 0; }
" _mr_contractor_uses_libcxx)

set(_mr_contractor_needs_size_t_fix OFF)
if (_mr_contractor_size_t_differs_from_uint64)
  set(_mr_contractor_needs_size_t_fix ON)
endif()

set(_mr_contractor_needs_libcxx_includes OFF)
if (_mr_contractor_uses_libcxx OR APPLE OR CMAKE_CXX_FLAGS MATCHES "stdlib=libc\\+\\+")
  set(_mr_contractor_needs_libcxx_includes ON)
endif()

# Apple Clang rejected the dependent select call without the template keyword.
set(_mr_contractor_needs_template_keyword OFF)
if (APPLE)
  set(_mr_contractor_needs_template_keyword ON)
endif()

function(_mr_contractor_patch_fetched_file path original replacement required)
  if (NOT EXISTS "${path}")
    return()
  endif()
  file(READ "${path}" _src)
  string(REPLACE "\r\n" "\n" _src "${_src}")
  set(_patched "${_src}")
  string(REPLACE "${original}" "${replacement}" _patched "${_patched}")
  if (_patched STREQUAL _src)
    return()
  endif()
  if (NOT "${CPM_work_contract_SOURCE}" STREQUAL "")
    if (required)
      message(FATAL_ERROR "work_contract at ${path} needs a compatibility fix for this toolchain; CPM_work_contract_SOURCE checkouts are not modified")
    endif()
    return()
  endif()
  file(WRITE "${path}" "${_patched}")
endfunction()

set(_mr_contractor_work_contract_tree
  "${work_contract_SOURCE_DIR}/include/work_contract/signal_tree/tree.h")
if (EXISTS "${_mr_contractor_work_contract_tree}")
  file(READ "${_mr_contractor_work_contract_tree}" _mr_contractor_work_contract_tree_src)
  string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_tree_src "${_mr_contractor_work_contract_tree_src}")
  if (_mr_contractor_work_contract_tree_src MATCHES "template <std::size_t N>\n(inline|template)")
    _mr_contractor_patch_fetched_file(
      "${_mr_contractor_work_contract_tree}"
      "template <std::size_t N>\ninline std::pair<bool, bool> bcpp::implementation::signal_tree::tree<N>::set"
      "template <std::uint64_t N>\ninline std::pair<bool, bool> bcpp::implementation::signal_tree::tree<N>::set"
      "${_mr_contractor_needs_size_t_fix}")
    _mr_contractor_patch_fetched_file(
      "${_mr_contractor_work_contract_tree}"
      "template <std::size_t N>\ninline bool bcpp::implementation::signal_tree::tree<N>::empty"
      "template <std::uint64_t N>\ninline bool bcpp::implementation::signal_tree::tree<N>::empty"
      "${_mr_contractor_needs_size_t_fix}")
    _mr_contractor_patch_fetched_file(
      "${_mr_contractor_work_contract_tree}"
      "template <std::size_t N>\ntemplate <template <std::uint64_t, std::uint64_t> class select_function>\ninline auto bcpp::implementation::signal_tree::tree<N>::select"
      "template <std::uint64_t N>\ntemplate <template <std::uint64_t, std::uint64_t> class select_function>\ninline auto bcpp::implementation::signal_tree::tree<N>::select"
      "${_mr_contractor_needs_size_t_fix}")
    file(READ "${_mr_contractor_work_contract_tree}" _mr_contractor_work_contract_tree_check)
    string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_tree_check "${_mr_contractor_work_contract_tree_check}")
    if (_mr_contractor_needs_size_t_fix AND _mr_contractor_work_contract_tree_check MATCHES "template <std::size_t N>\n(inline|template)")
      message(FATAL_ERROR "Failed to align work_contract tree member definitions with std::uint64_t")
    endif()
  endif()
endif()

_mr_contractor_patch_fetched_file(
  "${work_contract_SOURCE_DIR}/src/work_contract_group.cpp"
  "available_[subTreeIndex].select<largest_child_selector>"
  "available_[subTreeIndex].template select<largest_child_selector>"
  "${_mr_contractor_needs_template_keyword}")

# libc++ declares std::exception_ptr and std::vector without defining them
# until <exception> and <vector> are included. Apple Clang then rejects the
# inline std::current_exception() call while compiling this library's tests.
set(_mr_contractor_work_contract_group
  "${work_contract_SOURCE_DIR}/include/work_contract/work_contract_group.h")
if (EXISTS "${_mr_contractor_work_contract_group}")
  file(READ "${_mr_contractor_work_contract_group}" _mr_contractor_work_contract_group_src)
  string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_group_src "${_mr_contractor_work_contract_group_src}")
  # The synced library keeps this path as a wrapper. The implementation header
  # already includes <exception> and <vector>. Only the 2025 header needs the
  # includes added, and that header is the one that includes <bit>.
  if (_mr_contractor_work_contract_group_src MATCHES "#include <bit>"
      AND NOT _mr_contractor_work_contract_group_src MATCHES "#include <exception>")
    _mr_contractor_patch_fetched_file(
      "${_mr_contractor_work_contract_group}"
      "#include <bit>"
      "#include <bit>\n#include <exception>\n#include <vector>"
      "${_mr_contractor_needs_libcxx_includes}")
    file(READ "${_mr_contractor_work_contract_group}" _mr_contractor_work_contract_group_check)
    if (_mr_contractor_needs_libcxx_includes AND NOT _mr_contractor_work_contract_group_check MATCHES "#include <exception>")
      message(FATAL_ERROR "Failed to add <exception> and <vector> to work_contract_group.h")
    endif()
  endif()
endif()

# The synced signal tree includes <linux/futex.h> from blocking_state.h, and the
# process-shared wait uses futex syscalls and ::timespec. Those declarations are
# parsed even when the group is non-blocking, so MSVC and Apple Clang cannot
# compile the header. Linux keeps the futex path. Other platforms wait on the
# sequence word with a short yield loop. A checkout supplied through
# CPM_work_contract_SOURCE is left unmodified.
set(_mr_contractor_work_contract_blocking
  "${work_contract_SOURCE_DIR}/src/library/signal_tree/blocking_state.h")
if (EXISTS "${_mr_contractor_work_contract_blocking}")
  file(READ "${_mr_contractor_work_contract_blocking}" _mr_contractor_work_contract_blocking_src)
  string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_blocking_src "${_mr_contractor_work_contract_blocking_src}")
  if (_mr_contractor_work_contract_blocking_src MATCHES "#include <linux/futex.h>"
      OR _mr_contractor_work_contract_blocking_src MATCHES "MR_CONTRACTOR_PORTABLE_BLOCKING_WAIT")
    set(_mr_contractor_needs_portable_wait OFF)
    if (WIN32 OR APPLE OR NOT CMAKE_SYSTEM_NAME STREQUAL "Linux")
      set(_mr_contractor_needs_portable_wait ON)
    endif()
    if (_mr_contractor_needs_portable_wait)
      _mr_contractor_patch_fetched_file(
        "${_mr_contractor_work_contract_blocking}"
        "#include <linux/futex.h>\n#include <sys/syscall.h>\n#include <unistd.h>"
        "// MR_CONTRACTOR_PORTABLE_BLOCKING_WAIT\n#if defined(__linux__)\n#include <linux/futex.h>\n#include <sys/syscall.h>\n#include <unistd.h>\n#else\n#include <thread>\n#endif"
        "${_mr_contractor_needs_portable_wait}")
      _mr_contractor_patch_fetched_file(
        "${_mr_contractor_work_contract_blocking}"
        "        static void wait\n        (\n            std::atomic<std::uint32_t> &,\n            std::uint32_t,\n            ::timespec const *\n        ) noexcept;"
        "        static void wait\n        (\n            std::atomic<std::uint32_t> &,\n            std::uint32_t,\n            std::chrono::nanoseconds\n        ) noexcept;"
        "${_mr_contractor_needs_portable_wait}")
      _mr_contractor_patch_fetched_file(
        "${_mr_contractor_work_contract_blocking}"
        "        auto const remaining = std::chrono::duration_cast<std::chrono::nanoseconds>(deadline - now);\n        auto const seconds = std::chrono::duration_cast<std::chrono::seconds>(remaining);\n        auto const nanoseconds = remaining - seconds;\n        ::timespec timeout\n        {\n            static_cast<::time_t>(seconds.count()),\n            static_cast<long>(nanoseconds.count())\n        };\n\n        wait(state_->wakeSequence_, sequence, &timeout);"
        "        auto const remaining = std::chrono::duration_cast<std::chrono::nanoseconds>(deadline - now);\n        wait(state_->wakeSequence_, sequence, remaining);"
        "${_mr_contractor_needs_portable_wait}")
      _mr_contractor_patch_fetched_file(
        "${_mr_contractor_work_contract_blocking}"
        "    auto * address = reinterpret_cast<std::uint32_t *>(&sequence);\n    static_cast<void>(::syscall(SYS_futex, address, FUTEX_WAKE, INT_MAX, nullptr, nullptr, 0));"
        "#if defined(__linux__)\n    auto * address = reinterpret_cast<std::uint32_t *>(&sequence);\n    static_cast<void>(::syscall(SYS_futex, address, FUTEX_WAKE, INT_MAX, nullptr, nullptr, 0));\n#else\n    sequence.notify_all();\n#endif"
        "${_mr_contractor_needs_portable_wait}")
      _mr_contractor_patch_fetched_file(
        "${_mr_contractor_work_contract_blocking}"
        "    std::uint32_t expected,\n    ::timespec const * timeout\n) noexcept\n{\n    auto * address = reinterpret_cast<std::uint32_t *>(&sequence);\n    static_cast<void>(::syscall(SYS_futex, address, FUTEX_WAIT, expected, timeout, nullptr, 0));\n}"
        "    std::uint32_t expected,\n    std::chrono::nanoseconds timeout\n) noexcept\n{\n#if defined(__linux__)\n    auto const seconds = std::chrono::duration_cast<std::chrono::seconds>(timeout);\n    auto const nanoseconds = timeout - seconds;\n    ::timespec timespecTimeout\n    {\n        static_cast<::time_t>(seconds.count()),\n        static_cast<long>(nanoseconds.count())\n    };\n    auto * address = reinterpret_cast<std::uint32_t *>(&sequence);\n    static_cast<void>(::syscall(SYS_futex, address, FUTEX_WAIT, expected, &timespecTimeout, nullptr, 0));\n#else\n    auto const deadline = std::chrono::steady_clock::now() + timeout;\n    while (sequence.load(std::memory_order_acquire) == expected)\n    {\n        if (std::chrono::steady_clock::now() >= deadline)\n            return;\n        std::this_thread::yield();\n    }\n#endif\n}"
        "${_mr_contractor_needs_portable_wait}")
      file(READ "${_mr_contractor_work_contract_blocking}" _mr_contractor_work_contract_blocking_check)
      string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_blocking_check "${_mr_contractor_work_contract_blocking_check}")
      if (NOT _mr_contractor_work_contract_blocking_check MATCHES "MR_CONTRACTOR_PORTABLE_BLOCKING_WAIT"
          OR NOT _mr_contractor_work_contract_blocking_check MATCHES "std::chrono::nanoseconds timeout"
          OR _mr_contractor_work_contract_blocking_check MATCHES "::timespec const")
        message(FATAL_ERROR "Failed to make work_contract blocking_state.h compile without Linux futex headers")
      endif()
    endif()
  endif()
endif()

# MSVC rejects the out-of-line select definitions in signal_tree.h with C2244.
# The member declarations constrain node_traits without a namespace, while the
# definitions name bcpp::concurrency::node_traits. GCC and Clang treat those
# constraints as the same. Qualify the declarations so MSVC can match them.
set(_mr_contractor_work_contract_signal_tree
  "${work_contract_SOURCE_DIR}/src/library/signal_tree/signal_tree.h")
if (MSVC AND EXISTS "${_mr_contractor_work_contract_signal_tree}")
  file(READ "${_mr_contractor_work_contract_signal_tree}" _mr_contractor_work_contract_signal_tree_src)
  string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_signal_tree_src "${_mr_contractor_work_contract_signal_tree_src}")
  if (_mr_contractor_work_contract_signal_tree_src MATCHES "requires node_traits<current_level>::is_leaf"
      OR _mr_contractor_work_contract_signal_tree_src MATCHES "requires bcpp::concurrency::node_traits<current_level>::is_leaf")
    _mr_contractor_patch_fetched_file(
      "${_mr_contractor_work_contract_signal_tree}"
      "        requires node_traits<current_level>::is_leaf"
      "        requires bcpp::concurrency::node_traits<current_level>::is_leaf"
      ON)
    _mr_contractor_patch_fetched_file(
      "${_mr_contractor_work_contract_signal_tree}"
      "        requires (not node_traits<current_level>::is_leaf)"
      "        requires (not bcpp::concurrency::node_traits<current_level>::is_leaf)"
      ON)
    file(READ "${_mr_contractor_work_contract_signal_tree}" _mr_contractor_work_contract_signal_tree_check)
    string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_signal_tree_check "${_mr_contractor_work_contract_signal_tree_check}")
    if (_mr_contractor_work_contract_signal_tree_check MATCHES "requires node_traits<current_level>::is_leaf"
        OR _mr_contractor_work_contract_signal_tree_check MATCHES "requires \\(not node_traits<current_level>::is_leaf\\)")
      message(FATAL_ERROR "Failed to qualify work_contract signal_tree select constraints for MSVC")
    endif()
  endif()
endif()

CPMAddPackage("gh:4J-company/function47#master")

if (NOT TARGET mp)
  file(
    DOWNLOAD
    https://raw.githubusercontent.com/qlibs/mp/main/mp
    ${CMAKE_CURRENT_BINARY_DIR}/_deps/mp-src/mp/mp
  )
  add_library(mp INTERFACE "")
  target_include_directories(mp INTERFACE ${CMAKE_CURRENT_BINARY_DIR}/_deps/mp-src/)
endif()

if (MR_CONTRACTOR_ENABLE_BENCHMARK)
  include(cmake/benchdeps.cmake)
endif()

if (benchmark_ADDED)
  # patch benchmark target
  set_target_properties(benchmark PROPERTIES CXX_STANDARD 17)
endif()

if (MR_CONTRACTOR_ENABLE_TESTING)
  CPMFindPackage(
    NAME googletest
    GITHUB_REPOSITORY google/googletest
    GIT_TAG main
    OPTIONS
      "INSTALL_GTEST OFF"
      "gtest_force_shared_crt ON"
  )
endif()

