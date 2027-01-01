---
name: fuz-stack
description: Coding conventions for the @fuzdev ecosystem's TypeScript, Svelte 5, and Rust projects — naming, file organization, testing, styling, documentation, and tooling. Use when writing or reviewing code in any @fuzdev project: gro tasks and gen files, fuz_css styling, fuz_schema schemas, tests and fixtures, TSDoc, mdz and docs prose, Svelte 5 runes, dependency injection, SQL, and the Rust workspaces (cargo and clippy, errors, CLIs, servers on the spine crates, WASM and native bindings).
license: 0BSD
metadata:
  author: ryanatkn
  version: 0.1.0
---

# Fuz stack conventions

> **Pre-alpha**: conventions are still moving. When code or a project's
> `CLAUDE.md` conflicts with this skill, the code is ground truth.
>
> **À la carte**: each project adopts what serves it.
>
> **Skip for**: planning/lore-only edits, third-party code review, simple git
> or shell operations.

**Read by language**: §Shared rules, then §TypeScript and Svelte or §Rust
Crates. Each part is the rules that most often go wrong, then references to
read by task. The references own conventions, patterns, and traps; each repo's
`CLAUDE.md` owns its map: the gate, where things are, and the rules no one file
states.

## Shared rules

- **snake_case across TS, Rust, and SQL**, so one identifier names the same
  thing in every layer (`query_session_get_valid`, `keyed_hash`) with no
  renaming at a boundary.
- **Schemas are the source of truth for data**: shape, type, defaults, and
  validation come from one definition.
- **No backwards compatibility.** Rename or delete in place and update every
  caller. No deprecated stubs, shims, or compat aliases. A published package
  records a consumer-visible change in a changeset (`gro changeset`): a break
  bumps `minor` while the version is below 1.0, and anything else `patch`.
- **A new dependency needs approval**, and so does a new package or crate.
  Prefer the allowlists in ./references/npm-dependencies.md and
  ./references/rust-dependencies.md. Upgrades are the maintainer's,
  `gro upgrade` included. Removing a dependency nothing uses is
  pre-authorized.
- **Versions, publishing, and deploys are the maintainer's.** Don't run
  `gro publish`, `gro deploy`, or `gro release`.
- **Pushing is the maintainer's call.** A push to a public repo publishes
  at once, so commit, stop, and say what is unpushed. Push when asked, or
  when the work needs CI's result.
- **Access starts closed and is opened on purpose.** The rule for new code in
  servers and their UX. The app's code offers what can be opened, an admin
  opens it in the app, and environment config only describes and protects the
  host. A new account gets no role. Write the open case out: a missing field,
  an empty list, or `None` never means open. Record who opened what, and have a
  closed page say who can open it, unless that tells a stranger something. Add
  a control when a use asks for it.
- **`// TODO` comments are welcome**, not debt to hide. `// TODO @many` marks
  one that applies in several places. A planning doc that spans sessions
  lives outside the repo, in whatever planning layer the workspace has:
  `gro check` refuses a `TODO*.md` at a repo's root on CI.
- **Docs prose is for a reader who hasn't seen the source.** That covers docs
  pages, READMEs, and page copy. The usual fault is density, not length: true
  facts packed until the reader has to unpack them. Unpacking can make a page
  longer; padding it doesn't help.
  - Give a new fact its own sentence or list item, where a reader would look
    for it, not one more clause on a sentence that was clear. On a dense page,
    write your part plainly, and leave the rest alone unless asked.
  - Say what happens or what to do first, then why, then how it works if the
    reader needs that. State a rule once on a page.
  - A sentence holds one rule and any condition it would be false without.
    Join two sentences when the second means nothing alone.
  - Repeat the noun where "it" or "one" could mean two things. Use the usual
    word, and define or link a term the reader can't know.
  - Keep what is planned out of sentences about what is built.
  - A rewrite is a new claim: check it against the code, and search this repo
    and its siblings for links to its heading and quotes of its text.
- **A claim about what JS, HTML, or CSS does cites the spec**, read from an
  upstream clone whose age you checked, and says whether it follows an
  editor's draft or a published version. Which spec answers what, and how to
  search each: ./references/web-specs.md.

## Packages

