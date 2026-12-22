# blake3

> utilities · ready · Rust, WASM

[blake3](https://github.com/fuzdev/blake3) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/blake3

Listed below: 4 consumers, 15 more for development, 4 dependencies for development, 2 holds, 1 comparison, 2 gate entries, 1 kept action, 1 values record.

In brief:

- Check: `npm run check`, which its `CLAUDE.md` comments: typecheck (cargo + tsc) + test:rust + test:tooling + clippy + rustdoc + fmt
- Check: `npm run check`, which its `CLAUDE.md` comments: Full check (typecheck + test:rust + test:tooling + clippy + rustdoc + cargo fmt --all + tsv format --check)
- Used by: zzz, fuz_app, gro, fuz_util; and 15 more for development or a build
- Kept with a person: [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package)
- CI gap: [blake3](https://github.com/fuzdev/blake3) has no CI, so its size limits and test vectors run only by hand and before a release

## Its check script and CI

The `check` script of its `package.json`:

```
npm run typecheck &&
npm run test:rust &&
npm run test:tooling &&
npm run lint &&
npm run lint:docs &&
cargo fmt --all --check &&
tsv format --check .
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: typecheck (cargo + tsc) + test:rust + test:tooling + clippy + rustdoc + fmt (line 14)
- `npm run check`: Full check (typecheck + test:rust + test:tooling + clippy + rustdoc + cargo fmt --all + tsv format --check) (line 186)

It is among the repos:

- with a Cargo workspace at the root

It has no CI workflow.

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

In its docs directory:

- `docs/architecture.md`: Architecture

For one directory:

- `benches/CLAUDE.md`: Benchmarks
- `crates/CLAUDE.md`: Crates
- `scripts/CLAUDE.md`: Scripts
- `wit/CLAUDE.md`: wit/blake3.wit

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [zzz](https://docs.fuz.dev/projects/zzz): runtime, in package.json, through @fuzdev/blake3-wasm
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): peer, in package.json, through @fuzdev/blake3-wasm
- [gro](https://docs.fuz.dev/projects/gro): peer, in package.json, through @fuzdev/blake3-wasm
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): optional peer, in package.json, through @fuzdev/blake3-wasm
- only for development or a build: cord, corpora, fuz-stack, fuz_blog, fuz_code, fuz_css, fuz_forge, fuz_repos, fuz_schema, fuz_template, fuz_ui, mdz, svelte-docinfo, tsv, zap

Through another project:

- fuz_blog, through gro
- fuz_repos, through gro
- fuz_code, through fuz_util, by an optional dependency
- fuz_css, through fuz_util, by an optional dependency
- fuz_ui, through fuz_util, by an optional dependency
- mdz, through fuz_util, by an optional dependency

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- only for development or a build: fuz_schema, fuz_util, gro, tsv

## What it declares from outside the stack

- runtime, in Cargo.toml: blake3, serde, serde_json, wasm-bindgen, wasmtime, wasmtime-wasi, wit-bindgen

## Holds that name it

- [Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool) (in places), for the failure "A predicted speedup that is not one"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors) (reference): Each build must reproduce test vectors generated from the native crate. Runs: release, the two published builds, in the publish steps; on demand, by hand, the only run of the WASI component. [test vectors](https://github.com/fuzdev/blake3/blob/main/CLAUDE.md#test-vectors)

## Gates

- blake3, by the classes of repos above: [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change)

Where CI runs less than the local gate, or does not run:

- [blake3](https://github.com/fuzdev/blake3) has no CI, so its size limits and test vectors run only by hand and before a release

## Actions kept with a person

- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.

## Values

- A decision: size over speed. A second build without SIMD, about 30% smaller, for where bundle size matters. Cost: In that build, the two to three times SIMD gain on large inputs. [install](https://github.com/fuzdev/blake3/blob/main/README.md#install)

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `CLAUDE.md`
  - cited at `#test-vectors`: 1
- `package.json`
  - probed, has `"test:wasm"`: 1
  - probed, has `"test:component"`: 1
  - probed, the `check` script lacks `test:wasm`: 1
  - probed, the `check` script lacks `npm run test &&`: 1
  - probed, the `check` script lacks `test_wasm.ts`: 1
- `README.md`
  - cited: 2
  - cited at `#install`: 3
- `scripts/lib/release.ts`
  - probed, has `'test:wasm'`: 1
  - probed, has `'test:wasm:small'`: 1
- `scripts/test_wasm.ts`
  - probed, has `test_vectors.json`: 1

Records:

1. [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
2. [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
3. [A decision of blake3: size over speed](https://docs.fuz.dev/values#decisions)
