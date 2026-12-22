# zervo

> dev apps · experimental · Rust

[zervo](https://github.com/fuzdev/zervo) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/zervo

Listed below: 1 hold, 2 gate entries.

In brief:

- Check: no check script
- Used by: no stack repo declares a dependency on it
- CI gap: [zervo's CI](https://github.com/fuzdev/zervo/blob/main/.github/workflows/check.yml) builds and tests nothing, because its browser engine is too heavy to build on each push

## Its check script and CI

Its `package.json` has no `check` script.

It is among the repos with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What it declares from outside the stack

- runtime, in Cargo.toml: raw-window-handle, servo, tracing, tracing-subscriber, winit

## Holds that name it

- [Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool) (in places), for the failure "A stale statement is trusted"

## Gates

- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. Where: The repos with a Cargo workspace, less the CI gaps listed under the gates table, and less zervo, whose lints only warn and which checks no doc links.

Where CI runs less than the local gate, or does not run:

- [zervo's CI](https://github.com/fuzdev/zervo/blob/main/.github/workflows/check.yml) builds and tests nothing, because its browser engine is too heavy to build on each push

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/zervo/blob/main/.github/workflows/check.yml), by [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
- probed: zervo/Cargo.toml has all = { level = "warn", by [Gates: Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links)
