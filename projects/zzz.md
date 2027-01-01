# zzz

> dev apps · experimental · TypeScript, Svelte, Rust

[zzz](https://github.com/fuzdev/zzz) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/zzz

Listed below: 7 dependencies, 5 more for development, 1 opening paragraph, 1 hold, 1 comparison, 8 gate entries, 1 values record.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen, format; CI adds --lint --build --workspace (a clean git tree)
- Used by: no stack repo declares a dependency on it

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen, format; CI adds --lint --build --workspace (a clean git tree) (line 30)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint
- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-backend.yml` runs on schedule (at 27 6 * * *), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`: Zzz
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

In its docs directory:

- `docs/architecture.md`: Architecture
- `docs/backend.md`: Backend internals
- `docs/development.md`: Development
- `docs/files.md`: Files
- `docs/fuz_terminal.md`: fuz_terminal
- `docs/media.md`: Media
- `docs/projects.md`: Projects, Roots, and the Filer
- `docs/providers.md`: AI Providers
- `docs/reference.md`: Reference
- `docs/terminals.md`: Terminals
- `docs/workbench.md`: Workbench

For one directory:

- `crates/CLAUDE.md`: zzz Rust Backend

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3): runtime, in package.json, through @fuzdev/blake3-wasm
- [fuz](https://docs.fuz.dev/projects/fuz): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_db, fuz_http, fuz_pty, fuz_realtime, fuz_sys
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): runtime, in Cargo.toml (path), through fuz_git, fuz_repos
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): peer, in package.json, through @fuzdev/fuz_app
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): peer, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- only for development or a build: fuz_code, fuz_css, gro, mdz, svelte-docinfo

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, axum, blake3, deadpool-postgres, futures-util, libc, nix, notify, parking_lot, reqwest, serde, serde_json, thiserror, tokio, tokio-util, tower, tower-http, tracing, uuid
- runtime, in package.json: date-fns
- peer, in package.json: @sveltejs/kit, svelte
- optional peer, in package.json: esm-env

## In the opening of the coherence section

The written rule is that work stays uncommitted until it is reviewed, and that commits that have landed are [reviewed again](https://docs.fuz.dev/skills/grimoire#work-loop), by agents when asked and by the maintainer. Two of the stack's projects show what there is to read: zzz's [projects view](https://github.com/fuzdev/zzz/blob/main/docs/projects.md#projects) shows each registered repo's uncommitted counts and its distance from origin, and fuz_forge [shows the commit log and single-commit diffs](https://github.com/fuzdev/fuz_forge/blob/main/docs/forge.md#initial-focus) of one hosted repo at a time, to a reader and not as a code-review workflow.

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"

## Comparisons that name it

- [zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites) (suite): The suites that fuz_app ships run against the zzz server. Runs: scheduled, nightly, in zzz's CI. [development stage](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-stage)

## Gates

- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, a database suite is left off the CI list, or a test file is in no test binary. Where: zap and fuz for programs, and the release audit for the lists and files of fuz, fuz_forge, cord and zzz.
- zzz, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## Values

- Where the stack falls short of ownership: zzz's [setup](https://github.com/fuzdev/zzz/blob/main/README.md#setup) says a build from a clone of its repo alone is not reproducible yet

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - probed, lacks `test:cross`: 1
- `.github/workflows/cross-backend.yml`
  - probed, has `npm run test:cross`: 1
- `CLAUDE.md`
  - cited at `#development-stage`: 1
  - probed, has `cargo xtask check-release`: 2
- `docs/projects.md`
  - cited at `#projects`: 3
- `README.md`
  - cited at `#setup`: 4
  - probed, has `building from a bare clone isn't yet`: 4
- `src/test/cross_backend/spine_suites.cross.test.ts`
  - probed, has `describe_spine_cross_suites`: 1
- any CI workflow
  - probed, has `cargo xtask check-release`: 2, 5

Records:

1. [Oracles in use: zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites)
2. [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
3. [The opening of the coherence section](https://docs.fuz.dev/coherence)
4. [Ownership, where the stack falls short](https://docs.fuz.dev/values#ownership)
5. [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
