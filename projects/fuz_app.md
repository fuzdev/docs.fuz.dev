# fuz_app

> fullstack · early · TypeScript · https://app.fuz.dev/

[fuz_app](https://github.com/fuzdev/fuz_app) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_app

Listed below: 1 consumer, 2 more for development, 6 dependencies, 4 more for development, 1 opening paragraph, 2 holds, 4 comparisons, 6 gate entries, 1 moved rule, 7 values records.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, the `unit` and `db` tests, the gen and format checks
- Used by: zzz; and 2 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, the `unit` and `db` tests, the gen and format checks (line 13)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint

Its CI workflows:

- `.github/workflows/cell-faults.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-canary.yml` runs on schedule (at 17 6 * * 1), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`: @fuzdev/fuz_app
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz
- `SECURITY.md`: Security Policy

In its docs directory:

- `docs/architecture.md`: Architecture
- `docs/identity.md`: Identity Design
- `docs/local-daemon.md`: PGlite Local Daemon Pattern
- `docs/migrations.md`: Migrations
- `docs/recovery.md`: Recovering the keeper's account
- `docs/security.md`: Security Reference
- `docs/testing.md`: Testing Guide
- `docs/usage.md`: Usage Patterns

For one directory:

- `src/lib/actions/CLAUDE.md`: actions/ — SAES (Symmetric Action Event System)
- `src/lib/auth/CLAUDE.md`: auth/
- `src/lib/db/CLAUDE.md`: db/
- `src/lib/http/CLAUDE.md`: http/
- `src/lib/testing/CLAUDE.md`: testing/
- `src/lib/ui/CLAUDE.md`: ui/
- `src/test/CLAUDE.md`: fuz_app's own tests

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [zzz](https://docs.fuz.dev/projects/zzz): peer, in package.json, through @fuzdev/fuz_app
- only for development or a build: cord, fuz_forge

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3): peer, in package.json, through @fuzdev/blake3-wasm
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): optional peer, in package.json, through @fuzdev/fuz_css
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/fuz_ui
- [pglet](https://docs.fuz.dev/projects/pglet): optional peer, in package.json, through @fuzdev/pglet-wasm
- only for development or a build: fuz_code, gro, mdz, svelte-docinfo

## What it declares from outside the stack

- peer, in package.json: @sveltejs/kit, svelte
- optional peer, in package.json: @electric-sql/pglite, @hono/bun, @hono/node-server, @node-rs/argon2, esm-env, hono, pg, ws

## In the opening of the coherence section

Agents write much of the Fuz stack's code. The READMEs of [fuz_app](https://github.com/fuzdev/fuz_app/blob/main/README.md) and [zap](https://github.com/fuzdev/zap/blob/main/README.md), among others, each disclose a codebase that is LLM-generated with uneven human review. This section lists the ways agent-written work goes wrong here, and what holds each one.

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool) (in places), for the failure "Green but wrong"

## Comparisons that name it

- [fuz_app backend on Node against The same backend on Bun](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-on-node-against-the-same-backend-on-bun) (build): Every conformance case is sent to both and the answers compared. Runs: CI, on the Bun version the job pins; scheduled, on the latest Bun, weekly. [cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend)
- [fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust) (twin): Shared suites run against each over HTTP, WebSocket and SSE, and a parity project runs both at once and compares their schemas, action manifests and conformance answers. Runs: scheduled, nightly, in fuz's CI; on demand, one database swapped between the two, and both live on it. [cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend)
- [cord server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-cord-server-against-fuz_apps-shared-cross-backend-suites) (suite): The suites that fuz_app ships run against the cord server over HTTP and WebSocket. Runs: scheduled, nightly. [testing](https://github.com/fuzdev/cord/blob/main/CLAUDE.md#testing)
- [zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites) (suite): The suites that fuz_app ships run against the zzz server. Runs: scheduled, nightly, in zzz's CI. [development stage](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-stage)

## Gates

- [Fault replay](https://docs.fuz.dev/coherence/gates#gate-fault-replay) (CI): A cell test that no longer catches the mistake it is recorded as catching, planted in a cell rule. Where: fuz_app.
- fuz_app, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## Rules that moved down

- [State a new mount flag in every test server config](https://docs.fuz.dev/coherence/moved#moved-state-a-new-mount-flag-in-every-test-server-config) became: Mount flags with no default, so the typecheck names any that a config leaves out.

## Values

- A decision: security over speed. A login for an unknown account verifies a dummy password hash, so its timing matches a wrong password's. Cost: An Argon2id verification on each login for an unknown account. [security](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#account-enumeration-prevention)
- Passes the question of security: fuz_app's [composable suites](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#composable-test-suites), which give an app built on it the attack-surface, adversarial-header, rate-limiting and data-exposure suites fuz_app runs on itself
- Passes the question of security: fuz_app's [cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend), where one set of security cases, among them the credential ceiling, the privilege gates and login enumeration, runs over the wire against each backend
- Passes the question of security: fuz_app's [security reference](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#security-posture), which names the threats its auth stack is designed against
- Passes the question of performance: fuz_app's [password hashing](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#password-hashing), where the hashes running at once, and so the memory a burst of logins can take, are capped
- Passes the question of controllability: Afterward: fuz_app's [audit log](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#audit-logging), where a change and the row that reports it commit together or not at all
- Passes the question of ownership: fuz_app's [Rust twin](https://github.com/fuzdev/fuz_app/blob/main/CLAUDE.md#the-rust-twin), where an app can swap its TypeScript server for a Rust one, or back, over the same database

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/cell-faults.yml`
  - probed, has `test:faults -- --replay`: 1
- `.github/workflows/check.yml`
  - cited: 2
  - probed, has `npm run test:cross:ts-differential`: 3
- `.github/workflows/cross-canary.yml`
  - probed, has `cross_backend_ts_differential`: 3
- `CHANGELOG.md`
  - cited at `#01480`: 4
- `CLAUDE.md`
  - cited at `#the-rust-twin`: 5
- `docs/security.md`
  - cited at `#security-posture`: 6
  - cited at `#password-hashing`: 7
  - cited at `#audit-logging`: 8
  - cited at `#account-enumeration-prevention`: 9
- `package.json`
  - probed, has `cross_backend_ts_differential`: 3
  - probed, has `"test:cross:swap"`: 10
  - probed, has `"test:cross:both-live"`: 10
  - probed, the `check` script lacks `test:faults`: 1
- `README.md`
  - cited: 11
- `src/test/auth/cell_faults_replay.ts`
  - probed, exists: 1
- `src/test/auth/cell_faults_run.ts`
  - cited: 12
- `src/test/CLAUDE.md`
  - cited at `#cross-backend-self-tests-srctestcross_backend`: 3, 10, 6, 13
  - cited at `#cell-fault-list-authcell_faultsts`: 1
  - cited at `#composable-test-suites`: 6
- `src/test/cross_backend/run_cross.ts`
  - probed, exists: 10
- any CI workflow
  - probed, lacks `test:cross:rust-spine-stub`: 10
  - probed, lacks `test:cross:parity`: 10
  - probed, lacks `test:cross:swap`: 10
  - probed, lacks `test:cross:both-live`: 10

Records:

1. [Gates: Fault replay](https://docs.fuz.dev/coherence/gates#gate-fault-replay)
2. [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool)
3. [Oracles in use: fuz_app backend on Node against The same backend on Bun](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-on-node-against-the-same-backend-on-bun)
4. [Rules that moved down: State a new mount flag in every test server config](https://docs.fuz.dev/coherence/moved#moved-state-a-new-mount-flag-in-every-test-server-config)
5. [Ownership, a decision that passes it](https://docs.fuz.dev/values#ownership)
6. [Security, a decision that passes it](https://docs.fuz.dev/values#security)
7. [Performance, a decision that passes it](https://docs.fuz.dev/values#performance)
8. [Controllability, a decision that passes it](https://docs.fuz.dev/values#controllability)
9. [A decision of fuz_app: security over speed](https://docs.fuz.dev/values#decisions)
10. [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
11. [The opening of the coherence section](https://docs.fuz.dev/coherence)
12. [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool)
13. [Glossary: cross-backend suite](https://docs.fuz.dev/glossary#cross-backend-suite)
