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
  static_assert(!std::is_same_v<std::size_t, std::uint64_t>);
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

