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

It is among the repos with a Cargo workspace at the root.

It has no CI workflow.

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [zzz](https://docs.fuz.dev/projects/zzz): runtime, in package.json, through @fuzdev/blake3-wasm
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): peer, in package.json, through @fuzdev/blake3-wasm
- [gro](https://docs.fuz.dev/projects/gro): peer, in package.json, through @fuzdev/blake3-wasm
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): optional peer, in package.json, through @fuzdev/blake3-wasm
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/blake3-wasm
- [corpora](https://docs.fuz.dev/projects/corpora): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz-stack](https://docs.fuz.dev/projects/fuz-stack) (docs.fuz.dev): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_template](https://docs.fuz.dev/projects/fuz_template): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/blake3-wasm
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/blake3-wasm
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through @fuzdev/blake3-wasm
- [tsv](https://docs.fuz.dev/projects/tsv): dev, in package.json, through @fuzdev/blake3-wasm
- [tsv](https://docs.fuz.dev/projects/tsv) (tsv.fuz.dev): dev, in package.json, through @fuzdev/blake3-wasm
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/blake3-wasm

## What it uses

- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [tsv](https://docs.fuz.dev/projects/tsv): dev, in package.json, through @fuzdev/tsv

## What it declares from outside the stack

- runtime, in Cargo.toml: blake3, serde, serde_json, wasm-bindgen, wasmtime, wasmtime-wasi, wit-bindgen

## Holds that name it

- [Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool) (in places), for the failure "A predicted speedup that is not one"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors) (reference): Each build must reproduce test vectors generated from the native crate. Runs: release, the two published builds, in the publish steps; on demand, by hand, the only run of the WASI component. [test vectors](https://github.com/fuzdev/blake3/blob/main/CLAUDE.md#test-vectors)

## Gates

- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. blake3 is among the repos with a Cargo workspace at the root.

Where CI runs less than the local gate, or does not run:

- [blake3](https://github.com/fuzdev/blake3) has no CI, so its size limits and test vectors run only by hand and before a release

## Actions kept with a person

- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.

## Values

- A decision: size over speed. A second build without SIMD, about 30% smaller, for where bundle size matters. Cost: In that build, the two to three times SIMD gain on large inputs. [install](https://github.com/fuzdev/blake3/blob/main/README.md#install)

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`CLAUDE.md#test-vectors`](https://github.com/fuzdev/blake3/blob/main/CLAUDE.md#test-vectors), by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- cited: [`README.md`](https://github.com/fuzdev/blake3/blob/main/README.md), by [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
- cited: [`README.md#install`](https://github.com/fuzdev/blake3/blob/main/README.md#install), by [A decision of blake3: size over speed](https://docs.fuz.dev/values#decisions)
- probed: blake3/scripts/test_wasm.ts has test_vectors.json, by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- probed: blake3/scripts/lib/release.ts has 'test:wasm', by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- probed: blake3/scripts/lib/release.ts has 'test:wasm:small', by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- probed: blake3/package.json has "test:wasm", by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- probed: blake3/package.json has "test:component", by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- probed: blake3's check script lacks test:wasm, by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- probed: blake3's check script lacks npm run test &&, by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
- probed: blake3's check script lacks test_wasm.ts, by [Oracles in use: blake3 WebAssembly builds against The native blake3 crate's test vectors](https://docs.fuz.dev/coherence/oracles#oracle-blake3-webassembly-builds-against-the-native-blake3-crates-test-vectors)
