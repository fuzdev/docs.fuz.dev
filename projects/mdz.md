# mdz

> frontend · ready · TypeScript · https://mdz.fuz.dev/

[mdz](https://github.com/fuzdev/mdz) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/mdz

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

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/mdz
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/mdz
- [fuz-stack](https://docs.fuz.dev/projects/fuz-stack) (docs.fuz.dev): dev, in package.json, through @fuzdev/mdz
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): dev, in package.json, through @fuzdev/mdz
- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): dev, in package.json, through @fuzdev/mdz
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/mdz
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/mdz
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/mdz
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): dev, in package.json, through @fuzdev/mdz
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/mdz
- [fuz_template](https://docs.fuz.dev/projects/fuz_template): dev, in package.json, through @fuzdev/mdz
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/mdz
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through @fuzdev/mdz
- [tsv](https://docs.fuz.dev/projects/tsv) (tsv.fuz.dev): dev, in package.json, through @fuzdev/mdz
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/mdz
- [zzz](https://docs.fuz.dev/projects/zzz): dev, in package.json, through @fuzdev/mdz

## What it uses

- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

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

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. mdz is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. mdz is among the repos whose check script runs gro's check.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. mdz is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. mdz is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. mdz is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/mdz/blob/main/.github/workflows/check.yml), by [A gate stops gating, Shape: One gate definition](https://docs.fuz.dev/coherence/checks#gate-shape)
- cited: [`CLAUDE.md`](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md), by [Design drifts to the model's average, Written: Conventions in loaded files](https://docs.fuz.dev/coherence/design#average-written)
- cited: [`CLAUDE.md#what-mdz-does-not-include`](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md#what-mdz-does-not-include), by [Design drifts to the model's average, Person: One owner per project](https://docs.fuz.dev/coherence/design#average-person)
- cited: [`CLAUDE.md#architecture`](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md#architecture), by [Oracles in use: mdz streaming parser against Its one-shot parser](https://docs.fuz.dev/coherence/oracles#oracle-mdz-streaming-parser-against-its-one-shot-parser)
- cited: [`README.md`](https://github.com/fuzdev/mdz/blob/main/README.md), by [Design drifts to the model's average, Person: One owner per project](https://docs.fuz.dev/coherence/design#average-person)
- probed: mdz's check script has gro check, by [Oracles in use: mdz streaming parser against Its one-shot parser](https://docs.fuz.dev/coherence/oracles#oracle-mdz-streaming-parser-against-its-one-shot-parser)
- probed: mdz/src/test/mdz_parser_parity.test.ts exists, by [Oracles in use: mdz streaming parser against Its one-shot parser](https://docs.fuz.dev/coherence/oracles#oracle-mdz-streaming-parser-against-its-one-shot-parser)
- probed: mdz's workflows has gro check, by [Oracles in use: mdz streaming parser against Its one-shot parser](https://docs.fuz.dev/coherence/oracles#oracle-mdz-streaming-parser-against-its-one-shot-parser)
