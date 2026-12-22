# fuz_schema

> utilities · ready · TypeScript, Rust · https://schema.fuz.dev/

[fuz_schema](https://github.com/fuzdev/fuz_schema) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_schema

Listed below: 8 consumers, 11 more for development, 8 dependencies for development, 8 holds, 2 comparisons, 8 gate entries, 1 kept action, 12 values records.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, format check (run before committing)
- Used by: fuz_app, fuz_blog, fuz_css, fuz_repos, fuz_util, gro, svelte-docinfo, zzz; and 11 more for development or a build
- Kept with a person: [Add or upgrade a dependency](https://docs.fuz.dev/coherence/actions#action-add-or-upgrade-a-dependency)

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, format check (run before committing) (line 19, marked as the command to run before committing)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint; with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [fuz_app](https://docs.fuz.dev/projects/fuz_app): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_schema
- [gro](https://docs.fuz.dev/projects/gro): peer, in package.json, through @fuzdev/fuz_schema
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): peer, in package.json, through @fuzdev/fuz_schema
- [zzz](https://docs.fuz.dev/projects/zzz): peer, in package.json, through @fuzdev/fuz_schema
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/fuz_schema
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/fuz_schema
- [corpora](https://docs.fuz.dev/projects/corpora): dev, in package.json, through @fuzdev/fuz_schema
- [fuz-stack](https://docs.fuz.dev/projects/fuz-stack) (docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_template](https://docs.fuz.dev/projects/fuz_template): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_schema
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/fuz_schema
- [tsv](https://docs.fuz.dev/projects/tsv): dev, in package.json, through @fuzdev/fuz_schema
- [tsv](https://docs.fuz.dev/projects/tsv) (tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_schema
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/fuz_schema

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_css
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

## What it declares from outside the stack

- runtime, in Cargo.toml: serde, serde_json, wasm-bindgen

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape) (in places), for the failure "Two copies drift apart"
- [Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool) (in places), for the failure "Green but wrong"
- [Tool: Figures computed from reports](https://docs.fuz.dev/coherence/claims#claim-tool) (in places), for the failure "A wrong claim gets acted on"
- [Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session) (in places), for the failure "A predicted speedup that is not one"
- [Written: Measure before claiming](https://docs.fuz.dev/coherence/claims#speedup-written) (throughout), for the failure "A predicted speedup that is not one"
- [Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool) (in places), for the failure "A predicted speedup that is not one"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [fuz_schema, Rust side against The TypeScript library](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-rust-side-against-the-typescript-library) (twin): The TypeScript side generates fixtures and the Rust tests assert both evaluators against them, with differences declared. Runs: every change. [fixtures](https://github.com/fuzdev/fuz_schema/blob/main/docs/rust.md#fixtures)
- [fuz_schema against Zod and Valibot](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-against-zod-and-valibot) (reference): Where the two agree, it gives the same result or declares the difference. Runs: every change. [differential](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#the-differential)

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. fuz_schema is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. fuz_schema is among the repos whose check script runs gro's check.
- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. fuz_schema is among the repos with a Cargo workspace at the root.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. fuz_schema is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. fuz_schema is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. fuz_schema is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci) (CI): A WebAssembly bundle, native addon or native CLI of tsv outside its committed size band, and a WebAssembly build of fuz_schema over its committed ceiling. Where: tsv and fuz_schema.
- [Mutation run](https://docs.fuz.dev/coherence/gates#gate-mutation-run) (on demand): A test that passes whether or not the code is right. Where: fuz_schema.

## Actions kept with a person

- [Add or upgrade a dependency](https://docs.fuz.dev/coherence/actions#action-add-or-upgrade-a-dependency) (written rule): Only a written rule, with an allowlist to choose from. fuz_schema has a test that fails on any runtime dependency of its own.

## Values

The order fuz_schema states its priorities in, highest first ([fuz_schema's priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities)):

1. correctness
2. speed, size
3. memory
4. simplicity of the internals
5. flexibility

- A decision: correctness over speed. A strict object checks each input key against its entries, where counting the keys was faster and could let an unknown key through. Cost: The check's share of a strict object's parse time. [declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#the-unknown-key-check-by-counting-the-keys)
- A decision: worst case over size. An issue path built by a push, where copying the path at each level made a deep input with many issues take time in the cube of its size. Cost: The gzipped bytes the copy saved. [declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#a-prefix-that-copies-the-path)
- A decision: speed over memory. A lowercase conversion that always copies, where a test that skips the copy allocated less and ran slower. Cost: A copy allocated for a string already lowercase. [declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#to_lower_case-returning-an-input-already-lowercase)
- A decision: memory over speed. No map from key to position held by each object schema, where one made some lookups faster. Cost: The faster lookup on input out of the schema's order. [declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#a-map-from-each-key-to-its-position)
- Passes the question of correctness: fuz_schema's [priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities), where a fix for over-acceptance goes ahead of speed and size
- Where the stack falls short of performance: fuz_schema's grade [checks](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules) the heap each further schema retains, and only lists what allocates more or retains more in total
- A context: A library in a bundle. fuz_schema ranks speed and size together, and a written rule prices the bytes every user pays: roughly a 10% speedup per 50 gzipped bytes of core. [fuz_schema's grading rules](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules)
- A context: Input a remote party wrote. fuz_schema ranks a fix for the time or memory an input can force with correctness, ahead of speed and size. [fuz_schema's priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities)
- Cited for how a claim is made: The [fuz_schema README](https://github.com/fuzdev/fuz_schema/blob/main/README.md), which lists where other libraries are faster
- Cited for how a claim is made: fuz_schema's [record of trades](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md) that were built, measured and declined
- Cited for what efficiency means: fuz_schema's [priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities), where a feature not everyone needs is a separate export that bundles to nothing unused

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/fuz_schema/blob/main/.github/workflows/check.yml), by [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool)
- cited: [`docs/declined.md`](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md), by [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session); [The values, on how a claim is made](https://docs.fuz.dev/values)
- cited: [`docs/declined.md#the-unknown-key-check-by-counting-the-keys`](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#the-unknown-key-check-by-counting-the-keys), by [A decision of fuz_schema: correctness over speed](https://docs.fuz.dev/values#decisions)
- cited: [`docs/declined.md#a-prefix-that-copies-the-path`](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#a-prefix-that-copies-the-path), by [A decision of fuz_schema: worst case over size](https://docs.fuz.dev/values#decisions)
- cited: [`docs/declined.md#to_lower_case-returning-an-input-already-lowercase`](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#to_lower_case-returning-an-input-already-lowercase), by [A decision of fuz_schema: speed over memory](https://docs.fuz.dev/values#decisions)
- cited: [`docs/declined.md#a-map-from-each-key-to-its-position`](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#a-map-from-each-key-to-its-position), by [A decision of fuz_schema: memory over speed](https://docs.fuz.dev/values#decisions)
- cited: [`docs/design.md#behavior-that-differs-from-valibot-and-zod`](https://github.com/fuzdev/fuz_schema/blob/main/docs/design.md#behavior-that-differs-from-valibot-and-zod), by [Oracles in use: fuz_schema against Zod and Valibot](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-against-zod-and-valibot)
- cited: [`docs/grading.md`](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md), by [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
- cited: [`docs/grading.md#rules`](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules), by [A predicted speedup that is not one, Written: Measure before claiming](https://docs.fuz.dev/coherence/claims#speedup-written); [Performance, where the stack falls short](https://docs.fuz.dev/values#performance); [Performance by context: A library in a bundle](https://docs.fuz.dev/values#contexts)
- cited: [`docs/rust.md#fixtures`](https://github.com/fuzdev/fuz_schema/blob/main/docs/rust.md#fixtures), by [Oracles in use: fuz_schema, Rust side against The TypeScript library](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-rust-side-against-the-typescript-library)
- cited: [`docs/rust.md#declared-divergences`](https://github.com/fuzdev/fuz_schema/blob/main/docs/rust.md#declared-divergences), by [Oracles in use: fuz_schema, Rust side against The TypeScript library](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-rust-side-against-the-typescript-library)
- cited: [`docs/testing.md#mutants`](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#mutants), by [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool); [Gates: Mutation run](https://docs.fuz.dev/coherence/gates#gate-mutation-run); [Glossary: mutant](https://docs.fuz.dev/glossary#mutant)
- cited: [`docs/testing.md#the-differential`](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#the-differential), by [Oracles in use: fuz_schema against Zod and Valibot](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-against-zod-and-valibot)
- cited: [`README.md`](https://github.com/fuzdev/fuz_schema/blob/main/README.md), by [Two copies drift apart, Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape); [The values, on how a claim is made](https://docs.fuz.dev/values)
- cited: [`README.md#measurements`](https://github.com/fuzdev/fuz_schema/blob/main/README.md#measurements), by [A wrong claim gets acted on, Tool: Figures computed from reports](https://docs.fuz.dev/coherence/claims#claim-tool)
- cited: [`README.md#priorities`](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities), by [The values, on efficiency](https://docs.fuz.dev/values#contexts); [Correctness, a decision that passes it](https://docs.fuz.dev/values#correctness); [The order fuz_schema states](https://docs.fuz.dev/values#orders); [Performance by context: Input a remote party wrote](https://docs.fuz.dev/values#contexts)
- probed: fuz_schema/crates/fuz_schema/tests/fixtures.rs exists, by [Oracles in use: fuz_schema, Rust side against The TypeScript library](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-rust-side-against-the-typescript-library)
- probed: fuz_schema/src/test/json.fixtures.test.ts exists, by [Oracles in use: fuz_schema, Rust side against The TypeScript library](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-rust-side-against-the-typescript-library)
- probed: fuz_schema's check.yml has cargo test --workspace, by [Oracles in use: fuz_schema, Rust side against The TypeScript library](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-rust-side-against-the-typescript-library)
- probed: fuz_schema's check script has gro check, by [Oracles in use: fuz_schema against Zod and Valibot](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-against-zod-and-valibot)
- probed: fuz_schema/src/test/schema.differential.test.ts exists, by [Oracles in use: fuz_schema against Zod and Valibot](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-against-zod-and-valibot)
- probed: fuz_schema's check.yml has gro check, by [Oracles in use: fuz_schema against Zod and Valibot](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-against-zod-and-valibot)
- probed: fuz_schema's workflows has wasm_size_ceiling.txt, by [Gates: Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci)
- probed: fuz_schema/package.json has "mutate", by [Gates: Mutation run](https://docs.fuz.dev/coherence/gates#gate-mutation-run)
- probed: fuz_schema/src/test/mutants.ts exists, by [Gates: Mutation run](https://docs.fuz.dev/coherence/gates#gate-mutation-run)
- probed: fuz_schema's workflows lacks mutate, by [Gates: Mutation run](https://docs.fuz.dev/coherence/gates#gate-mutation-run)
- probed: fuz_schema/docs/grading.md has lists what allocates more, retains, by [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
