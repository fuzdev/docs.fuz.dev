# cord

> apps · early · TypeScript, Svelte, Rust · https://cord.fuz.dev/

[cord](https://github.com/fuzdev/cord) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/cord

Listed below: 1 dependency, 10 more for development, 2 holds, 1 comparison, 8 gate entries, 2 values records.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen --check, format check
- Used by: no stack repo declares a dependency on it

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen --check, format check (line 34)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint
- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-backend.yml` runs on schedule (at 37 6 * * *), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`: Cord
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz
- `DEPLOY.md`: Deploying Cord
- `ROADMAP.md`: Cord roadmap

For one directory:

- `crates/cord_server/CLAUDE.md`
- `src/lib/ui/CLAUDE.md`: ui/

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What it uses

- [fuz](https://docs.fuz.dev/projects/fuz): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_cell, fuz_crypto, fuz_db, fuz_fact, fuz_fact_serving, fuz_http, fuz_realtime, fuz_sys
- only for development or a build: blake3, fuz_app, fuz_code, fuz_css, fuz_schema, fuz_ui, fuz_util, gro, mdz, zap

## What it declares from outside the stack

- runtime, in Cargo.toml: axum, deadpool-postgres, futures, serde, serde_json, thiserror, tokio, tokio-util, tracing, uuid

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"

## Comparisons that name it

- [cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites) (suite): The suites that fuz_app ships run against the cord server over HTTP and WebSocket. Runs: scheduled, nightly. [testing](https://github.com/fuzdev/cord/blob/main/CLAUDE.md#testing)

## Gates

- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, a database suite is left off the CI list, or a test file is in no test binary. Where: zap and fuz for programs, and the release audit for the lists and files of fuz, fuz_forge, cord and zzz.
- cord, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## Values

- Passes the question of ownership: cord's [backups](https://github.com/fuzdev/cord/blob/main/DEPLOY.md#a-copy-off-the-host), where whoever runs an instance can copy its database and files to a machine of their own
- Where the stack falls short of ownership: cord's [self-hosting](https://github.com/fuzdev/cord/blob/main/README.md#planned-shape) is so far a setup for a single Debian host, with docker compose and a self-hosting guide planned

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - probed, lacks `test:cross`: 1
- `.github/workflows/cross-backend.yml`
  - probed, has `npm run test:cross`: 1
- `CLAUDE.md`
  - cited at `#testing`: 1
  - probed, has `cargo xtask check-release`: 2
- `DEPLOY.md`
  - cited at `#a-copy-off-the-host`: 3
- `package.json`
  - probed, has `"test:cross"`: 1
- `README.md`
  - cited at `#planned-shape`: 4
  - probed, has `is planned, along with a self-hosting guide`: 4
- any CI workflow
  - probed, has `cargo xtask check-release`: 2, 5

Records:

1. [Oracles in use: cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites)
2. [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
3. [Ownership, a decision that passes it](https://docs.fuz.dev/values#ownership)
4. [Ownership, where the stack falls short](https://docs.fuz.dev/values#ownership)
5. [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