**Dependency order**:
`fuz_schema → fuz_util → gro, fuz_css → fuz_code, mdz → fuz_ui → fuz_app → apps`.

| Package          | What it is                                                               |
| ---------------- | ------------------------------------------------------------------------ |
| `fuz_schema`     | the stack's schema library                                               |
| `fuz_util`       | foundation utilities, with no `dependencies` of its own                  |
| `gro`            | toolchain (tasks, gen, check, format) and JS runtime on V8               |
| `fuz_css`        | semantic-first CSS framework and design system                           |
| `fuz_code`       | syntax highlighting                                                      |
| `mdz`            | small and strict markdown dialect: parser, renderer, Svelte preprocessor |
| `fuz_ui`         | Svelte 5 components, theming, the docs system                            |
| `fuz_app`        | the TS backend spine: auth, sessions, DB, actions, realtime              |
| `svelte-docinfo` | static analysis of TS and Svelte, behind the API docs                    |
| `tsv`            | formatter and parser for TS, Svelte, and CSS (Rust)                      |

fuz_app's Rust twin is the spine crates in the `fuz` repo; servers such as
zzz's and fuz_forge's are built on those. fuz_app's cross-backend suites hold
the two to one wire contract, so a wire-visible change to one spine moves the
other.

## TypeScript and Svelte

### Naming

Functions, variables, and `.ts` files are `snake_case`. Types, classes,
components, and schemas are `PascalCase`. Primitive constants are
`SCREAMING_SNAKE_CASE`. **Not camelCase.** An external API keeps its own
casing (`.map()`, `addEventListener()`). svelte-docinfo follows the wider
Svelte ecosystem's conventions instead (camelCase, kebab-case files, an index
barrel), because that ecosystem is its audience.

```typescript
export const git_current_branch_name = async (
	git: SpawnProgram,
	options?: SpawnCallOptions
): Promise<GitBranch> => { ... };
const DEFAULT_TIMEOUT = 5000;
export const Args = s.object({ ... }); // a schema shares its type's name
class DocsLinks {}
// file: src/lib/DocsLink.svelte
```

The name's form is chosen by what disambiguates it in a flat namespace:

| Pattern               | Example                   | When                            |
| --------------------- | ------------------------- | ------------------------------- |
| `domain_action`       | `git_push`                | the bare action is ambiguous    |
| `domain_is_adjective` | `git_workspace_is_clean`  | a boolean in a domain cluster   |
| `action_domain`       | `escape_js_string`        | the action reads on its own     |
| `to_target`           | `to_file_path`            | a conversion                    |
| `create_domain`       | `create_context`          | a factory                       |
| `query_table_verb`    | `query_session_get_valid` | a SQL query function            |

Follow the file: gro's `git.ts` holds `git_*`, and fuz_util's `string.ts` is
mostly action-first.

### Flat namespace

**Every exported name is unique across a package's modules.** svelte-docinfo
checks it where a project's `vite.config.ts` lists
`svelte_docinfo({onDuplicates: 'throw'})`: the plugin analyzes the package
as Vite starts and throws, listing each conflict. That fails the build
(`gro build`), `gro dev`, and `gro test`, since vitest starts the config's
plugins before it runs a test, so `gro check` catches a duplicate wherever
it runs the tests. `gro typecheck` alone doesn't run the check. Resolve one
by renaming the side that isn't the primary API:

- **The component is primary**: suffix the class `State` (`ThemeState`,
  `AuthState`, `SidebarState`).
- **The class is primary** (consumers instantiate it): suffix the component
  `View` (zzz's `Chat` and `ChatView.svelte`).
- **The `@nodocs` tag removes an export from the check and from the docs.**
  It is right for the `task`, `Args`, and `gen` exports that every task and
  genfile shares, and wrong for anything a consumer imports.

### Files

- **`src/lib/`** is exportable code, **`src/routes/`** is the SvelteKit app,
  and **`src/test/`** is every test, mirroring `lib/`. Tests are never
  beside the source.
- **No barrels.** Import each module by its path
  (`@fuzdev/fuz_app/env/load.ts`, `@fuzdev/gro/task.ts`); package `exports`
  are wildcards. The exceptions are gro's bare `@fuzdev/gro` entry, which
  re-exports the task, gen, plugin, and config types and `TaskError`, and
  svelte-docinfo's index.
- **No re-exports.** A symbol has one module, and callers import it from
  there. The exceptions are modules whose job is to aggregate or wrap: a
  module of action specs that fuz_app's codegen reads as one namespace
  (`action_specs.ts`), and a hand-written entry over generated output that
  can't be imported directly (wasm-pack's `pkg/`).
