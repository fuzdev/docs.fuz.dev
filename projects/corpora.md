# corpora

> tooling · ready

[corpora](https://github.com/fuzdev/corpora) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/corpora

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

- `npm run check`: gro check: typecheck + vitest + gen + format; never reaches collections/ (line 34)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. corpora is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. corpora is among the repos whose check script runs gro's check.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. corpora is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. corpora is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [A snapshot that reproduces from its pins](https://docs.fuz.dev/coherence/gates#gate-a-snapshot-that-reproduces-from-its-pins) (CI): A committed collection that differs by any byte from its upstream at the pinned commit, a lock entry that differs, or a license that does not read as the manifest declares it. Where: corpora.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/corpora/blob/main/.github/workflows/check.yml), by [Gates: A snapshot that reproduces from its pins](https://docs.fuz.dev/coherence/gates#gate-a-snapshot-that-reproduces-from-its-pins)
- cited: [`README.md`](https://github.com/fuzdev/corpora/blob/main/README.md), by [Glossary: corpus](https://docs.fuz.dev/glossary#corpus)
- probed: corpora's workflows has npm run materialize:check, by [Gates: A snapshot that reproduces from its pins](https://docs.fuz.dev/coherence/gates#gate-a-snapshot-that-reproduces-from-its-pins)
- probed: corpora's check script lacks materialize, by [Gates: A snapshot that reproduces from its pins](https://docs.fuz.dev/coherence/gates#gate-a-snapshot-that-reproduces-from-its-pins)
