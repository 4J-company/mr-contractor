file(
  DOWNLOAD
  https://github.com/cpm-cmake/CPM.cmake/releases/download/v0.40.2/CPM.cmake
  ${CMAKE_CURRENT_BINARY_DIR}/cmake/CPM.cmake
  EXPECTED_HASH SHA256=c8cdc32c03816538ce22781ed72964dc864b2a34a310d3b7104812a5ca2d835d
)
include(${CMAKE_CURRENT_BINARY_DIR}/cmake/CPM.cmake)

CPMAddPackage("gh:4J-company/work_contract#main")

# work_contract declares signal_tree::tree with std::uint64_t, but defines its
# members with std::size_t. Those are the same type on Linux and 64-bit Windows,
# and distinct types on Apple platforms, where the definitions then fail to match.
set(_mr_contractor_work_contract_tree
  "${work_contract_SOURCE_DIR}/include/work_contract/signal_tree/tree.h")
if (NOT EXISTS "${_mr_contractor_work_contract_tree}")
  message(FATAL_ERROR "work_contract tree.h was not found at ${_mr_contractor_work_contract_tree}")
endif()
file(READ "${_mr_contractor_work_contract_tree}" _mr_contractor_work_contract_tree_src)
string(REPLACE "\r\n" "\n" _mr_contractor_work_contract_tree_src "${_mr_contractor_work_contract_tree_src}")
set(_mr_contractor_work_contract_tree_patched "${_mr_contractor_work_contract_tree_src}")
string(REPLACE
  "template <std::size_t N>\ninline std::pair<bool, bool> bcpp::implementation::signal_tree::tree<N>::set"
  "template <std::uint64_t N>\ninline std::pair<bool, bool> bcpp::implementation::signal_tree::tree<N>::set"
  _mr_contractor_work_contract_tree_patched
  "${_mr_contractor_work_contract_tree_patched}")
string(REPLACE
  "template <std::size_t N>\ninline bool bcpp::implementation::signal_tree::tree<N>::empty"
  "template <std::uint64_t N>\ninline bool bcpp::implementation::signal_tree::tree<N>::empty"
  _mr_contractor_work_contract_tree_patched
  "${_mr_contractor_work_contract_tree_patched}")
string(REPLACE
  "template <std::size_t N>\ntemplate <template <std::uint64_t, std::uint64_t> class select_function>\ninline auto bcpp::implementation::signal_tree::tree<N>::select"
  "template <std::uint64_t N>\ntemplate <template <std::uint64_t, std::uint64_t> class select_function>\ninline auto bcpp::implementation::signal_tree::tree<N>::select"
  _mr_contractor_work_contract_tree_patched
  "${_mr_contractor_work_contract_tree_patched}")
if (_mr_contractor_work_contract_tree_patched MATCHES "template <std::size_t N>\n(inline|template)")
  message(FATAL_ERROR "Failed to align work_contract tree member definitions with std::uint64_t")
endif()
if (NOT _mr_contractor_work_contract_tree_patched STREQUAL _mr_contractor_work_contract_tree_src)
  file(WRITE "${_mr_contractor_work_contract_tree}" "${_mr_contractor_work_contract_tree_patched}")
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

