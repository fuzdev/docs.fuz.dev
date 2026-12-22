# zzz

> dev apps · experimental · TypeScript, Svelte, Rust

[zzz](https://github.com/fuzdev/zzz) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/zzz

Listed below: 7 dependencies, 5 more for development, 1 opening paragraph, 1 hold, 1 comparison, 8 gate entries.

In brief:

- Check: `gro check`, its `check` script
- Used by: no stack repo declares a dependency on it
- CI gap: The cross-backend suites of zzz run only locally: [its CI](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-workflow) runs the TypeScript and Rust gates and not them

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint; with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3): runtime, in package.json, through @fuzdev/blake3-wasm
- [fuz](https://docs.fuz.dev/projects/fuz): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_db, fuz_http, fuz_pty, fuz_realtime, fuz_sys
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): runtime, in Cargo.toml (path), through fuz_git, fuz_repos
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): peer, in package.json, through @fuzdev/fuz_app
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): peer, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_css
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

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

- [zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites) (suite): The suites that fuz_app ships run against the zzz server. Runs: on demand. [development stage](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-stage)

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. zzz is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. zzz is among the repos whose check script runs gro's check.
- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. zzz is among the repos with a Cargo workspace at the root.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. zzz is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. zzz is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. zzz is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.

Where CI runs less than the local gate, or does not run:

- The cross-backend suites of zzz run only locally: [its CI](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-workflow) runs the TypeScript and Rust gates and not them

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`CLAUDE.md#development-stage`](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-stage), by [Oracles in use: zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites)
- cited: [`CLAUDE.md#development-workflow`](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-workflow), by [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
- cited: [`docs/projects.md#projects`](https://github.com/fuzdev/zzz/blob/main/docs/projects.md#projects), by [The opening of the coherence section](https://docs.fuz.dev/coherence)
- probed: zzz/package.json has "test:cross", by [Oracles in use: zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites)
- probed: zzz/src/test/cross_backend/spine_suites.cross.test.ts has describe_spine_cross_suites, by [Oracles in use: zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites)
- probed: zzz's workflows lacks test:cross, by [Oracles in use: zzz server against fuz_app's shared cross-backend suites](https://docs.fuz.dev/coherence/oracles#oracle-zzz-server-against-fuz_apps-shared-cross-backend-suites)
- probed: zzz's workflows has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: zzz/CLAUDE.md has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
