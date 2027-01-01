# tsv

> tooling · ready · Rust · https://tsv.fuz.dev/

[tsv](https://github.com/fuzdev/tsv) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/tsv

Listed below: 2 consumers, 1 more for development, 9 dependencies for development, 19 holds, 16 comparisons, 12 gate entries, 3 kept actions, 2 moved rules, 8 values records.

In brief:

- Check (tsv): `npm run check`, which its `CLAUDE.md` comments: full committed-tree gate: fmt, audits, typecheck, tests, clippy; runs no Deno task
- Check (tsv.fuz.dev): `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen --check, format check (run before committing)
- Used by: gro, tsv-format; and 1 more for development or a build
- Kept with a person: [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro); [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package); [Create a package or a crate](https://docs.fuz.dev/coherence/actions#action-create-a-package-or-a-crate)
- CI gap: [tsv's CI](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml) skips the two legs of its gate that read sibling checkouts, the wider Prettier round trip and corpus discovery

## Its check script and CI

### tsv

The `check` script of its `package.json`:

```
cargo fmt --check &&
npm run check:ast-schema &&
npm run format:audit &&
npm run pins:audit &&
npm run docs:audit &&
npm run docs:audit:docsrs &&
npm run deps:audit &&
npm run package:audit &&
npm run typecheck &&
npm run typecheck:features &&
npm run typecheck:wasm32 &&
npm run typecheck:release &&
npm run typecheck:scripts &&
npm run typecheck:bench-core &&
npm run conformance:audit &&
npm run conformance:audit:compiler &&
npm run variants:audit &&
npm run schema:audit &&
npm run scan:audit &&
npm run fanout:audit &&
npm run roundtrip:audit &&
npm run roundtrip:audit:prettier &&
npm run discovery:audit &&
npm run canonicalize:audit &&
npm run binding:audit &&
npm run authoring:audit &&
npm run paren:audit &&
npm run razor:audit &&
npm run fuzz:audit &&
npm run fuzz:audit:debug &&
npm run test:node &&
npm run test &&
npm run test:depth &&
npm run test:audits &&
npm run swallow:audit &&
npm run comments:audit &&
npm run gaps:audit &&
npm run blanks:audit &&
npm run fabrication:audit &&
npm run census:audit &&
npm run width:audit &&
npm run ignore:audit &&
npm run check:ast-types &&
npm run check:loc &&
npm run check:tape &&
npm run lint
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: full committed-tree gate: fmt, audits, typecheck, tests, clippy; runs no Deno task (line 12)

It is among the repos:

- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/release.yml` runs on push (tags v*), workflow_dispatch, schedule (at 17 6 * * 1)

### tsv.fuz.dev

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen --check, format check (run before committing) (line 8, marked as the command to run before committing)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

### tsv

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

In its docs directory:

- `docs/architecture.md`: Architecture
- `docs/audits.md`: Audit Gates
- `docs/benchmarks.md`: Benchmarks
- `docs/blank_audit.md`: Blank-Line Injection Audit
- `docs/checklist_css.md`: CSS Language Support
- `docs/checklist_svelte_compiler.md`: Svelte Compiler Support (tsv_svelte_compile)
- `docs/checklist_svelte.md`: Svelte Language Support
- `docs/checklist_typescript.md`: TypeScript Language Support
- `docs/cli.md`: CLI Architecture
- `docs/comments.md`: Comment Handling: The Detached Model
- `docs/compile_tooling.md`: Compiler Tooling
- `docs/compile_validation_ratchet.md`: Validation-Suite Ratchet
- `docs/conformance_prettier_css.md`: Prettier Conformance: CSS
- `docs/conformance_prettier_ignore.md`: Prettier Conformance: format-ignore / prettier-ignore
- `docs/conformance_prettier_svelte.md`: Prettier Conformance: Svelte
- `docs/conformance_prettier_ts_comments.md`: Prettier Conformance: TypeScript Comments
- `docs/conformance_prettier_ts.md`: Prettier Conformance: TypeScript
- `docs/conformance_prettier.md`: Prettier Conformance
- `docs/conformance_svelte_compiler.md`: Svelte Compiler Conformance
- `docs/conformance_svelte_ts.md`: Svelte Conformance: TypeScript
- `docs/conformance_svelte.md`: Svelte Conformance
- `docs/conformance_test262.md`: test262 Integration for Parser Testing
- `docs/conformance_tsc.md`: TypeScript Compiler Corpus Conformance
- `docs/directives.md`: Directives
- `docs/divergence_detector.md`: Divergence Detector
- `docs/fixture_naming.md`: Fixture Content Naming Conventions
- `docs/fixture_overview.md`: Fixture Validation and Patterns Guide
- `docs/fixture_workflow.md`: Fixture Creation Workflow
- `docs/gap_audit.md`: Gap-Injection Audit
- `docs/gate_counts.md`: Pinned Gate Counts
- `docs/imports.md`: Import Records
- `docs/performance_method.md`: Performance: the measurement process
- `docs/performance.md`: Performance
- `docs/strip.md`: The Type Strip
- `docs/tape_format.md`: The tape: tsv's binary parse wire
- `docs/tasks.md`: Tasks
- `docs/typechecker.md`: Typechecker (experimental)
- `docs/workflow_corpus.md`: Corpus-Driven Formatting Conformance Workflow
- `docs/workflow_test262.md`: test262 Conformance Workflow

For one directory:

- `benches/js/CLAUDE.md`: Benchmarking & Corpus Comparison Infrastructure
- `crates/tsv_binding/CLAUDE.md`
- `crates/tsv_check/CLAUDE.md`
- `crates/tsv_cli/CLAUDE.md`
- `crates/tsv_css/CLAUDE.md`
- `crates/tsv_debug/CLAUDE.md`
- `crates/tsv_discover/CLAUDE.md`
- `crates/tsv_ffi/CLAUDE.md`
- `crates/tsv_html/CLAUDE.md`
- `crates/tsv_ignore/CLAUDE.md`
- `crates/tsv_lang/CLAUDE.md`
- `crates/tsv_napi/CLAUDE.md`
- `crates/tsv_svelte_compile/CLAUDE.md`
- `crates/tsv_svelte/CLAUDE.md`
- `crates/tsv_ts/CLAUDE.md`
- `crates/tsv_wasm/CLAUDE.md`

### tsv.fuz.dev

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [gro](https://docs.fuz.dev/projects/gro): runtime, in Cargo.toml (registry), through tsv_css, tsv_ignore, tsv_svelte, tsv_ts
- [gro](https://docs.fuz.dev/projects/gro): runtime, in package.json, through @fuzdev/tsv
- [tsv-format](https://docs.fuz.dev/projects/tsv-format) (vscode-extension-tsv-format): runtime, in package.json, through @fuzdev/tsv-format-wasm
- only for development or a build: blake3

Through another project:

- fuz_blog, through gro
- fuz_repos, through gro
- zzz, through fuz_repos, then gro
- fuz_ui, through gro, by an optional dependency
- fuz_app, through fuz_ui, then gro, by an optional dependency

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- only for development or a build: blake3, fuz_code, fuz_css, fuz_schema, fuz_ui, fuz_util, gro, mdz, svelte-docinfo

## What it declares from outside the stack

### tsv

- runtime, in Cargo.toml: argh, bumpalo, futures-util, js-sys, napi, napi-derive, serde, serde_json, similar, smallvec, talc, thiserror, tokio, unicode-ident, unicode-segmentation, unicode-width, wasm-bindgen, zmij
- build, in Cargo.toml: napi-build

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape) (in places), for the failure "Two copies drift apart"
- [Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool) (in places), for the failure "Green but wrong"
- [Written: Fix the code, not the expectation](https://docs.fuz.dev/coherence/checks#silenced-written) (in places), for the failure "A check is silenced instead of satisfied"
- [Tool: Suppressions that expire](https://docs.fuz.dev/coherence/checks#silenced-tool) (in places), for the failure "A check is silenced instead of satisfied"
- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"
- [Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape) (in places), for the failure "A gate stops gating"
- [Tool: CI reruns the gate](https://docs.fuz.dev/coherence/checks#slow-tool) (in places), for the failure "A slow check gets skipped"
- [Shape: Fast tools](https://docs.fuz.dev/coherence/checks#slow-shape) (in places), for the failure "A slow check gets skipped"
- [Person: Approval before code, in tsv](https://docs.fuz.dev/coherence/claims#claim-person) (in places), for the failure "A wrong claim gets acted on"
- [Session: Check the claim against the code](https://docs.fuz.dev/coherence/claims#claim-session) (in places), for the failure "A wrong claim gets acted on"
- [Tool: Figures computed from reports](https://docs.fuz.dev/coherence/claims#claim-tool) (in places), for the failure "A wrong claim gets acted on"
- [Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool) (in places), for the failure "A stale statement is trusted"
- [Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session) (in places), for the failure "A predicted speedup that is not one"
- [Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool) (in places), for the failure "A predicted speedup that is not one"
- [Written: The correction is written down](https://docs.fuz.dev/coherence/sessions#recurs-written) (throughout), for the failure "A known mistake comes back"
- [Tool: The gate](https://docs.fuz.dev/coherence/sessions#recurs-tool) (in places), for the failure "A known mistake comes back"
- [Person: The maintainer releases](https://docs.fuz.dev/coherence/sessions#irreversible-person) (throughout), for the failure "An unattended session does something irreversible"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier) (reference): Fixtures hold Prettier's output with each difference documented, and a corpus diff fails on lost content or a new uncataloged difference. Runs: every change, fixtures; release, corpus diff. [CI workflow](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml)
- [tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself) (law): Formatting twice gives the same result, on every fixture and across a real-code corpus. Runs: every change, fixtures; release, corpus. [corpus bundle](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#the-corpus-bundle-auditcorpus)
- [tsv formatter against Its input, reparsed](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-reparsed) (law): Formatted output parses back to the same document as its source. Runs: every change, fixtures; release, corpus. [round-trip audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#formatreparse-round-trip-audit-roundtripaudit)
- [tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered) (law): A Svelte component renders the same before and after formatting. Runs: every change, fixtures; release, corpus. [render audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#render-equivalence-audit-renderaudit)
- [tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser) (reference): Fixtures hold the canonical parser's syntax tree, and a deep diff over real codebases classifies every difference against a catalog. Runs: every change, fixtures; release, corpus diff. [fixture tests](https://github.com/fuzdev/tsv/blob/main/tests/fixtures_tests.rs)
- [tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check) (reference): Fixtures hold ts-blank-space's output, a corpus diff runs against it, and a Node cross-check of the fixtures runs by hand. Runs: every change, fixtures; release, corpus diff; on demand, Node cross-check. [strip fixtures](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#strip-fixture-validation-stripfixturesvalidate)
- [tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record) (reference): Fixtures hold records read off the canonical parsers' trees, the recordings are checked against those parsers by hand, and the records must agree with oxc-parser's over a corpus. Runs: every change, fixtures; release, corpus; on demand, recordings against the parsers. [import differential](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#import-corpus-differential-importscorpus)
- [tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler) (reference): Fixtures hold the canonical reprint of what Svelte's compiler emits, and tsv's compiler must match it, comment positions aside. No shipped artifact links the compiler. Runs: every change, fixtures; release, the recordings, against Svelte's compiler as it runs; on demand, corpus comparison and the validation-suite ratchet. [compile fixtures](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#compile-fixture-validation-compilefixturesvalidate)
- [tsv formatter against Itself, on mutated input](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself-on-mutated-input) (law): Seeded mutations of the fixtures go through parse, format and reparse, and a panic, a second pass that formats differently, or a lost node fails. Runs: every change. [fuzzer](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#seeded-mutational-fuzzer-fuzzaudit)
- [tsv location wire against The reconstruction its npm package ships](https://docs.fuz.dev/coherence/oracles#oracle-tsv-location-wire-against-the-reconstruction-its-npm-package-ships) (twin): The two implementations of one definition of line and column must agree on every fixture. Runs: every change. [loc cross-grade](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#loc-cross-grade-checkloc)
- [tsv ignore matcher against git check-ignore](https://docs.fuz.dev/coherence/oracles#oracle-tsv-ignore-matcher-against-git-check-ignore) (reference): Nested ignore files are built in a throwaway repo, and the matcher must agree with git on every candidate path. Runs: every change. [git oracle test](https://github.com/fuzdev/tsv/blob/main/crates/tsv_ignore/tests/git_oracle.rs)
- [tsv WebAssembly build against tsv native build](https://docs.fuz.dev/coherence/oracles#oracle-tsv-webassembly-build-against-tsv-native-build) (build): Both engines must return the same bytes, exit code and error output. Runs: CI. [engine parity](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#engine-parity-audit-enginesaudit)
- [tsv parser against The test suites of Svelte's compiler and acorn-typescript](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-the-test-suites-of-sveltes-compiler-and-acorn-typescript) (suite): Accept and reject verdicts must match, and differences in tree shape are reported without failing. Runs: release. [suite conformance](https://github.com/fuzdev/tsv/blob/main/benches/js/CLAUDE.md#conformancesvelte-fixtures)
- [tsv TypeScript parser against The TypeScript compiler's recorded baselines](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typescript-parser-against-the-typescript-compilers-recorded-baselines) (suite): The compiler's baselines over its own test cases decide which programs are valid, and a rejection outside the ledger fails. Runs: release. [the oracle](https://github.com/fuzdev/tsv/blob/main/docs/conformance_tsc.md#the-oracle)
- [tsv parser against test262](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-test262) (suite): The programs that should parse must parse, held to a pinned count, and wrongly accepted programs are reported without failing. Runs: release. [current results](https://github.com/fuzdev/tsv/blob/main/docs/conformance_test262.md#current-results)
- [tsv typechecker against The recorded error baselines of TypeScript's Go port](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typechecker-against-the-recorded-error-baselines-of-typescripts-go-port) (suite): The checker's diagnostics over the compiler's test corpus are held to the baselines, for the cases that expect none and for the diagnostic families built so far: an extra diagnostic fails, and a missing one is classified by cause. The checker is experimental, and no shipped artifact links it. Runs: on demand. [gating status](https://github.com/fuzdev/tsv/blob/main/docs/typechecker.md#gating-status)

## Gates

- [Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts) (every change): Conformance coverage that quietly shrinks or shifts. Where: pglet, and tsv's fixture validation.
- [Links and anchors in Markdown](https://docs.fuz.dev/coherence/gates#gate-links-and-anchors-in-markdown) (every change): A dead relative link or anchor in any Markdown file of the repo. Where: tsv.
- [Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci) (CI): A WebAssembly bundle, native addon or native CLI of tsv outside its committed size band, and a WebAssembly build of fuz_schema over its committed ceiling. Where: tsv and fuz_schema.
- [Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers) (release): A parser or formatter difference that no ledger records. Where: tsv, whose publish script skips it and the corpus audit under its no-check flag.
- [Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base) (on demand): A performance regression: tsv fails a row past a committed percentage, and gro asks for a written reason. Where: gro and tsv.
- tsv.fuz.dev, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)
- tsv, by the classes of repos above: [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change)

Where CI runs less than the local gate, or does not run:

- [tsv's CI](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml) skips the two legs of its gate that read sibling checkouts, the wider Prettier round trip and corpus discovery

## Actions kept with a person

- [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro) (tool refuses, permission rule, dry run by default): The push tool never sends a tag, and the agent settings its docs recommend deny a raw push. The release script of tsv pushes its own tag, and changes nothing without an explicit flag.
- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.
- [Create a package or a crate](https://docs.fuz.dev/coherence/actions#action-create-a-package-or-a-crate) (written rule): Only a written rule: the release audit checks the crate graph, not new members, and tsv asks only that a new crate declare whether it publishes.

## Rules that moved down

- [Scan source for a delimiter with the cursor that skips comments and strings](https://docs.fuz.dev/coherence/moved#moved-scan-source-for-a-delimiter-with-the-cursor-that-skips-comments-and-strings) became: An audit in the gate that fails on any raw scan outside a reviewed list, each entry of which must still match a live site.
- [Copy the workspace's whole lint table into a crate that must differ on one lint](https://docs.fuz.dev/coherence/moved#moved-copy-the-workspaces-whole-lint-table-into-a-crate-that-must-differ-on-one-lint) became: The release audit fails a copied table that has dropped a lint or changed a level, and gro and tsv each carry a test for the same.

## Values

The order tsv states its priorities in, highest first (The [tsv README](https://github.com/fuzdev/tsv/blob/main/README.md#tsv)):

1. correctness
2. speed
3. binary size, memory usage
4. extensibility, modularity, reusability

Over every choice: staying simple.

- A decision: speed over size. Profile-guided builds of the shipped CLI and N-API addon. Cost: Larger binaries. [performance](https://github.com/fuzdev/tsv/blob/main/docs/performance.md#profile-guided-builds)
- A decision: speed over simplicity. Hand-written copies of a word loop kept, where folding them onto one shared walker ran more instructions. Cost: Duplicated code, each copy with its own proof. [performance method](https://github.com/fuzdev/tsv/blob/main/docs/performance_method.md#a-sorted-table-search-whose-answer-is-a-few-bytes-away-is-a-scan--and-the-class-belongs-to-the-document-not-the-ask)
- Passes the question of simplicity: tsv's [formatter](https://github.com/fuzdev/tsv/blob/main/README.md#tsv), which has a single style and no style options
- Where the stack falls short of correctness: tsv's [README](https://github.com/fuzdev/tsv/blob/main/README.md#tsv) says its parsers' rejection of invalid code is unfinished
- Where the stack falls short of performance: tsv [pins the few type widths](https://github.com/fuzdev/tsv/blob/main/docs/performance.md#10-tsv_debug-ast_census--tsv_debug-type_sizes--the-density-pair) a change must not move, and prints the rest
- Where the stack falls short of ownership: tsv's [README](https://github.com/fuzdev/tsv/blob/main/README.md#tsv) says it can be extended only by using its Rust crates as libraries or by forking it
- A context: A tool run over many files. tsv states speed first, then binary size and memory usage, and says a minimal build matters more for WASM. The [tsv README](https://github.com/fuzdev/tsv/blob/main/README.md#design)

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

### tsv

- `.github/workflows/check.yml`
  - cited: 1, 2, 3, 4
  - probed, has `npm run check`: 3, 5
  - probed, has `npm ci --prefix crates/tsv_debug/sidecar`: 3, 6
  - probed, has `npm run engines:audit`: 7
- `benches/js/CLAUDE.md`
  - cited at `#conformancesvelte-fixtures`: 8
- `benches/js/conformance.ts`
  - probed, has `run_corpus_compare_format`: 3
  - probed, has `'render:audit (pinned checkouts)'`: 9
  - probed, has `run_corpus_compare_parse`: 6
  - probed, has `SVELTE_FIXTURES_GATE`: 8
  - probed, has `TS_FIXTURES_GATE`: 8
  - probed, has `run_ts_repo_compare`: 10
- `benches/js/corpus_audit.ts`
  - probed, has `'roundtrip_audit'`: 11
- `benches/js/strip_fixtures.ts`
  - probed, has `stripTypeScriptTypes`: 12
- `crates/tsv_debug/src/fixtures/validation/errors.rs`
  - probed, has `RenderEquivalenceMismatch`: 9
- `crates/tsv_debug/src/fixtures/validation/mod.rs`
  - probed, has `validate_formatter_idempotent`: 13
- `crates/tsv_ignore/tests/git_oracle.rs`
  - cited: 5
  - probed, has `check-ignore`: 5
- `docs/audits.md`
  - cited at `#wire-type-drift-check-checkast-types`: 14
  - cited at `#conformance-audit-conformanceaudit`: 15, 16
  - cited at `#raw-find-scan-audit-scanaudit`: 17, 18
  - cited at `#canonical-pin-agreement-audit-pinsaudit`: 3
  - cited at `#the-corpus-bundle-auditcorpus`: 13
  - cited at `#formatreparse-round-trip-audit-roundtripaudit`: 11
  - cited at `#render-equivalence-audit-renderaudit`: 9
  - cited at `#strip-fixture-validation-stripfixturesvalidate`: 12
  - cited at `#import-corpus-differential-importscorpus`: 19
  - cited at `#compile-fixture-validation-compilefixturesvalidate`: 20
  - cited at `#seeded-mutational-fuzzer-fuzzaudit`: 21
  - cited at `#loc-cross-grade-checkloc`: 22
  - cited at `#engine-parity-audit-enginesaudit`: 7
  - cited at `#overview`: 23
- `docs/conformance_prettier.md`
  - cited at `#prettier-bug-index`: 3
- `docs/conformance_test262.md`
  - cited at `#current-results`: 24
  - cited at `#what-we-skip`: 24
- `docs/conformance_tsc.md`
  - cited at `#the-oracle`: 10
  - cited at `#scope`: 10
  - cited at `#the-ledgers`: 10
- `docs/divergence_detector.md`
  - cited at `#overmatching-audit`: 25
  - cited at `#classification`: 3
- `docs/fixture_overview.md`
  - cited at `#all-validation-rules`: 3, 6
- `docs/fixture_workflow.md`
  - cited at `#golden-rules`: 26
  - cited at `#steps-3-4-see-it-fail--approval-gate`: 27
  - cited at `#22-parser-verification`: 28
  - cited at `#common-mistakes`: 29
- `docs/gate_counts.md`
  - cited at `#pinned-gate-counts`: 30, 31, 32, 33
- `docs/performance_method.md`
  - cited at `#after-an-optimization`: 34
  - cited at `#a-sorted-table-search-whose-answer-is-a-few-bytes-away-is-a-scan--and-the-class-belongs-to-the-document-not-the-ask`: 35
- `docs/performance.md`
  - cited at `#10-tsv_debug-ast_census--tsv_debug-type_sizes--the-density-pair`: 36
  - cited at `#profile-guided-builds`: 37
  - probed, has `those pin the few widths a change must not move`: 36
- `docs/tasks.md`
  - cited at `#validateartifacts`: 38, 39
  - cited at `#validatenapi`: 38
  - cited at `#release`: 40, 41
- `docs/typechecker.md`
  - cited at `#gating-status`: 42
- `package.json`
  - probed, the `check` script has `npm run pins:audit`: 3
  - probed, the `check` script has `npm run test &&`: 3, 13, 9, 6, 12, 19, 20, 5, 32
  - probed, has `"test": "cargo test --workspace &&`: 3
  - probed, the `check` script lacks `conformance:all`: 3, 23
  - probed, the `check` script lacks `corpus:compare`: 3, 23
  - probed, the `check` script lacks `audit:corpus`: 13
  - probed, the `check` script has `npm run roundtrip:audit &&`: 11
  - probed, has `npm run strip:corpus:run && npm run imports:corpus:run`: 12, 19
  - probed, has `"strip:fixtures:oracle"`: 12
  - probed, the `check` script lacks `strip:fixtures:oracle`: 12
  - probed, has `"imports:fixtures:validate"`: 19
  - probed, the `check` script lacks `imports:fixtures:validate`: 19
  - probed, has `npm run compile:fixtures:validate &&`: 20
  - probed, the `check` script lacks `compile:fixtures:validate`: 20
  - probed, has `"compile:corpus:compare"`: 20
  - probed, has `"compile:validation"`: 20
  - probed, the `check` script lacks `compile:corpus:compare`: 20
  - probed, the `check` script lacks `compile:validation`: 20
  - probed, the `check` script has `npm run fuzz:audit &&`: 21
  - probed, the `check` script has `npm run check:loc`: 22
  - probed, the `check` script lacks `engines:audit`: 7
  - probed, has `"conformance:all": "npm run conformance:test262`: 24
  - probed, has `"conformance:tsc-check"`: 42
  - probed, the `check` script lacks `conformance:tsc-`: 42
  - probed, the `check` script has `npm run conformance:audit`: 16
  - probed, has `"conformance:all"`: 23
  - probed, has `"perf:ab"`: 43
  - probed, the `check` script lacks `perf:ab`: 43
- `README.md`
  - cited: 44
  - cited at `#tsv`: 45, 46, 47, 48
  - cited at `#design`: 49
  - probed, has `negative cases (rejecting invalid code) are unfinished`: 45
  - probed, has `limited to using its Rust crates as libraries (or forking)`: 47
- `scripts/engine_parity.ts`
  - probed, exists: 7
- `scripts/publish.ts`
  - probed, has `['run', 'conformance:all']`: 3, 9, 6, 12, 19, 20, 8, 10, 24, 23
  - probed, has `['run', 'audit:corpus']`: 13, 11
  - probed, has `the Step 3b conformance gates, AND the`: 23
- `tests/compile_fixtures_tests.rs`
  - probed, has `compare_canonical`: 20
- `tests/fixtures_tests.rs`
  - cited: 6
  - probed, has `sidecar::check().await`: 3, 9, 6
  - probed, has `FIXTURES_MIN`: 32
- `tests/imports_fixtures_tests.rs`
  - probed, exists: 19
- `tests/imports_self_check_tests.rs`
  - probed, exists: 19
- `tests/strip_fixtures_tests.rs`
  - probed, exists: 12
- any CI workflow
  - probed, lacks `conformance:all`: 3, 23
  - probed, lacks `corpus:compare`: 3, 23
  - probed, lacks `audit:corpus`: 13
  - probed, lacks `strip:fixtures:oracle`: 12
  - probed, lacks `imports:fixtures:validate`: 19
  - probed, lacks `compile:fixtures:validate`: 20
  - probed, lacks `compile:corpus:compare`: 20
  - probed, lacks `compile:validation`: 20
  - probed, lacks `conformance:tsc-`: 42
  - probed, has `npm run check`: 32, 16
  - probed, has `npm run validate:artifacts`: 39
  - probed, has `npm run validate:napi`: 39
  - probed, lacks `perf:ab`: 43

### tsv.fuz.dev

- `CLAUDE.md`
  - cited at `#benchmarks`: 50

Records:

1. [A gate stops gating, Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape)
2. [A slow check gets skipped, Tool: CI reruns the gate](https://docs.fuz.dev/coherence/checks#slow-tool)
3. [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier)
4. [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
5. [Oracles in use: tsv ignore matcher against git check-ignore](https://docs.fuz.dev/coherence/oracles#oracle-tsv-ignore-matcher-against-git-check-ignore)
6. [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser)
7. [Oracles in use: tsv WebAssembly build against tsv native build](https://docs.fuz.dev/coherence/oracles#oracle-tsv-webassembly-build-against-tsv-native-build)
8. [Oracles in use: tsv parser against The test suites of Svelte's compiler and acorn-typescript](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-the-test-suites-of-sveltes-compiler-and-acorn-typescript)
9. [Oracles in use: tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered)
10. [Oracles in use: tsv TypeScript parser against The TypeScript compiler's recorded baselines](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typescript-parser-against-the-typescript-compilers-recorded-baselines)
11. [Oracles in use: tsv formatter against Its input, reparsed](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-reparsed)
12. [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check)
13. [Oracles in use: tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself)
14. [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool)
15. [A stale statement is trusted, Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool)
16. [Gates: Links and anchors in Markdown](https://docs.fuz.dev/coherence/gates#gate-links-and-anchors-in-markdown)
17. [A known mistake comes back, Tool: The gate](https://docs.fuz.dev/coherence/sessions#recurs-tool)
18. [Rules that moved down: Scan source for a delimiter with the cursor that skips comments and strings](https://docs.fuz.dev/coherence/moved#moved-scan-source-for-a-delimiter-with-the-cursor-that-skips-comments-and-strings)
19. [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
20. [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
21. [Oracles in use: tsv formatter against Itself, on mutated input](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself-on-mutated-input)
22. [Oracles in use: tsv location wire against The reconstruction its npm package ships](https://docs.fuz.dev/coherence/oracles#oracle-tsv-location-wire-against-the-reconstruction-its-npm-package-ships)
23. [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
24. [Oracles in use: tsv parser against test262](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-test262)
25. [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool)
26. [A check is silenced instead of satisfied, Written: Fix the code, not the expectation](https://docs.fuz.dev/coherence/checks#silenced-written)
27. [A wrong claim gets acted on, Person: Approval before code, in tsv](https://docs.fuz.dev/coherence/claims#claim-person)
28. [A wrong claim gets acted on, Session: Check the claim against the code](https://docs.fuz.dev/coherence/claims#claim-session)
29. [A known mistake comes back, Written: The correction is written down](https://docs.fuz.dev/coherence/sessions#recurs-written)
30. [A check is silenced instead of satisfied, Tool: Suppressions that expire](https://docs.fuz.dev/coherence/checks#silenced-tool)
31. [A gate stops gating, Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool)
32. [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts)
33. [Glossary: pinned count](https://docs.fuz.dev/glossary#pinned-count)
34. [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
35. [A decision of tsv: speed over simplicity](https://docs.fuz.dev/values#decisions)
36. [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
37. [A decision of tsv: speed over size](https://docs.fuz.dev/values#decisions)
38. [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool)
39. [Gates: Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci)
40. [An unattended session does something irreversible, Person: The maintainer releases](https://docs.fuz.dev/coherence/sessions#irreversible-person)
41. [Actions kept with a person: Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package)
42. [Oracles in use: tsv typechecker against The recorded error baselines of TypeScript's Go port](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typechecker-against-the-recorded-error-baselines-of-typescripts-go-port)
43. [Gates: Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base)
44. [A slow check gets skipped, Shape: Fast tools](https://docs.fuz.dev/coherence/checks#slow-shape)
45. [Correctness, where the stack falls short](https://docs.fuz.dev/values#correctness)
46. [Simplicity, a decision that passes it](https://docs.fuz.dev/values#simplicity)
47. [Ownership, where the stack falls short](https://docs.fuz.dev/values#ownership)
48. [The order tsv states](https://docs.fuz.dev/values#orders)
49. [Performance by context: A tool run over many files](https://docs.fuz.dev/values#contexts)
50. [A wrong claim gets acted on, Tool: Figures computed from reports](https://docs.fuz.dev/coherence/claims#claim-tool)
