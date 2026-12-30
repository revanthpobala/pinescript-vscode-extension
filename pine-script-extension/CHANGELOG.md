# Changelog

## [Unreleased] - 2026-12-28
### Added
- **Pine v4/v5 Migration Diagnostics (`PSP006_LEGACY`):** Flags removed v4/v5 functions (`study`, `security`, `sma`, `ema`, `rsi`, `atr`, `crossover`, `iff`, etc.) and the removed `transp` named parameter inside `//@version=6` scripts, with direct rename quick fixes. Strictly suppressed for non-v6 scripts, shadowed user/library symbols, member accesses, and `ERROR` nodes.
- **2025–2026 Pine v6 Built-ins & Parameters:**
  - Added `request.footprint()` and `box.set_xloc()` to `definitions.json` (and `box.set_xloc` to `VOID_FUNCTIONS`).
  - Added `active` to `input()` and all 12 `input.*()` functions, `bars_back` and `timeframe_bars_back` to `time()` / `time_close()`, `linestyle` to `plot()`, and `calc_on_every_history_tick` to `strategy()`.
  - Added `aggressor` namespace and built-ins `bid`, `ask`, `aggressor_side`, `aggressor.buy`, `aggressor.sell`, `syminfo.isin`, `syminfo.current_contract`, `syminfo.mincontract`, `syminfo.main_tickerid`, `timeframe.main_period`, `strategy.closedtrades.first_index`, and `plot.linestyle_*`.
- **Parser Binding Test:** Added `tree-sitter-pinescript/bindings/node/binding_test.js` (`node --test bindings/node/*_test.js`).

### Fixed
- **`PSP004` Repainting & Future-Data-Leak Safety:** `request.security()` with `barmerge.lookahead_on` and no historical offset (`[1]`) now emits `PSP004_LOOKAHEAD_LEAK` instead of passing silently. Quick fixes for `PSP004` and `PSP004_LOOKAHEAD_LEAK` now offset the requested `expression` with `[1]` (wrapping compound expressions in parens) alongside `barmerge.lookahead_on`.
- **`box.new()` False Positive:** Marked overload-only parameters `top_left` and `bottom_right` as optional so 4-argument `box.new(left, top, right, bottom)` calls are no longer flagged as missing arguments.
- **Broken `npm run lint`:** Replaced missing `eslint` (incompatible with TypeScript 7) with `oxlint --deny-warnings ./client/src ./server/src` and resolved all 17 pre-existing unused-import/variable/escape warnings across `server.ts`, `analyzer.ts`, and `convert_docs.js`.
- **Security Advisories:** Cleared all moderate `minimatch` and `semver` vulnerabilities in `client` and `tree-sitter-pinescript` lockfiles (`0 vulnerabilities` across all subprojects).

### Changed
- **Dependency Upgrades:** Upgraded `typescript` (`^7.1.2`), `@types/node` (`^26.6.12`), `@types/vscode` (`^1.150.0`), `vscode-languageclient` (`^12.0.0`), `vscode-languageserver` (`^11.0.2`), `web-tree-sitter` (`^0.27.3`), `oxlint` (`^1.100.0`), `tree-sitter-cli` (`^0.27.3`), and `tree-sitter` (`^0.25.1`). Bumped `engines.vscode` and README requirement to `^1.91.0` to match `vscode-languageclient@12.0.0`.
- **N-API Native Binding:** Migrated `tree-sitter-pinescript/bindings/node/binding.cc` from `nan` to `node-addon-api` (`Napi::External` + `LANGUAGE_TYPE_TAG`), removed `nan`, and fixed the `peerDependenciesMeta.tree_sitter` typo.
- **Packaging & CI Refinements:** Trimmed `.vscodeignore` to drop `server/out/test/**`, `server/scripts/**`, `server/wasm/**`, `*.map`, `*.vsix`, lockfiles, and `web-tree-sitter/debug/**` (VSIX reduced from 2.47 MB / 51 files to 1.43 MB / 26 files). Updated `.github/workflows/release.yml` to Node 22 with `npm ci`, lint, and server tests, removing stale native `tree-sitter-pinescript` server rebuild steps.
- **Repository Cleanup:** Removed `.devin/` bot tooling, stray root `package-lock.json`, and untracked `client/tsconfig.tsbuildinfo`.
- **Test Suite Expansion:** Expanded server regression suite from 77 to **96 tests** (96 passed, 0 failed).

