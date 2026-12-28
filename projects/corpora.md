# corpora

> tooling · ready

[corpora](https://github.com/fuzdev/corpora) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-28, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/corpora

Listed below: 4 dependencies for development, 5 gate entries.

In brief:

- Check: `npm run check`, which its `CLAUDE.md` comments: gro check: typecheck + vitest + gen + format; never reaches collections/
- Used by: no stack repo declares a dependency on it

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: gro check: typecheck + vitest + gen + format; never reaches collections/ (line 30)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --lint

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What it uses

- only for development or a build: blake3, fuz_schema, fuz_util, gro

## Gates

- [A snapshot that reproduces from its pins](https://docs.fuz.dev/coherence/gates#gate-a-snapshot-that-reproduces-from-its-pins) (CI): A committed collection that differs by any byte from its upstream at the pinned commit, a lock entry that differs, or a license that does not read as the manifest declares it. Where: corpora.
- corpora, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - cited: 1
- `package.json`
  - probed, the `check` script lacks `materialize`: 1
- `README.md`
  - cited: 2
- any CI workflow
  - probed, has `npm run materialize:check`: 1

Records:

1. [Gates: A snapshot that reproduces from its pins](https://docs.fuz.dev/coherence/gates#gate-a-snapshot-that-reproduces-from-its-pins)
2. [Glossary: corpus](https://docs.fuz.dev/glossary#corpus)
