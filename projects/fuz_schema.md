# fuz_schema

> utilities · ready · TypeScript, Rust · https://schema.fuz.dev/

[fuz_schema](https://github.com/fuzdev/fuz_schema) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_schema

Listed below: 8 consumers, 11 more for development, 8 dependencies for development, 8 holds, 2 comparisons, 8 gate entries, 1 kept action, 13 values records.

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

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint
- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

In its docs directory:

- `docs/benchmarks.md`: Benchmarks
- `docs/declined.md`: Measured and declined
- `docs/design.md`: Design
- `docs/formats.md`: Formats
- `docs/grading.md`: Grading a change
- `docs/rust.md`: The Rust side
- `docs/testing.md`: Testing

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [fuz_app](https://docs.fuz.dev/projects/fuz_app): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_schema
- [gro](https://docs.fuz.dev/projects/gro): peer, in package.json, through @fuzdev/fuz_schema
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): peer, in package.json, through @fuzdev/fuz_schema
- [zzz](https://docs.fuz.dev/projects/zzz): peer, in package.json, through @fuzdev/fuz_schema
- only for development or a build: blake3, cord, corpora, fuz-stack, fuz_code, fuz_forge, fuz_template, fuz_ui, mdz, tsv, zap

Through another project:

- fuz_code, through fuz_util
- fuz_ui, through fuz_css
- mdz, through fuz_util

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- only for development or a build: blake3, fuz_code, fuz_css, fuz_ui, fuz_util, gro, mdz, svelte-docinfo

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

- [Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci) (CI): A WebAssembly bundle, native addon or native CLI of tsv outside its committed size band, and a WebAssembly build of fuz_schema over its committed ceiling. Where: tsv and fuz_schema.
- [Mutation run](https://docs.fuz.dev/coherence/gates#gate-mutation-run) (on demand): A test that passes whether or not the code is right. Where: fuz_schema.
- fuz_schema, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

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
- Passes the question of performance: fuz_schema's [comparison](https://github.com/fuzdev/fuz_schema/blob/main/README.md#fuz_schema), where its interpreted mode holds the least memory of the libraries measured
- Where the stack falls short of performance: fuz_schema's grade [checks](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules) the heap each further schema retains, and only lists what allocates more or retains more in total
- A context: A library in a bundle. fuz_schema ranks speed and size together, and a written rule prices the bytes every user pays: roughly a 10% speedup per 50 gzipped bytes of core. [fuz_schema's grading rules](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules)
- A context: Input a remote party wrote. fuz_schema ranks a fix for the time or memory an input can force with correctness, ahead of speed and size. [fuz_schema's priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities)
- Cited for how a claim is made: The [fuz_schema README](https://github.com/fuzdev/fuz_schema/blob/main/README.md), which lists where other libraries are faster
- Cited for how a claim is made: fuz_schema's [record of trades](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md) that were built, measured and declined
- Cited for what efficiency means: fuz_schema's [priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities), where a feature not everyone needs is a separate export that bundles to nothing unused

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - cited: 1
  - probed, has `cargo test --workspace`: 2
  - probed, has `gro check`: 3
- `crates/fuz_schema/tests/fixtures.rs`
  - probed, exists: 2
- `docs/declined.md`
  - cited: 4, 5
  - cited at `#the-unknown-key-check-by-counting-the-keys`: 6
  - cited at `#a-prefix-that-copies-the-path`: 7
  - cited at `#to_lower_case-returning-an-input-already-lowercase`: 8
  - cited at `#a-map-from-each-key-to-its-position`: 9
- `docs/design.md`
  - cited at `#behavior-that-differs-from-valibot-and-zod`: 3
- `docs/grading.md`
  - cited: 4
  - cited at `#rules`: 10, 11, 12
  - probed, has `lists what allocates more, retains`: 11
- `docs/rust.md`
  - cited at `#fixtures`: 2
  - cited at `#declared-divergences`: 2
- `docs/testing.md`
  - cited at `#mutants`: 13, 14, 15
  - cited at `#the-differential`: 3
- `package.json`
  - probed, the `check` script has `gro check`: 3
  - probed, has `"mutate"`: 14
- `README.md`
  - cited: 16, 5
  - cited at `#measurements`: 17
  - cited at `#priorities`: 18, 19, 20, 21
  - cited at `#fuz_schema`: 22
- `src/test/json.fixtures.test.ts`
  - probed, exists: 2
- `src/test/mutants.ts`
  - probed, exists: 14
- `src/test/schema.differential.test.ts`
  - probed, exists: 3
- any CI workflow
  - probed, has `wasm_size_ceiling.txt`: 23
  - probed, lacks `mutate`: 14

Records:

1. [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool)
2. [Oracles in use: fuz_schema, Rust side against The TypeScript library](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-rust-side-against-the-typescript-library)
3. [Oracles in use: fuz_schema against Zod and Valibot](https://docs.fuz.dev/coherence/oracles#oracle-fuz_schema-against-zod-and-valibot)
4. [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
5. [The values, on how a claim is made](https://docs.fuz.dev/values)
6. [A decision of fuz_schema: correctness over speed](https://docs.fuz.dev/values#decisions)
7. [A decision of fuz_schema: worst case over size](https://docs.fuz.dev/values#decisions)
8. [A decision of fuz_schema: speed over memory](https://docs.fuz.dev/values#decisions)
9. [A decision of fuz_schema: memory over speed](https://docs.fuz.dev/values#decisions)
10. [A predicted speedup that is not one, Written: Measure before claiming](https://docs.fuz.dev/coherence/claims#speedup-written)
11. [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
12. [Performance by context: A library in a bundle](https://docs.fuz.dev/values#contexts)
13. [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool)
14. [Gates: Mutation run](https://docs.fuz.dev/coherence/gates#gate-mutation-run)
15. [Glossary: mutant](https://docs.fuz.dev/glossary#mutant)
16. [Two copies drift apart, Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape)
17. [A wrong claim gets acted on, Tool: Figures computed from reports](https://docs.fuz.dev/coherence/claims#claim-tool)
18. [The values, on efficiency](https://docs.fuz.dev/values#performance)
19. [Correctness, a decision that passes it](https://docs.fuz.dev/values#correctness)
20. [The order fuz_schema states](https://docs.fuz.dev/values#orders)
21. [Performance by context: Input a remote party wrote](https://docs.fuz.dev/values#contexts)
22. [Performance, a decision that passes it](https://docs.fuz.dev/values#performance)
23. [Gates: Size limits in CI](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-ci)