## [1.4.2] - 2026-10-24
### Added
- **Multi-File / Library Awareness:** Workspace-wide indexing of Pine Script libraries. Resolves `import` namespaces and aliases, enabling cross-file completions, jump to definition, hover tooltips, and method call validation.
- **Code Actions & Quick Fixes:** Interactive quick fixes in VS Code:
  - Automatic operator spacing fixes (`= >` -> `=>`, `+ =` -> `+=`, `! =` -> `!=`, etc.).
  - Automatic `request.security()` lookahead repainting fixes (safely replaces `barmerge.lookahead_off` with `barmerge.lookahead_on`).
  - Strategy declaration cost templates (`commission_type`, `commission_value`, `slippage`).
  - Diagnostic suppression via `// @pine-ignore-next-line`.
- **`request.security()` Repainting Diagnostics (`PSP004`):** Flags multi-timeframe calls missing `barmerge.lookahead_on` that risk intrabar historical repainting.
- **Strategy Backtest Quality Diagnostics (`PSP005`):**
  - Missing commission and slippage detection (`PSP005_COSTS`).
  - Orphaned `strategy.exit()` from_entry ID validation (`PSP005_ORPHAN`).
  - Unconditional `strategy.close_all()` warning (`PSP005_UNCONDITIONAL`).

### Changed
- **License Modernization:** Converted repository and extension licensing to standard MIT.
- **Dependency Upgrades:** Modernized development toolchain including `@types/node` (^26.6.5), `web-tree-sitter` (^0.27.1), `vscode-languageserver` (^11.0.0), `vscode-languageserver-textdocument` (^1.0.16), and `vscode-languageclient` (^11.0.0).
- **Test Suite Expansion:** Expanded automated regression test suite to 77 tests with 100% pass rate.

## [1.4.1] - 2026-10-03
### Changed
- **Dependency Upgrades & Infrastructure:** Upgraded all workspace dependencies across client, server, extension root, and tree-sitter modules.
- **Parser & Runtime Modernization:** Rebuilt tree-sitter WebAssembly grammar and updated TypeScript DOM definitions for latest environments.
- **CI / CD Enhancements:** Added manual dispatch triggers and automated VSIX artifact capture in GitHub Actions release workflows.

## [1.4.0] - 2026-07-14
### Added
- **Inputs Preview**: Click on the pine script pro icon in the status bar to preview the inputs of the current script.

## [1.3.1] - 2026-06-21
### Fixed
- **Malformed Operator Detection:** The static analyzer now perfectly catches and flags all improperly spaced multi-character operators (e.g. `+ =`, `= =`, `= >`, `>=`) with explicit error messages instead of cascading AST failures.
- **"No Noise" Policy Edge Cases:** Fixed false positives where the static analyzer mistakenly threw malformed operator or unused variable diagnostics on code written inside `// line comments` or `/* block comments */`.
- **Non-Intrusive Formatter Update:** Overhauled the auto-formatter to act as a "Silent Healer." It no longer aggressively forces spaces around assignment operators or breaks custom vertical alignment. It now strictly focuses on collapsing malformed compound operators (`+ =` -> `+=`) and function declaration operators (`= >` -> `=>`) without touching your preferred spacing.

