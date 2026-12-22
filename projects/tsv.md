# tsv

> tooling · ready · Rust · https://tsv.fuz.dev/

[tsv](https://github.com/fuzdev/tsv) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/tsv

Listed below: 2 consumers, 1 more for development, 9 dependencies for development, 19 holds, 16 comparisons, 12 gate entries, 3 kept actions, 2 moved rules, 5 values records.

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

- `npm run check`: full committed-tree gate: fmt, audits, typecheck, tests, clippy; runs no Deno task (line 111)

It is among the repos with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/release.yml` runs on push (tags v*), workflow_dispatch, schedule (at 17 6 * * 1)

### tsv.fuz.dev

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen --check, format check (run before committing) (line 12, marked as the command to run before committing)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [gro](https://docs.fuz.dev/projects/gro): runtime, in Cargo.toml (registry), through tsv_css, tsv_ignore, tsv_svelte, tsv_ts
- [gro](https://docs.fuz.dev/projects/gro): runtime, in package.json, through @fuzdev/tsv
- [tsv-format](https://docs.fuz.dev/projects/tsv-format) (vscode-extension-tsv-format): runtime, in package.json, through @fuzdev/tsv-format-wasm
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/tsv

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [blake3](https://docs.fuz.dev/projects/blake3) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_util
- [fuz_util](https://docs.fuz.dev/projects/fuz_util) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [gro](https://docs.fuz.dev/projects/gro) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz) (declared by tsv.fuz.dev): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo) (declared by tsv.fuz.dev): dev, in package.json, through svelte-docinfo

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

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. tsv.fuz.dev is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. tsv.fuz.dev is among the repos whose check script runs gro's check.
- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. tsv is among the repos with a Cargo workspace at the root.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. tsv.fuz.dev is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. tsv.fuz.dev is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. tsv.fuz.dev is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts) (every change): Conformance coverage that quietly shrinks or shifts. Where: pglet, and tsv's fixture validation.
- [Links and anchors in Markdown](https://docs.fuz.dev/coherence/gates#gate-links-and-anchors-in-markdown) (every change): A dead relative link or anchor in any Markdown file of the repo. Where: tsv.
- [Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci) (CI): A WebAssembly bundle, native addon or native CLI of tsv outside its committed size band, and a WebAssembly build of fuz_schema over its committed ceiling. Where: tsv and fuz_schema.
- [Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers) (release): A parser or formatter difference that no ledger records. Where: tsv, whose publish script skips it and the corpus audit under its no-check flag.
- [Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base) (on demand): A performance regression: tsv fails a row past a committed percentage, and gro asks for a written reason. Where: gro and tsv.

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
- A decision: speed over simplicity. Hand-written copies of a word loop kept, where folding them onto one shared walker measured slower. Cost: Duplicated code, each copy with its own proof. [performance method](https://github.com/fuzdev/tsv/blob/main/docs/performance_method.md#a-sorted-table-search-whose-answer-is-a-few-bytes-away-is-a-scan--and-the-class-belongs-to-the-document-not-the-ask)
- Where the stack falls short of performance: tsv [pins the few type widths](https://github.com/fuzdev/tsv/blob/main/docs/performance.md#10-tsv_debug-ast_census--tsv_debug-type_sizes--the-density-pair) a change must not move, in its test build, and prints the rest
- A context: By default. tsv's stated order: speed, then binary size and memory usage. The [tsv README](https://github.com/fuzdev/tsv/blob/main/README.md#design)

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

### tsv

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml), by [A gate stops gating, Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape); [A slow check gets skipped, Tool: CI reruns the gate](https://docs.fuz.dev/coherence/checks#slow-tool); [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
- cited: [`benches/js/CLAUDE.md#conformancesvelte-fixtures`](https://github.com/fuzdev/tsv/blob/main/benches/js/CLAUDE.md#conformancesvelte-fixtures), by [Oracles in use: tsv parser against The test suites of Svelte's compiler and acorn-typescript](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-the-test-suites-of-sveltes-compiler-and-acorn-typescript)
- cited: [`crates/tsv_ignore/tests/git_oracle.rs`](https://github.com/fuzdev/tsv/blob/main/crates/tsv_ignore/tests/git_oracle.rs), by [Oracles in use: tsv ignore matcher against git check-ignore](https://docs.fuz.dev/coherence/oracles#oracle-tsv-ignore-matcher-against-git-check-ignore)
- cited: [`docs/audits.md#wire-type-drift-check-checkast-types`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#wire-type-drift-check-checkast-types), by [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool)
- cited: [`docs/audits.md#conformance-audit-conformanceaudit`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#conformance-audit-conformanceaudit), by [A stale statement is trusted, Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool); [Gates: Links and anchors in Markdown](https://docs.fuz.dev/coherence/gates#gate-links-and-anchors-in-markdown)
- cited: [`docs/audits.md#raw-find-scan-audit-scanaudit`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#raw-find-scan-audit-scanaudit), by [A known mistake comes back, Tool: The gate](https://docs.fuz.dev/coherence/sessions#recurs-tool); [Rules that moved down: Scan source for a delimiter with the cursor that skips comments and strings](https://docs.fuz.dev/coherence/moved#moved-scan-source-for-a-delimiter-with-the-cursor-that-skips-comments-and-strings)
- cited: [`docs/audits.md#canonical-pin-agreement-audit-pinsaudit`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#canonical-pin-agreement-audit-pinsaudit), by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier)
- cited: [`docs/audits.md#the-corpus-bundle-auditcorpus`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#the-corpus-bundle-auditcorpus), by [Oracles in use: tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself)
- cited: [`docs/audits.md#formatreparse-round-trip-audit-roundtripaudit`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#formatreparse-round-trip-audit-roundtripaudit), by [Oracles in use: tsv formatter against Its input, reparsed](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-reparsed)
- cited: [`docs/audits.md#render-equivalence-audit-renderaudit`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#render-equivalence-audit-renderaudit), by [Oracles in use: tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered)
- cited: [`docs/audits.md#strip-fixture-validation-stripfixturesvalidate`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#strip-fixture-validation-stripfixturesvalidate), by [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check)
- cited: [`docs/audits.md#import-corpus-differential-importscorpus`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#import-corpus-differential-importscorpus), by [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
- cited: [`docs/audits.md#compile-fixture-validation-compilefixturesvalidate`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#compile-fixture-validation-compilefixturesvalidate), by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- cited: [`docs/audits.md#seeded-mutational-fuzzer-fuzzaudit`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#seeded-mutational-fuzzer-fuzzaudit), by [Oracles in use: tsv formatter against Itself, on mutated input](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself-on-mutated-input)
- cited: [`docs/audits.md#loc-cross-grade-checkloc`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#loc-cross-grade-checkloc), by [Oracles in use: tsv location wire against The reconstruction its npm package ships](https://docs.fuz.dev/coherence/oracles#oracle-tsv-location-wire-against-the-reconstruction-its-npm-package-ships)
- cited: [`docs/audits.md#engine-parity-audit-enginesaudit`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#engine-parity-audit-enginesaudit), by [Oracles in use: tsv WebAssembly build against tsv native build](https://docs.fuz.dev/coherence/oracles#oracle-tsv-webassembly-build-against-tsv-native-build)
- cited: [`docs/audits.md#overview`](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#overview), by [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- cited: [`docs/conformance_prettier.md#prettier-bug-index`](https://github.com/fuzdev/tsv/blob/main/docs/conformance_prettier.md#prettier-bug-index), by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier)
- cited: [`docs/conformance_test262.md#current-results`](https://github.com/fuzdev/tsv/blob/main/docs/conformance_test262.md#current-results), by [Oracles in use: tsv parser against test262](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-test262)
- cited: [`docs/conformance_test262.md#what-we-skip`](https://github.com/fuzdev/tsv/blob/main/docs/conformance_test262.md#what-we-skip), by [Oracles in use: tsv parser against test262](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-test262)
- cited: [`docs/conformance_tsc.md#the-oracle`](https://github.com/fuzdev/tsv/blob/main/docs/conformance_tsc.md#the-oracle), by [Oracles in use: tsv TypeScript parser against The TypeScript compiler's recorded baselines](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typescript-parser-against-the-typescript-compilers-recorded-baselines)
- cited: [`docs/conformance_tsc.md#scope`](https://github.com/fuzdev/tsv/blob/main/docs/conformance_tsc.md#scope), by [Oracles in use: tsv TypeScript parser against The TypeScript compiler's recorded baselines](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typescript-parser-against-the-typescript-compilers-recorded-baselines)
- cited: [`docs/conformance_tsc.md#the-ledgers`](https://github.com/fuzdev/tsv/blob/main/docs/conformance_tsc.md#the-ledgers), by [Oracles in use: tsv TypeScript parser against The TypeScript compiler's recorded baselines](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typescript-parser-against-the-typescript-compilers-recorded-baselines)
- cited: [`docs/divergence_detector.md#overmatching-audit`](https://github.com/fuzdev/tsv/blob/main/docs/divergence_detector.md#overmatching-audit), by [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool)
- cited: [`docs/divergence_detector.md#classification`](https://github.com/fuzdev/tsv/blob/main/docs/divergence_detector.md#classification), by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier)
- cited: [`docs/fixture_overview.md#all-validation-rules`](https://github.com/fuzdev/tsv/blob/main/docs/fixture_overview.md#all-validation-rules), by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser)
- cited: [`docs/fixture_workflow.md#golden-rules`](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#golden-rules), by [A check is silenced instead of satisfied, Written: Fix the code, not the expectation](https://docs.fuz.dev/coherence/checks#silenced-written)
- cited: [`docs/fixture_workflow.md#steps-3-4-see-it-fail--approval-gate`](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#steps-3-4-see-it-fail--approval-gate), by [A wrong claim gets acted on, Person: Approval before code, in tsv](https://docs.fuz.dev/coherence/claims#claim-person)
- cited: [`docs/fixture_workflow.md#22-parser-verification`](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#22-parser-verification), by [A wrong claim gets acted on, Session: Check the claim against the code](https://docs.fuz.dev/coherence/claims#claim-session)
- cited: [`docs/fixture_workflow.md#common-mistakes`](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#common-mistakes), by [A known mistake comes back, Written: The correction is written down](https://docs.fuz.dev/coherence/sessions#recurs-written)
- cited: [`docs/gate_counts.md#pinned-gate-counts`](https://github.com/fuzdev/tsv/blob/main/docs/gate_counts.md#pinned-gate-counts), by [A check is silenced instead of satisfied, Tool: Suppressions that expire](https://docs.fuz.dev/coherence/checks#silenced-tool); [A gate stops gating, Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool); [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts); [Glossary: pinned count](https://docs.fuz.dev/glossary#pinned-count)
- cited: [`docs/performance_method.md#after-an-optimization`](https://github.com/fuzdev/tsv/blob/main/docs/performance_method.md#after-an-optimization), by [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
- cited: [`docs/performance_method.md#a-sorted-table-search-whose-answer-is-a-few-bytes-away-is-a-scan--and-the-class-belongs-to-the-document-not-the-ask`](https://github.com/fuzdev/tsv/blob/main/docs/performance_method.md#a-sorted-table-search-whose-answer-is-a-few-bytes-away-is-a-scan--and-the-class-belongs-to-the-document-not-the-ask), by [A decision of tsv: speed over simplicity](https://docs.fuz.dev/values#decisions)
- cited: [`docs/performance.md#10-tsv_debug-ast_census--tsv_debug-type_sizes--the-density-pair`](https://github.com/fuzdev/tsv/blob/main/docs/performance.md#10-tsv_debug-ast_census--tsv_debug-type_sizes--the-density-pair), by [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
- cited: [`docs/performance.md#profile-guided-builds`](https://github.com/fuzdev/tsv/blob/main/docs/performance.md#profile-guided-builds), by [A decision of tsv: speed over size](https://docs.fuz.dev/values#decisions)
- cited: [`docs/tasks.md#validateartifacts`](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#validateartifacts), by [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool); [Gates: Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci)
- cited: [`docs/tasks.md#validatenapi`](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#validatenapi), by [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool)
- cited: [`docs/tasks.md#release`](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#release), by [An unattended session does something irreversible, Person: The maintainer releases](https://docs.fuz.dev/coherence/sessions#irreversible-person); [Actions kept with a person: Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package)
- cited: [`docs/typechecker.md#gating-status`](https://github.com/fuzdev/tsv/blob/main/docs/typechecker.md#gating-status), by [Oracles in use: tsv typechecker against The recorded error baselines of TypeScript's Go port](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typechecker-against-the-recorded-error-baselines-of-typescripts-go-port)
- cited: [`README.md`](https://github.com/fuzdev/tsv/blob/main/README.md), by [A slow check gets skipped, Shape: Fast tools](https://docs.fuz.dev/coherence/checks#slow-shape)
- cited: [`README.md#tsv`](https://github.com/fuzdev/tsv/blob/main/README.md#tsv), by [The order tsv states](https://docs.fuz.dev/values#orders)
- cited: [`README.md#design`](https://github.com/fuzdev/tsv/blob/main/README.md#design), by [Performance by context: By default](https://docs.fuz.dev/values#contexts)
- cited: [`tests/fixtures_tests.rs`](https://github.com/fuzdev/tsv/blob/main/tests/fixtures_tests.rs), by [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser)
- probed: tsv/tests/fixtures_tests.rs has sidecar::check().await, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Oracles in use: tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered); [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser)
- probed: tsv's check script has npm run pins:audit, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier)
- probed: tsv's check script has npm run test &&, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Oracles in use: tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself); [Oracles in use: tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered); [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser); [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check); [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record); [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler); [Oracles in use: tsv ignore matcher against git check-ignore](https://docs.fuz.dev/coherence/oracles#oracle-tsv-ignore-matcher-against-git-check-ignore); [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts)
- probed: tsv/package.json has "test": "cargo test --workspace &&, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier)
- probed: tsv's check.yml has npm run check, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Oracles in use: tsv ignore matcher against git check-ignore](https://docs.fuz.dev/coherence/oracles#oracle-tsv-ignore-matcher-against-git-check-ignore)
- probed: tsv's check.yml has npm ci --prefix crates/tsv_debug/sidecar, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser)
- probed: tsv/scripts/publish.ts has ['run', 'conformance:all'], by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Oracles in use: tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered); [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser); [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check); [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record); [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler); [Oracles in use: tsv parser against The test suites of Svelte's compiler and acorn-typescript](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-the-test-suites-of-sveltes-compiler-and-acorn-typescript); [Oracles in use: tsv TypeScript parser against The TypeScript compiler's recorded baselines](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typescript-parser-against-the-typescript-compilers-recorded-baselines); [Oracles in use: tsv parser against test262](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-test262); [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- probed: tsv/benches/js/conformance.ts has run_corpus_compare_format, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier)
- probed: tsv's check script lacks conformance:all, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- probed: tsv's workflows lacks conformance:all, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- probed: tsv's check script lacks corpus:compare, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- probed: tsv's workflows lacks corpus:compare, by [Oracles in use: tsv formatter against Prettier](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-prettier); [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- probed: tsv/crates/tsv_debug/src/fixtures/validation/mod.rs has validate_formatter_idempotent, by [Oracles in use: tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself)
- probed: tsv/scripts/publish.ts has ['run', 'audit:corpus'], by [Oracles in use: tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself); [Oracles in use: tsv formatter against Its input, reparsed](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-reparsed)
- probed: tsv's check script lacks audit:corpus, by [Oracles in use: tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself)
- probed: tsv's workflows lacks audit:corpus, by [Oracles in use: tsv formatter against Itself](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself)
- probed: tsv's check script has npm run roundtrip:audit &&, by [Oracles in use: tsv formatter against Its input, reparsed](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-reparsed)
- probed: tsv/benches/js/corpus_audit.ts has 'roundtrip_audit', by [Oracles in use: tsv formatter against Its input, reparsed](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-reparsed)
- probed: tsv/crates/tsv_debug/src/fixtures/validation/errors.rs has RenderEquivalenceMismatch, by [Oracles in use: tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered)
- probed: tsv/benches/js/conformance.ts has 'render:audit (pinned checkouts)', by [Oracles in use: tsv formatter against Its input, rendered](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-its-input-rendered)
- probed: tsv/benches/js/conformance.ts has run_corpus_compare_parse, by [Oracles in use: tsv parser against Svelte's parser, acorn-typescript and Svelte's CSS parser](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-sveltes-parser-acorn-typescript-and-sveltes-css-parser)
- probed: tsv/tests/strip_fixtures_tests.rs exists, by [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check)
- probed: tsv/package.json has npm run strip:corpus:run && npm run imports:corpus:run, by [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check); [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
- probed: tsv/package.json has "strip:fixtures:oracle", by [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check)
- probed: tsv/benches/js/strip_fixtures.ts has stripTypeScriptTypes, by [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check)
- probed: tsv's check script lacks strip:fixtures:oracle, by [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check)
- probed: tsv's workflows lacks strip:fixtures:oracle, by [Oracles in use: tsv type stripping against ts-blank-space, with Node's type stripping as a cross-check](https://docs.fuz.dev/coherence/oracles#oracle-tsv-type-stripping-against-ts-blank-space-with-nodes-type-stripping-as-a-cross-check)
- probed: tsv/tests/imports_fixtures_tests.rs exists, by [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
- probed: tsv/tests/imports_self_check_tests.rs exists, by [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
- probed: tsv/package.json has "imports:fixtures:validate", by [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
- probed: tsv's check script lacks imports:fixtures:validate, by [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
- probed: tsv's workflows lacks imports:fixtures:validate, by [Oracles in use: tsv import scanner against The canonical parsers' trees, and oxc-parser's module record](https://docs.fuz.dev/coherence/oracles#oracle-tsv-import-scanner-against-the-canonical-parsers-trees-and-oxc-parsers-module-record)
- probed: tsv/tests/compile_fixtures_tests.rs has compare_canonical, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv/package.json has npm run compile:fixtures:validate &&, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv's check script lacks compile:fixtures:validate, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv's workflows lacks compile:fixtures:validate, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv/package.json has "compile:corpus:compare", by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv/package.json has "compile:validation", by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv's check script lacks compile:corpus:compare, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv's workflows lacks compile:corpus:compare, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv's check script lacks compile:validation, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv's workflows lacks compile:validation, by [Oracles in use: tsv Svelte compiler against Svelte's compiler](https://docs.fuz.dev/coherence/oracles#oracle-tsv-svelte-compiler-against-sveltes-compiler)
- probed: tsv's check script has npm run fuzz:audit &&, by [Oracles in use: tsv formatter against Itself, on mutated input](https://docs.fuz.dev/coherence/oracles#oracle-tsv-formatter-against-itself-on-mutated-input)
- probed: tsv's check script has npm run check:loc, by [Oracles in use: tsv location wire against The reconstruction its npm package ships](https://docs.fuz.dev/coherence/oracles#oracle-tsv-location-wire-against-the-reconstruction-its-npm-package-ships)
- probed: tsv/crates/tsv_ignore/tests/git_oracle.rs has check-ignore, by [Oracles in use: tsv ignore matcher against git check-ignore](https://docs.fuz.dev/coherence/oracles#oracle-tsv-ignore-matcher-against-git-check-ignore)
- probed: tsv/scripts/engine_parity.ts exists, by [Oracles in use: tsv WebAssembly build against tsv native build](https://docs.fuz.dev/coherence/oracles#oracle-tsv-webassembly-build-against-tsv-native-build)
- probed: tsv's check.yml has npm run engines:audit, by [Oracles in use: tsv WebAssembly build against tsv native build](https://docs.fuz.dev/coherence/oracles#oracle-tsv-webassembly-build-against-tsv-native-build)
- probed: tsv's check script lacks engines:audit, by [Oracles in use: tsv WebAssembly build against tsv native build](https://docs.fuz.dev/coherence/oracles#oracle-tsv-webassembly-build-against-tsv-native-build)
- probed: tsv/benches/js/conformance.ts has SVELTE_FIXTURES_GATE, by [Oracles in use: tsv parser against The test suites of Svelte's compiler and acorn-typescript](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-the-test-suites-of-sveltes-compiler-and-acorn-typescript)
- probed: tsv/benches/js/conformance.ts has TS_FIXTURES_GATE, by [Oracles in use: tsv parser against The test suites of Svelte's compiler and acorn-typescript](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-the-test-suites-of-sveltes-compiler-and-acorn-typescript)
- probed: tsv/benches/js/conformance.ts has run_ts_repo_compare, by [Oracles in use: tsv TypeScript parser against The TypeScript compiler's recorded baselines](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typescript-parser-against-the-typescript-compilers-recorded-baselines)
- probed: tsv/package.json has "conformance:all": "npm run conformance:test262, by [Oracles in use: tsv parser against test262](https://docs.fuz.dev/coherence/oracles#oracle-tsv-parser-against-test262)
- probed: tsv/package.json has "conformance:tsc-check", by [Oracles in use: tsv typechecker against The recorded error baselines of TypeScript's Go port](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typechecker-against-the-recorded-error-baselines-of-typescripts-go-port)
- probed: tsv's check script lacks conformance:tsc-, by [Oracles in use: tsv typechecker against The recorded error baselines of TypeScript's Go port](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typechecker-against-the-recorded-error-baselines-of-typescripts-go-port)
- probed: tsv's workflows lacks conformance:tsc-, by [Oracles in use: tsv typechecker against The recorded error baselines of TypeScript's Go port](https://docs.fuz.dev/coherence/oracles#oracle-tsv-typechecker-against-the-recorded-error-baselines-of-typescripts-go-port)
- probed: tsv's workflows has npm run check, by [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts); [Gates: Links and anchors in Markdown](https://docs.fuz.dev/coherence/gates#gate-links-and-anchors-in-markdown)
- probed: tsv/tests/fixtures_tests.rs has FIXTURES_MIN, by [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts)
- probed: tsv's check script has npm run conformance:audit, by [Gates: Links and anchors in Markdown](https://docs.fuz.dev/coherence/gates#gate-links-and-anchors-in-markdown)
- probed: tsv's workflows has npm run validate:artifacts, by [Gates: Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci)
- probed: tsv's workflows has npm run validate:napi, by [Gates: Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci)
- probed: tsv/scripts/publish.ts has the Step 3b conformance gates, AND the, by [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- probed: tsv/package.json has "conformance:all", by [Gates: Conformance against committed ledgers](https://docs.fuz.dev/coherence/gates#gate-conformance-against-committed-ledgers)
- probed: tsv/package.json has "perf:ab", by [Gates: Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base)
- probed: tsv's check script lacks perf:ab, by [Gates: Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base)
- probed: tsv's workflows lacks perf:ab, by [Gates: Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base)
- probed: tsv/docs/performance.md has those pin the few widths a change must not move, by [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)

### tsv.fuz.dev

- cited: [`CLAUDE.md#benchmarks`](https://github.com/fuzdev/tsv.fuz.dev/blob/main/CLAUDE.md#benchmarks), by [A wrong claim gets acted on, Tool: Figures computed from reports](https://docs.fuz.dev/coherence/claims#claim-tool)
