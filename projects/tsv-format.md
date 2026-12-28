# tsv-format

> tooling · ready · WASM, TypeScript

[tsv-format](https://github.com/fuzdev/vscode-extension-tsv-format) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-28, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/tsv-format

Listed below: 1 dependency, 1 gate entry.

In brief:

- Check: `npm run check`, which its `CLAUDE.md` comments: typecheck, build both bundles, run the smoke test
- Used by: no stack repo declares a dependency on it
- CI gap: [tsv-format](https://github.com/fuzdev/vscode-extension-tsv-format) has no CI, so its typecheck, build and tests run only locally

## Its check script and CI

The `check` script of its `package.json`:

```
npm run typecheck &&
npm run build &&
npm run test
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: typecheck, build both bundles, run the smoke test (line 19)

It has no CI workflow.

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`: fuzdev.tsv-format
- `CLAUDE.md`: fuzdev.tsv-format
- `CONTRIBUTING.md`: Contributing to Fuz

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What it uses

- [tsv](https://docs.fuz.dev/projects/tsv) (declared by vscode-extension-tsv-format): runtime, in package.json, through @fuzdev/tsv-format-wasm

## Gates

Where CI runs less than the local gate, or does not run:

- [tsv-format](https://github.com/fuzdev/vscode-extension-tsv-format) has no CI, so its typecheck, build and tests run only locally

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

### vscode-extension-tsv-format

- `README.md`
  - cited: 1

Records:

1. [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
