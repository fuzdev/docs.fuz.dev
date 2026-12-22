# mdz

> frontend · ready · TypeScript · https://mdz.fuz.dev/

[mdz](https://github.com/fuzdev/mdz) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/mdz

Listed below: 1 consumer, 16 more for development, 1 dependency, 7 more for development, 4 holds, 1 comparison, 5 gate entries.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, format check
- Used by: fuz_ui; and 16 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, format check (line 25)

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

For one directory:

- `src/routes/docs/usage/CLAUDE.md`: mdz usage docs

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/mdz
- only for development or a build: cord, fuz-stack, fuz_app, fuz_blog, fuz_code, fuz_css, fuz_forge, fuz_repos, fuz_schema, fuz_template, fuz_util, gro, svelte-docinfo, tsv, zap, zzz

Through another project:

- fuz_app, through fuz_ui, by an optional dependency
- fuz_blog, through fuz_ui, by an optional dependency
- fuz_repos, through fuz_ui, by an optional dependency
- zzz, through fuz_ui, by an optional dependency

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- only for development or a build: blake3, fuz_code, fuz_css, fuz_schema, fuz_ui, gro, svelte-docinfo

## What it declares from outside the stack

- runtime, in package.json: magic-string, zimmerframe
- peer, in package.json: @sveltejs/kit, svelte
- optional peer, in package.json: @types/estree, esm-env

## Holds that name it

- [Person: One owner per project](https://docs.fuz.dev/coherence/design#average-person) (throughout), for the failure "Design drifts to the model's average"
- [Written: Conventions in loaded files](https://docs.fuz.dev/coherence/design#average-written) (throughout), for the failure "Design drifts to the model's average"
- [Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape) (in places), for the failure "Two copies drift apart"
- [Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape) (in places), for the failure "A gate stops gating"

## Comparisons that name it

- [mdz streaming parser against Its one-shot parser](https://docs.fuz.dev/coherence/oracles#oracle-mdz-streaming-parser-against-its-one-shot-parser) (twin): Whole and chunked input must give the same tree, but for the divergence classes the test pins. Runs: every change. [architecture](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md#architecture)

## Gates

- mdz, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - cited: 1
- `CLAUDE.md`
  - cited: 2
  - cited at `#what-mdz-does-not-include`: 3
  - cited at `#architecture`: 4
- `package.json`
  - probed, the `check` script has `gro check`: 4
- `README.md`
  - cited: 3
- `src/test/mdz_parser_parity.test.ts`
  - probed, exists: 4
- any CI workflow
  - probed, has `gro check`: 4

Records:

1. [A gate stops gating, Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape)
2. [Design drifts to the model's average, Written: Conventions in loaded files](https://docs.fuz.dev/coherence/design#average-written)
3. [Design drifts to the model's average, Person: One owner per project](https://docs.fuz.dev/coherence/design#average-person)
4. [Oracles in use: mdz streaming parser against Its one-shot parser](https://docs.fuz.dev/coherence/oracles#oracle-mdz-streaming-parser-against-its-one-shot-parser)