- **Most repos keep `src/lib` flat** and cluster by filename prefix
  (`git.ts`, `sveltekit_shim_*.ts`), zzz included. **fuz_app, fuz_forge, and
  cord group files into subdirectories** (fuz_app's `lib/auth/`, `lib/db/`),
  which become part of the import path and which the tests mirror. Follow
  the repo, and don't open a subdirectory for a file or two.
- **A domain's files split by role**: `account_schema.ts`,
  `account_queries.ts`, `account_routes.ts`.

### Code style

- **Formatting is `gro format`'s** (tsv). Don't hand-format.
- **An import names the real file**: `./bar.ts`, `./Foo.svelte`, never `.js`
  for a `.ts` file. `src/lib` imports relatively. Outside it, `#lib/*` and
  `#routes/*` reach into those trees and a file in the same directory is
  imported relatively. Another package is `@fuzdev/pkg/foo.ts`. Rules and
  reasons: ./references/path-references.md §Import specifiers.

### The gate

```bash
gro check       # typecheck, test, gen --check, format --check; run it before calling work done
gro typecheck   # svelte-check or tsc
gro test        # vitest; `gro test foo` filters
gro gen         # run the .gen.* files; `gro gen --check` fails on drift
gro format      # tsv; `gro format --check` verifies
gro lint        # eslint; CI's job
gro sync        # svelte-kit sync, package.json exports, gen; run when check says they drifted
```

- **Run `gro` directly, never through `npx`.** gro runs the commands above
  itself, in a kernel box, and hands what it doesn't run, such as `dev`,
  `build`, and a project task the project's `gro.policy.json` doesn't list,
  to the Node gro the project installed.
- **`gro check` writes no source**, though its typecheck syncs SvelteKit's
  generated files. It also checks that the install matches the lockfile and
  that `package.json` is current, failing with the fix.
  `gro check --install` installs first.
- **Don't lint unless asked.** CI and `gro publish` run it; fix what CI's
  lint reports.
- **`gro check` runs the tests only when vitest is a declared dependency**,
  or when args are forwarded to them. Without either it skips them when
  there are no test files and fails naming them when there are.
- **A name is a builtin; a project task runs by path**:
  `gro task src/lib/foo.task.ts`. `gro` lists the builtins.
- **Read the gate's exit code.** Don't pipe it through a filter and then
  commit.

### The rules by topic

- **Styling** — fuz_css styles semantic HTML, and block elements space
  themselves. The default is the baseline: name the gap before adding a
  class or a `<style>` block. Work down the ladder (element, built-in
  convention, composite, token or keyword class, literal class, `<style>`)
  and never hardcode a spacing or color value. Local classes are
  `kebab-case` and never take a fuz_css class name.
- **Svelte** — runes only. An effect is the last resort, after `$derived`,
  `{@attach}`, and an event handler. Shared state is a class with rune
  fields, shared through `create_context` from
  `@fuzdev/fuz_ui/context_helpers.ts`, never module-level runes.
- **Schemas** — `@fuzdev/fuz_schema` is the one schema library. `s.object`
  rejects unknown keys and is the default. A schema and its type share a
  PascalCase name. `s.parse` at a boundary, which returns a result for
  invalid input where Zod's throws; `s.parse_or_throw` for an invariant;
  `s.with_default_fn` for a mutable default.
- **Dependency injection** — side effects are small `*Deps` interfaces taken
  as parameters and composed bottom-up; data is `*Options`. A function that
  spawns takes each program as a handle, and one that works in a directory
  takes a handle on it. A root (a server entry, a task) is thin, with its
  body in a function that takes deps. Tests pass plain objects; a module
  mock is a tripwire for a module the test must never reach, or a stand-in
  for a framework module or a build-time flag (`$app/state`, `esm-env`),
  never a seam.
  In the browser, DI is Svelte context.
- **Results and errors** — `Result` from `@fuzdev/fuz_util/result.ts` for a
  failure the caller handles, an exception for a bug. `to_error_message(e)`
  for a caught `unknown`.
- **Tests** — `assert` from vitest (it narrows), `test()` not `it()`, files
  split by aspect (`module.aspect.test.ts`), any test with a database named
  `.db.test.ts`. Fixture `expected.json` files are generated, never
  hand-edited.
- **SQL** — one module per table, new functions named `query_<table>_<verb>`
  taking `QueryDeps`, and every read projected through the table's `*_COLUMNS`
  const, never `SELECT *`. A query never opens its own transaction, and
  locks are taken in the one order the reference gives.
- **TSDoc** — for the caller: keep a line only if a caller would get
  something wrong without it. Say what brings each outcome, a throw included.
  No comment that only expands the name, no fact said twice, one claim to a
  sentence, and a first sentence that stands alone.
  Check every claim against the code, old ones too. Backtick every
  identifier; on API pages they become links. A URL is bare or a markdown
  link, never `{@link}`. `@param name - description`,
  `@throws ErrorType description`, `@mutates target - description`.
- **Paths and mdz** — a bare `./` or `../` path is a promise that it resolves on
  disk and renders as a link; backtick an illustrative one. A module is its
  backticked `src/lib`-relative path. mdz is not GFM: single `*` is literal,
  emphasis needs word boundaries, and `snake_case` survives.
- **Tasks and gen** — a task's `Args` is a fuz_schema schema. Generated
  files are committed. Grant flags go right after `task`:
  `gro task --allow-read=.. src/lib/foo.task.ts`. A task the policy file
  lists, a genfile, and `gro.config.ts` run in gro's box, where a `node:`
  import fails: reach files and the environment through gro's host modules
  (`@fuzdev/gro/fs.ts`, `env.ts`).

### Read by task

- ./references/svelte-patterns.md — components and state classes: state and
  deriveds, contexts, snippets, effects, attachments, props, events
- ./references/css-patterns.md — any styling: the defaults, the ladder,
  tokens, intent colors and contrast, class rules and traps, extraction,
  component CSS, themes and sections
- ./references/fuz-schema.md — defining or parsing a schema: strictness,
  brands, defaults, composing, unions, metadata, exported schemas
- ./references/fuz-util.md — `Result`, errors, `Logger`, timings,
  concurrency, DAGs, nominal types
- ./references/dependency-injection.md — anything with side effects:
  `*Deps` and `*Options`, layers, programs, directories, roots, fakes, traps
- ./references/testing-patterns.md — writing or splitting tests: layout,
  the quiet logger, assertions, the suites fuz_app ships, DB and
  cross-backend tests, pinning a change, fixtures, test doubles
- ./references/test-strategy.md — deciding what a test is judged against,
  or whether a check can be trusted: what a green run ran, oracles, mutation
  checks (planted in a copy), kept faults, retiring a test
- ./references/holds.md — turning a written rule into a type, a lint, a
  census, or a gate: the forms, how each fails, how to add one
- ./references/db-patterns.md — any SQL: query modules, `*_COLUMNS`
  projections, the drift guard, locks and order (TS and Rust)
- ./references/twin-impl.md — anything with a Rust twin, and any hash, token,
  or secret format: naming parity, the cross-backend harness, request input,
  wire shapes, digests
- ./references/tsdoc-comments.md — writing doc comments: what earns a line,
  what to cut, where other text goes, tag forms, links, drift
- ./references/tsdoc-review.md — revising or reviewing doc comments that
  exist, and the ones the API docs lose without a warning
- ./references/path-references.md — paths in docs and comments, import
  specifiers in source, and case-sensitive path patterns
- ./references/mdz.md — writing mdz content (paths, fences, and wrapped
  lines have traps) or wiring its renderer
- ./references/documentation-system.md — setting up or changing a docs site:
  the pipeline, tomes, the library context, code examples
- ./references/task-patterns.md — writing or invoking a gro task: names and
  paths, a task a package ships, the policy file and grant flags, `Args`,
  `invoke_task`, forwarding, errors; `gro.config.ts` and genfiles on gro's
  host modules
- ./references/code-generation.md — writing a `.gen.*` file: the `gen`
  export, what it returns (JSON included), `inputs`, a gen a package ships
- ./references/npm-dependencies.md — before adding a package, or choosing
  between peer, dependency, and dev

## Rust Crates

For every Rust workspace of the stack. Each crate's rustdoc owns its
invariants: read it before changing a call.

The essentials, each expanded in ./references/rust-patterns.md:

- **Gate**: `cargo fmt --all --check` (by `-p` package where path deps
  reach a sibling checkout, which `--all` would reformat),
  `cargo clippy --locked --workspace --all-targets -- -D warnings`,
  `cargo test --locked --workspace`, `cargo doc` with warnings denied, and
  `cargo xtask check-release` where the workspace has it. A repo that wraps
  or extends these (tsv, pglet, blake3, gro) names its gate in its
  `CLAUDE.md`: run that. `cargo check` skips test targets, and DB tests run
  on in-process pglet while the Postgres-only ones are
  `#[ignore = "postgres-only: …"]`: a green `cargo test` hasn't run those
  (the Postgres leg sets `FUZ_TEST_POSTGRES_URL` and passes
  `--include-ignored`).
- **No `unsafe`** outside a dedicated boundary crate. **No `unwrap`,
  `expect`, or `panic!`** in production code without
  `#[expect(clippy::…, reason = "…")]`.
- **Errors** are `thiserror` enums with the cause in `#[source]`. The binary
  prints the whole chain and returns an `ExitCode`: by default `2` when the
  caller must fix something local, `1` otherwise. `fuz`, `fuzi`, `zap`, and
  `tsv` depart from that; read a tool's table before touching its exits.
- **A shipped CLI** parses with argh through an exit-code-correct wrapper,
  never `argh::from_env()`. A new command whose effect is hard to undo is a
  dry run until `--wetrun`. One developed under another name never writes
  its own name as a literal, and config that points at a tool is named for
  the role, not a development binary's name.
- **Closed sets are enums**, input structs deny unknown fields, and
  impossible states don't compile.
- **DI** is a concrete `*Options` struct by default (no `*Deps` suffix in
  Rust), with enum dispatch before trait objects.
- **Names** follow ordinary Rust style, except identifiers that mirror a TS
  twin or the wire.
- **Don't re-roll** a file, process, or home-directory primitive. `fuz_sys`
  has it, hardened; a workspace that doesn't depend on `fuz_sys` mirrors its
  shape without adding the dep.

Read by task:

- ./references/rust-patterns.md — any Rust work: workspace setup, the gate,
  lints, release profile, errors, shutdown, type modeling, the DI ladder,
  testing, CLI and exit codes, system safety (state files, bounded reads,
  the kernel box, config eval), logging
- ./references/rust-spine.md — writing or changing a server on the spine:
  the `run_app` shape, the server toolkit, the `testing_*` sibling binary,
  env and browser gates, rate limiters, upkeep, actions and the JSON-RPC
  envelope, realtime, migrations, a CLI's daemon lifecycle, `check-release`
- ./references/db-patterns.md — any SQL: query modules, `*_COLUMNS`
  projections, `col!` decode, the drift guard, locks and order (TS and Rust)
- ./references/twin-impl.md — anything with a TS twin, and any hash,
  token, or secret format: naming parity, the cross-backend harness, request
  input, wire shapes, serde boundary conformance, digests
- ./references/test-strategy.md — deciding what a test is judged against,
  or whether a check can be trusted: what a green run ran, oracles, mutation
  checks (planted in a copy), kept faults, retiring a test
- ./references/holds.md — turning a written rule into a type, a lint, a
  census, or an audit: the forms, how each fails, how to add one
- ./references/rust-perf.md — a performance claim or hot path: measuring and
  gating against a base, stores and arenas, hot-path idioms, locks
- ./references/wasm-patterns.md — WASM, N-API, and C FFI binding crates and
  their npm packaging: the generated entries, the package's checks after a
  build, the publish script
- ./references/rust-dependencies.md — before adding or choosing a crate, or
  extracting a shared one: the allowlist, manifest conventions,
  isolate-by-crate
