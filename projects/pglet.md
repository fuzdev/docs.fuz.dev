# pglet

> native and data · early · Rust

[pglet](https://github.com/fuzdev/pglet) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/pglet

Listed below: 1 consumer, 2 more for development, 2 dependencies for development, 6 holds, 1 comparison, 7 gate entries, 1 kept action, 3 values records.

In brief:

- Check: `npm run check`, which its `CLAUDE.md` comments: clippy -D warnings + stripped + wasm-features + fmt + docs + check:ts + check:benches + release audit
- Used by: fuz_app; and 2 more for development or a build
- Kept with a person: [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package)
- CI gap: pglet's CI runs the tasks of [its gate set](https://github.com/fuzdev/pglet/blob/main/CLAUDE.md#the-gate-runner) less two, the WebAssembly integration suite and the concurrency suite

## Its check script and CI

The `check` script of its `package.json`:

```
cargo clippy --workspace --all-targets -- -D warnings &&
npm run check:stripped &&
npm run check:wasm-features &&
cargo fmt --check &&
npm run check:docs &&
npm run check:ts &&
npm run check:benches &&
npm run check:release
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: clippy -D warnings + stripped + wasm-features + fmt + docs + check:ts + check:benches + release audit (line 600)

It is among the repos with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [fuz_app](https://docs.fuz.dev/projects/fuz_app): optional peer, in package.json, through @fuzdev/pglet-wasm
- [fuz](https://docs.fuz.dev/projects/fuz): dev, in Cargo.toml (path), through pglet, pglet_server
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/pglet-wasm

## What it uses

- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro

## What it declares from outside the stack

- runtime, in Cargo.toml: bytes, console_error_panic_hook, crc32fast, futures-util, getrandom, js-sys, lru, parking_lot, phf, postcard, rusqlite, serde, serde_json, tempfile, thiserror, time, tokio, tokio-postgres, uuid, wasm-bindgen, wasm-bindgen-futures, web-sys

## Holds that name it

- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"
- [Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape) (in places), for the failure "A gate stops gating"
- [Shape: Fast tools](https://docs.fuz.dev/coherence/checks#slow-shape) (in places), for the failure "A slow check gets skipped"
- [Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session) (in places), for the failure "A predicted speedup that is not one"
- [Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool) (in places), for the failure "A predicted speedup that is not one"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [pglet against Postgres](https://docs.fuz.dev/coherence/oracles#oracle-pglet-against-postgres) (reference): SQL fixtures run through both, compared in the binary format against recorded Postgres results and in the text format live. Runs: every change. [fixtures](https://github.com/fuzdev/pglet/blob/main/tests/README.md#fixtures-fixtures)

## Gates

- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. pglet is among the repos with a Cargo workspace at the root.
- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts) (every change): Conformance coverage that quietly shrinks or shifts. Where: pglet, and tsv's fixture validation.
- [Size limits in the gate set](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-the-gate-set) (every change): A WebAssembly build, raw or gzipped, that has grown past the margin over its recorded baseline or past its hard cap. Where: pglet.

Where CI runs less than the local gate, or does not run:

- pglet's CI runs the tasks of [its gate set](https://github.com/fuzdev/pglet/blob/main/CLAUDE.md#the-gate-runner) less two, the WebAssembly integration suite and the concurrency suite

## Actions kept with a person

- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.

## Values

The order pglet states its priorities in, highest first ([pglet's tradeoffs](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#tradeoffs)):

1. size, startup
2. feature completeness

- A decision: correctness over speed. Float text written as PostgreSQL writes it, not as Rust's shortest spelling. Cost: A measured slowdown against Rust's own formatting. [tradeoffs](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#float-text-186s-digits-at-a-measured-cost)
- A context: A database for tests. pglet's bar is to beat PGlite on startup and size and stay within an acceptable factor of SQLite on throughput. [pglet's plan](https://github.com/fuzdev/pglet/blob/main/PLAN.md#1-size-and-startup--benchmarking--size-lock-in)

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/pglet/blob/main/.github/workflows/check.yml), by [A gate stops gating, Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool); [A gate stops gating, Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape)
- cited: [`CLAUDE.md#the-gate-runner`](https://github.com/fuzdev/pglet/blob/main/CLAUDE.md#the-gate-runner), by [Gates: Size limits in the gate set](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-the-gate-set); [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
- cited: [`PLAN.md#1-size-and-startup--benchmarking--size-lock-in`](https://github.com/fuzdev/pglet/blob/main/PLAN.md#1-size-and-startup--benchmarking--size-lock-in), by [Performance by context: A database for tests](https://docs.fuz.dev/values#contexts)
- cited: [`README.md#size-and-startup`](https://github.com/fuzdev/pglet/blob/main/README.md#size-and-startup), by [A slow check gets skipped, Shape: Fast tools](https://docs.fuz.dev/coherence/checks#slow-shape); [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool)
- cited: [`tests/README.md#fixtures-fixtures`](https://github.com/fuzdev/pglet/blob/main/tests/README.md#fixtures-fixtures), by [Oracles in use: pglet against Postgres](https://docs.fuz.dev/coherence/oracles#oracle-pglet-against-postgres)
- cited: [`TRADEOFFS.md`](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md), by [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
- cited: [`TRADEOFFS.md#simplified-behaviors-differ-from-postgres`](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#simplified-behaviors-differ-from-postgres), by [Oracles in use: pglet against Postgres](https://docs.fuz.dev/coherence/oracles#oracle-pglet-against-postgres)
- cited: [`TRADEOFFS.md#tradeoffs`](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#tradeoffs), by [The order pglet states](https://docs.fuz.dev/values#orders)
- cited: [`TRADEOFFS.md#float-text-186s-digits-at-a-measured-cost`](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#float-text-186s-digits-at-a-measured-cost), by [A decision of pglet: correctness over speed](https://docs.fuz.dev/values#decisions)
- probed: pglet/crates/xtask/src/gates.rs has Gate::new("test:fixtures", by [Oracles in use: pglet against Postgres](https://docs.fuz.dev/coherence/oracles#oracle-pglet-against-postgres)
- probed: pglet/package.json has pglet_tests --bin test_fixtures, by [Oracles in use: pglet against Postgres](https://docs.fuz.dev/coherence/oracles#oracle-pglet-against-postgres)
- probed: pglet's check.yml has test:fixtures, by [Oracles in use: pglet against Postgres](https://docs.fuz.dev/coherence/oracles#oracle-pglet-against-postgres)
- probed: pglet's check script has npm run check:ts, by [Gates: Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install); [Gates: Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map)
- probed: pglet/package.json has "check:ts": "gro check, by [Gates: Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install); [Gates: Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map)
- probed: pglet's check script has npm run check:release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: pglet's workflows has npm run check, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: pglet/crates/xtask/src/release.rs has FORBIDDEN_CRATES: &[&str] = &["pglet_testing"], by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: pglet's workflows has cargo xtask gates --check, by [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts)
- probed: pglet/tests/gates_baseline.txt has fixtures.passed, by [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts)
- probed: pglet/crates/xtask/src/gates.rs has size:check, by [Gates: Size limits in the gate set](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-the-gate-set)
- probed: pglet's workflows has npm run size:check, by [Gates: Size limits in the gate set](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-the-gate-set)
