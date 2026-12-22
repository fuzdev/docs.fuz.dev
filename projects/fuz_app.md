# fuz_app

> fullstack · early · TypeScript · https://app.fuz.dev/

[fuz_app](https://github.com/fuzdev/fuz_app) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_app

Listed below: 1 consumer, 2 more for development, 6 dependencies, 4 more for development, 1 opening paragraph, 2 holds, 4 comparisons, 6 gate entries, 1 moved rule, 4 values records.

In brief:

- Check: `gro check`, its `check` script
- Used by: zzz; and 2 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-canary.yml` runs on schedule (at 17 6 * * 1), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [zzz](https://docs.fuz.dev/projects/zzz): peer, in package.json, through @fuzdev/fuz_app
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/fuz_app
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/fuz_app

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3): peer, in package.json, through @fuzdev/blake3-wasm
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): optional peer, in package.json, through @fuzdev/fuz_css
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/fuz_ui
- [pglet](https://docs.fuz.dev/projects/pglet): optional peer, in package.json, through @fuzdev/pglet-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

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
- [zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites) (suite): The suites that fuz_app ships run against the zzz server. Runs: on demand. [development stage](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-stage)

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. fuz_app is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. fuz_app is among the repos whose check script runs gro's check.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. fuz_app is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. fuz_app is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. fuz_app is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [Fault run](https://docs.fuz.dev/coherence/gates#gate-fault-run) (on demand): A mistake planted in a cell rule that none of the tests named for it catches. Where: fuz_app.

## Rules that moved down

- [State a new mount flag in every test server config](https://docs.fuz.dev/coherence/moved#moved-state-a-new-mount-flag-in-every-test-server-config) became: Mount flags with no default, so the typecheck names any that a config leaves out.

## Values

- A decision: security over speed. A login for an unknown account verifies a dummy password hash, so its timing matches a wrong password's. Cost: An Argon2id verification on each login for an unknown account. [security](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#account-enumeration-prevention)
- Passes the question of security: fuz_app's [composable suites](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#composable-test-suites), which give an app built on it the attack-surface, adversarial-header, rate-limiting and data-exposure suites fuz_app runs on itself
- Passes the question of security: fuz_app's [cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend), where one set of security cases, among them the credential ceiling, the privilege gates and login enumeration, runs over the wire against each backend
- Passes the question of security: fuz_app's [security reference](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#security-posture), which names the attackers its auth stack is designed against

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/fuz_app/blob/main/.github/workflows/check.yml), by [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool)
- cited: [`CHANGELOG.md#01480`](https://github.com/fuzdev/fuz_app/blob/main/CHANGELOG.md#01480), by [Rules that moved down: State a new mount flag in every test server config](https://docs.fuz.dev/coherence/moved#moved-state-a-new-mount-flag-in-every-test-server-config)
- cited: [`docs/security.md#security-posture`](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#security-posture), by [Security, a decision that passes it](https://docs.fuz.dev/values#security)
- cited: [`docs/security.md#account-enumeration-prevention`](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#account-enumeration-prevention), by [A decision of fuz_app: security over speed](https://docs.fuz.dev/values#decisions)
- cited: [`README.md`](https://github.com/fuzdev/fuz_app/blob/main/README.md), by [The opening of the coherence section](https://docs.fuz.dev/coherence)
- cited: [`src/test/auth/cell_faults_run.ts`](https://github.com/fuzdev/fuz_app/blob/main/src/test/auth/cell_faults_run.ts), by [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool)
- cited: [`src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend`](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend), by [Oracles in use: fuz_app backend on Node against The same backend on Bun](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-on-node-against-the-same-backend-on-bun); [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust); [Security, a decision that passes it](https://docs.fuz.dev/values#security); [Glossary: cross-backend suite](https://docs.fuz.dev/glossary#cross-backend-suite)
- cited: [`src/test/CLAUDE.md#cell-fault-list-authcell_faultsts`](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cell-fault-list-authcell_faultsts), by [Gates: Fault run](https://docs.fuz.dev/coherence/gates#gate-fault-run)
- cited: [`src/test/CLAUDE.md#composable-test-suites`](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#composable-test-suites), by [Security, a decision that passes it](https://docs.fuz.dev/values#security)
- probed: fuz_app's check.yml has npm run test:cross:ts-differential, by [Oracles in use: fuz_app backend on Node against The same backend on Bun](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-on-node-against-the-same-backend-on-bun)
- probed: fuz_app/package.json has cross_backend_ts_differential, by [Oracles in use: fuz_app backend on Node against The same backend on Bun](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-on-node-against-the-same-backend-on-bun)
- probed: fuz_app's cross-canary.yml has cross_backend_ts_differential, by [Oracles in use: fuz_app backend on Node against The same backend on Bun](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-on-node-against-the-same-backend-on-bun)
- probed: fuz_app/src/test/cross_backend/run_cross.ts exists, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz_app's workflows lacks test:cross:rust-spine-stub, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz_app's workflows lacks test:cross:parity, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz_app/package.json has "test:cross:swap", by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz_app/package.json has "test:cross:both-live", by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz_app's workflows lacks test:cross:swap, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz_app's workflows lacks test:cross:both-live, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz_app/package.json has "test:faults", by [Gates: Fault run](https://docs.fuz.dev/coherence/gates#gate-fault-run)
- probed: fuz_app/src/test/auth/cell_faults_run.ts exists, by [Gates: Fault run](https://docs.fuz.dev/coherence/gates#gate-fault-run)
- probed: fuz_app's workflows lacks test:faults, by [Gates: Fault run](https://docs.fuz.dev/coherence/gates#gate-fault-run)
