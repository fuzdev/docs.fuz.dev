# pglet

> tooling · early · Rust

[pglet](https://github.com/fuzdev/pglet) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/pglet

Listed below: 1 consumer, 2 more for development, 2 dependencies for development, 6 holds, 1 comparison, 7 gate entries, 1 kept action, 4 values records.

In brief:

- Check: `npm run check`, which its `CLAUDE.md` comments: clippy -D warnings + stripped + wasm-features + fmt + docs + check:ts + lint:edges + check:benches + release audit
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
npm run lint:edges &&
npm run check:benches &&
npm run check:release
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: clippy -D warnings + stripped + wasm-features + fmt + docs + check:ts + lint:edges + check:benches + release audit (line 8)

It is among the repos:

- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to pglet
- `EDGES.md`: Known divergences from PostgreSQL 18.6
- `PLAN.md`: pglet plan
- `TRADEOFFS.md`: Tradeoffs

In its docs directory:

- `docs/arrays.md`: Arrays — `text[]` / `uuid[]` + `@>`, `ANY`, `unnest`
- `docs/coercion.md`: Coercion and operand legality — correct-or-loud
- `docs/compatibility.md`: SQL compatibility
- `docs/ddl.md`: DDL gates, dependencies, and error precedence
- `docs/declared_types.md`: Declared column types — the two walkers
- `docs/deparse.md`: Deparsing a stored expression
- `docs/encoding.md`: Text entering the engine, in the server encoding
- `docs/enums.md`: ENUM types — `CREATE TYPE … AS ENUM`
- `docs/errors.md`: Errors on the wire — the structured `ErrorResponse` fields
- `docs/indexes.md`: Indexes and the acceleration profile
- `docs/insert.md`: INSERT cluster — named-column binding + DEFAULTs + SERIAL
- `docs/names.md`: Object names — rendering, columns, constraints, indexes, sequences, row types
- `docs/numeric.md`: NUMERIC / DECIMAL — an in-house exact decimal
- `docs/param_binding.md`: Prepared-statement parameter binding
- `docs/parser.md`: SQL parser — pglet's own native, Postgres-only front-end
- `docs/scope.md`: Column-reference scope and binding
- `docs/sequences.md`: Sequences — the catalog record, ownership, and the dump
- `docs/storage.md`: Storage engine
- `docs/temporal.md`: Temporal types — DATE, TIME, INTERVAL, timestamps

For one directory:

- `crates/pglet_storage/src/btree/CLAUDE.md`: B+tree Storage

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [fuz_app](https://docs.fuz.dev/projects/fuz_app): optional peer, in package.json, through @fuzdev/pglet-wasm
- only for development or a build: fuz, fuz_forge

Through another project:

- zzz, through fuz_app, by an optional dependency

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- only for development or a build: fuz_util, gro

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

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts) (every change): Conformance coverage that quietly shrinks or shifts. Where: pglet, and tsv's fixture validation.
- [Size limits in the gate set](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-the-gate-set) (every change): A WebAssembly build, raw or gzipped, that has grown past the margin over its recorded baseline or past its hard cap. Where: pglet.
- pglet, by the classes of repos above: [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change)

Where CI runs less than the local gate, or does not run:

- pglet's CI runs the tasks of [its gate set](https://github.com/fuzdev/pglet/blob/main/CLAUDE.md#the-gate-runner) less two, the WebAssembly integration suite and the concurrency suite

## Actions kept with a person

- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.

## Values

The order pglet states its priorities in, highest first ([pglet's tradeoffs](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#tradeoffs)):

1. size, startup
2. feature completeness

- A decision: correctness over speed. Float text written as PostgreSQL writes it, not as Rust's shortest spelling. Cost: A measured slowdown against Rust's own formatting. [tradeoffs](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#float-text-186s-digits-at-a-measured-cost)
- Passes the question of correctness: pglet's [crash-safety tests](https://github.com/fuzdev/pglet/blob/main/README.md#status-early-and-not-safe-for-real-data), which kill a real process and replay the writes a power loss could leave behind
- A context: A database for tests. pglet's bar is to beat PGlite on startup and size and stay within an acceptable factor of SQLite on throughput. [pglet's plan](https://github.com/fuzdev/pglet/blob/main/PLAN.md#1-size-and-startup--benchmarking--size-lock-in)

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - cited: 1, 2
  - probed, has `test:fixtures`: 3
- `CLAUDE.md`
  - cited at `#the-gate-runner`: 4, 5
- `crates/xtask/src/gates.rs`
  - probed, has `Gate::new("test:fixtures"`: 3
  - probed, has `size:check`: 4
- `crates/xtask/src/release.rs`
  - probed, has `FORBIDDEN_CRATES: &[&str] = &["pglet_testing"]`: 6
- `package.json`
  - probed, has `pglet_tests --bin test_fixtures`: 3
  - probed, the `check` script has `npm run check:ts`: 7, 8
  - probed, has `"check:ts": "gro check`: 7, 8
  - probed, the `check` script has `npm run check:release`: 6
- `PLAN.md`
  - cited at `#1-size-and-startup--benchmarking--size-lock-in`: 9
- `README.md`
  - cited at `#size-and-startup`: 10, 11
  - cited at `#status-early-and-not-safe-for-real-data`: 12
- `tests/gates_baseline.txt`
  - probed, has `fixtures.passed`: 13
- `tests/README.md`
  - cited at `#fixtures-fixtures`: 3
- `TRADEOFFS.md`
  - cited: 14
  - cited at `#simplified-behaviors-differ-from-postgres`: 3
  - cited at `#tradeoffs`: 15
  - cited at `#float-text-186s-digits-at-a-measured-cost`: 16
- any CI workflow
  - probed, has `npm run check`: 6
  - probed, has `cargo xtask gates --check`: 13
  - probed, has `npm run size:check`: 4

Records:

1. [A gate stops gating, Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool)
2. [A gate stops gating, Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape)
3. [Oracles in use: pglet against Postgres](https://docs.fuz.dev/coherence/oracles#oracle-pglet-against-postgres)
4. [Gates: Size limits in the gate set](https://docs.fuz.dev/coherence/gates#gate-size-limits-in-the-gate-set)
5. [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
6. [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
7. [Gates: Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install)
8. [Gates: Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map)
9. [Performance by context: A database for tests](https://docs.fuz.dev/values#contexts)
10. [A slow check gets skipped, Shape: Fast tools](https://docs.fuz.dev/coherence/checks#slow-shape)
11. [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool)
12. [Correctness, a decision that passes it](https://docs.fuz.dev/values#correctness)
13. [Gates: Pinned pass counts](https://docs.fuz.dev/coherence/gates#gate-pinned-pass-counts)
14. [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
15. [The order pglet states](https://docs.fuz.dev/values#orders)
16. [A decision of pglet: correctness over speed](https://docs.fuz.dev/values#decisions)
