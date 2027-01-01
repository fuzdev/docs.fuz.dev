# fuz_code

> frontend · ready · TypeScript · https://code.fuz.dev/

[fuz_code](https://github.com/fuzdev/fuz_code) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_code

Listed below: 1 consumer, 16 more for development, 2 dependencies, 6 more for development, 5 gate entries, 3 values records.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen check, format check (run before committing)
- Used by: fuz_ui; and 16 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen check, format check (run before committing) (line 19, marked as the command to run before committing)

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

- `README.md`: @fuzdev/fuz_code
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/fuz_code
- only for development or a build: cord, fuz-stack, fuz_app, fuz_blog, fuz_css, fuz_forge, fuz_repos, fuz_schema, fuz_template, fuz_util, gro, mdz, svelte-docinfo, tsv, zap, zzz

Through another project:

- fuz_app, through fuz_ui, by an optional dependency
- fuz_blog, through fuz_ui, by an optional dependency
- fuz_repos, through fuz_ui, by an optional dependency
- zzz, through fuz_ui, by an optional dependency

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): optional peer, in package.json, through @fuzdev/fuz_css
- only for development or a build: blake3, fuz_schema, fuz_ui, gro, mdz, svelte-docinfo

## What it declares from outside the stack

- runtime, in package.json: magic-string, zimmerframe
- peer, in package.json: esm-env
- optional peer, in package.json: svelte

## Gates

- fuz_code, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## Values

The order fuz_code states its priorities in, highest first ([fuz_code's guidelines](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#development-guidelines)):

1. correct
2. fast

- A decision: correctness over speed. A correctness gain that costs a few percent is taken. Cost: A few percent of speed, with the gain weighed against speed only where it would make some input pathological. [guidelines](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#development-guidelines)
- Where the stack falls short of performance: fuz_code's [browser benchmark results](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#cost-model) are pasted in by hand, and the benchmark it calls its regression gate runs outside a browser

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `CLAUDE.md`
  - cited at `#cost-model`: 1
  - cited at `#development-guidelines`: 2, 3
  - probed, has `hand-pasted from the browser benchmark UI`: 1
  - probed, has `The internal benchmark above is the regression gate`: 1

Records:

1. [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
2. [The order fuz_code states](https://docs.fuz.dev/values#orders)
3. [A decision of fuz_code: correctness over speed](https://docs.fuz.dev/values#decisions)
