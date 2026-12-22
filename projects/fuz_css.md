# fuz_css

> frontend · ready · CSS · https://css.fuz.dev/

[fuz_css](https://github.com/fuzdev/fuz_css) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_css

Listed below: 5 consumers, 12 more for development, 2 dependencies, 6 more for development, 1 hold, 5 gate entries.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, format check (run before committing)
- Used by: fuz_blog, fuz_repos, fuz_ui, fuz_app, fuz_code; and 12 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, format check (run before committing) (line 18, marked as the command to run before committing)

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

- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/fuz_css
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/fuz_css
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): peer, in package.json, through @fuzdev/fuz_css
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): optional peer, in package.json, through @fuzdev/fuz_css
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): optional peer, in package.json, through @fuzdev/fuz_css
- only for development or a build: cord, fuz-stack, fuz_forge, fuz_schema, fuz_template, fuz_util, gro, mdz, svelte-docinfo, tsv, zap, zzz

Through another project:

- zzz, through fuz_repos

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- only for development or a build: blake3, fuz_code, fuz_ui, gro, mdz, svelte-docinfo

## What it declares from outside the stack

- runtime, in package.json: @sveltejs/acorn-typescript, @webref/css, acorn, svelte, zimmerframe
- optional peer, in package.json: vite

## Holds that name it

- [Tool: Lints for the mechanical rules](https://docs.fuz.dev/coherence/design#average-tool) (in places), for the failure "Design drifts to the model's average"

## Gates

- fuz_css, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `src/lib/diagnostics.ts`
  - cited: 1

Records:

1. [Design drifts to the model's average, Tool: Lints for the mechanical rules](https://docs.fuz.dev/coherence/design#average-tool)