## [1.3.0] - 2026-06-13
### Added
- **Go to Definition**: Navigate directly to variable declarations and user-defined functions by using `Cmd+Click` (`F12`). Accurately respects lexical block-scoping.
- **Inlay Hints**: Native inline parameter labels (e.g., `source:`, `length:`) automatically populate for built-in Pine Script functions and your custom methods.
- **Auto-Formatter**: A safe, non-destructive formatting provider that automatically standardizes spacing around assignment operators (`=`, `:=`) and commas without mangling syntax.
- **Test-Driven Architecture**: Fully integrated LSP feature tests into the `test_runner.ts` framework, boosting suite to 50 active regression tests.
## [1.2.1] - 2026-05-29
### Fixed
- **False Positive: `plot(close)` flagged as error** — `title` and `show_last` were incorrectly marked as required in `definitions.json`. Only `series` is required for `plot()`. Resolves [#2](https://github.com/revanthpobala/pinescript-vscode-extension/issues/2).
- **False Positives across all `plot*` functions** — Corrected 16 parameters marked `optional: false` that are genuinely optional per the Pine Script v5/v6 reference:
  - `plot`: `title`, `show_last`
  - `plotshape`: `title`, `text`, `show_last`
  - `plotchar`: `title`, `char`, `text`, `show_last`
  - `plotarrow`: `title`, `show_last`
  - `plotbar`: `show_last`
  - `plotcandle`: `show_last`
  - `barcolor`: `show_last`
  - `bgcolor`: `show_last`
  - `hline`: `title`
- **Restored zero-arg validation for `plotshape()` and `plotchar()`** — Removed them from the `RELAXED_PARAM_FUNCTIONS` bypass now that their metadata is correct. `plotshape()` and `plotchar()` with no arguments will now correctly report an error.
- **Test coverage**: Added 18 new regression test cases (suite: 46 passing, 0 failing).

## [1.2.0] - 2026-03-01
### Infrastructure
- **Dependency Upgrade**: Major modernization of the development stack.
    - Upgraded `typescript` to `^5.9.3` for improved type inference and performance.
    - Upgraded `@types/node` to `^22.0.0` to match modern runtime requirements.
    - Updated `web-tree-sitter` to `^0.26.6` for improved stability in the WASM parser.
    - Updated `esbuild` to `^0.27.3` for faster and more reliable bundling.
- **Project Maintenance**: Synchronized dependencies across Root, Client, and Server to ensure build consistency.
- **Ecosystem Recognition**: Formally added to the `awesome-pinescript` community resource.
 
## [1.1.2] - 2026-01-24
### Stability & Precision
- **Relaxed Argument Validation**: Implemented smart validation relaxation for built-ins with flexible signatures (`nz`, `fill`, `plotchar`, `plotshape`, `log.info`, `log.warning`, `log.error`). This eliminates hundreds of false positive "Missing required arguments" errors in large scripts.
- **Enhanced Linter Logic**: Refined handling of dual-use identifiers (like `alert` and `plot`) to prevent "Namespace misuse" false positives while maintaining strict validation for true misuse (e.g., `ta()`).
- **Void Expression Checker**: Hardened enforcement of void-return rules for v6. Functions returning void are now reliably blocked from being used as expressions.
- **Improved Namespace Support**: Added the `log` namespace to support the latest Pine Script v6 native logging features.
- **Exhaustive Verification**: Successfully verified the analyzer's accuracy against a massive 200k+ line local trading repository with zero false positives on production code.

### Infrastructure
- **Clean Project Architecture**: Reorganized the server codebase into strict `src/`, `test/`, and `tools/` directories for better maintainability.
- **Robust Build System**: Automated the bundling of WASM and Pine Script metadata into the final extension package, ensuring 100% environment compatibility.
- **Automated Quality Testing**: Integrated a new test runner with 29+ core regression scenarios to ensure long-term stability.
### Fixed
- **Critical Memory Leak**: Resolved a major memory leak in the Tree-sitter WASM runtime by ensuring explicit deletion of syntax trees.
- **Memory Optimization**: Refactored internal traversal loops to use native WASM accessors, preventing `memory access out of bounds` errors on scripts over 5000 lines.
- **Improved Symbol Collection**: Added a regex-based fallback to harvest function definitions even when the parser encounters fragmented syntax (resolves common "Undefined function" false positives).
- **Shadowing Support**: Allowed local variables and parameters to share names with standard namespaces (e.g., `size`, `color`), fixing "Cannot assign to read-only" errors.
- **Descriptive Type Handling**: improved extraction of return types from core library methods with complex documentation strings.
- **Parameter Alignment**: Fixed a bug in `plotshape` and other multi-argument functions where syntax errors would cause positional arguments to shift wrongly.
- **Signature Help**: Hardened parameter detection to resist fractured AST nodes in broken code.

### Added
- **AST Caching**: Implemented per-document syntax tree caching to reduce CPU usage and improve response times for Hover, Completion, and Signature Help.

## [1.1.0] - 2026-01-05
### Added
- **Pine Script v6 Support**: Full support for newest Pine Script types and methods.
- **User-Defined Types (UDT)**: Intelligent tooltips and type checking for custom types and constructors.
- **Anonymous Functions**: Support for `=>` syntax in assignments and variable declarations.
- **Enhanced Global Search**: Improved symbol resolution across large files.
