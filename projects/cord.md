# cord

> apps · early · TypeScript, Svelte, Rust · https://cord.fuz.dev/

[cord](https://github.com/fuzdev/cord) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/cord

Listed below: 1 dependency, 10 more for development, 2 holds, 1 comparison, 8 gate entries.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen --check, format check
- Used by: no stack repo declares a dependency on it

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen --check, format check (line 287)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint; with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-backend.yml` runs on schedule (at 37 6 * * *), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What it uses

- [fuz](https://docs.fuz.dev/projects/fuz): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_cell, fuz_crypto, fuz_db, fuz_fact, fuz_fact_serving, fuz_http, fuz_realtime, fuz_sys
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): dev, in package.json, through @fuzdev/fuz_app
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/zap

## What it declares from outside the stack

- runtime, in Cargo.toml: axum, deadpool-postgres, futures, serde, serde_json, thiserror, tokio, tokio-util, tracing, uuid

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"

## Comparisons that name it

- [cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites) (suite): The suites that fuz_app ships run against the cord server over HTTP and WebSocket. Runs: scheduled, nightly. [testing](https://github.com/fuzdev/cord/blob/main/CLAUDE.md#testing)

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. cord is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. cord is among the repos whose check script runs gro's check.
- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. cord is among the repos with a Cargo workspace at the root.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. cord is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. cord is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. cord is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, or a database suite is left off the CI list. Where: zap and fuz for programs, and fuz, fuz_forge and cord for the CI list.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`CLAUDE.md#testing`](https://github.com/fuzdev/cord/blob/main/CLAUDE.md#testing), by [Oracles in use: cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites)
- probed: cord's cross-backend.yml has npm run test:cross, by [Oracles in use: cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites)
- probed: cord's check.yml lacks test:cross, by [Oracles in use: cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites)
- probed: cord/package.json has "test:cross", by [Oracles in use: cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites)
- probed: cord's workflows has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: cord/CLAUDE.md has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: cord's workflows has cargo test, by [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
- probed: cord/crates/xtask/tests/db_suite_lists.rs exists, by [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
