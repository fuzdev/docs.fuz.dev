# zervo

> dev apps · experimental · Rust

[zervo](https://github.com/fuzdev/zervo) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/zervo

Listed below: 1 hold, 2 gate entries, 2 values records.

In brief:

- Check: no check script
- Used by: no stack repo declares a dependency on it
- CI gap: [zervo's CI](https://github.com/fuzdev/zervo/blob/main/.github/workflows/check.yml) builds and tests nothing, because its browser engine is too heavy to build on each push

## Its check script and CI

Its `package.json` has no `check` script.

It is among the repos:

- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`: Zervo
- `CLAUDE.md`: Zervo
- `CONTRIBUTING.md`: Contributing to Fuz
- `SECURITY.md`: Security Policy

In its docs directory:

- `docs/compat.md`: Servo compat

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What it declares from outside the stack

- runtime, in Cargo.toml: raw-window-handle, servo, tracing, tracing-subscriber, winit

## Holds that name it

- [Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool) (in places), for the failure "A stale statement is trusted"

## Gates

- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. Where: The repos with a Cargo workspace, less the CI gaps listed under the gates table, and less zervo, whose lints only warn and which checks no doc links.

Where CI runs less than the local gate, or does not run:

- [zervo's CI](https://github.com/fuzdev/zervo/blob/main/.github/workflows/check.yml) builds and tests nothing, because its browser engine is too heavy to build on each push

## Values

- Where the stack falls short of performance: zervo's [known gaps](https://github.com/fuzdev/zervo/blob/main/docs/compat.md#a-hidden-window-isnt-throttled) say a hidden window keeps waking for a page that is animating
- Cited for what efficiency means: zervo's [window](https://github.com/fuzdev/zervo/blob/main/README.md#what-it-is), which sleeps until a window event or the engine wakes it

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - cited: 1
- `Cargo.toml`
  - probed, has `all = { level = "warn"`: 2
- `docs/compat.md`
  - cited at `#a-hidden-window-isnt-throttled`: 3
  - probed, has `### A hidden window isn't throttled`: 3
- `README.md`
  - cited at `#what-it-is`: 4

Records:

1. [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
2. [Gates: Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links)
3. [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
4. [The values, on efficiency](https://docs.fuz.dev/values#performance)
