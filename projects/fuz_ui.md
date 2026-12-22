# fuz_ui

> frontend · ready · Svelte · https://ui.fuz.dev/

[fuz_ui](https://github.com/fuzdev/fuz_ui) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_ui

Listed below: 4 consumers, 13 more for development, 6 dependencies, 2 more for development, 1 hold, 5 gate entries.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, format check (run before committing)
- Used by: fuz_blog, fuz_repos, zzz, fuz_app; and 13 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, format check (run before committing) (line 13, marked as the command to run before committing)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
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

## What uses it

- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/fuz_ui
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/fuz_ui
- [zzz](https://docs.fuz.dev/projects/zzz): peer, in package.json, through @fuzdev/fuz_ui
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): optional peer, in package.json, through @fuzdev/fuz_ui
- only for development or a build: cord, fuz-stack, fuz_code, fuz_css, fuz_forge, fuz_schema, fuz_template, fuz_util, gro, mdz, svelte-docinfo, tsv, zap

## What it uses

- [fuz_css](https://docs.fuz.dev/projects/fuz_css): peer, in package.json, through @fuzdev/fuz_css
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): optional peer, in package.json, through @fuzdev/fuz_code
- [gro](https://docs.fuz.dev/projects/gro): optional peer, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): optional peer, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): optional peer, in package.json, through svelte-docinfo
- only for development or a build: blake3, fuz_schema

## What it declares from outside the stack

- peer, in package.json: @sveltejs/kit, svelte
- optional peer, in package.json: esm-env

## Holds that name it

- [Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape) (in places), for the failure "Two copies drift apart"

## Gates

- fuz_ui, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `CHANGELOG.md`
  - cited at `#02050`: 1

Records:

1. [Two copies drift apart, Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape)
