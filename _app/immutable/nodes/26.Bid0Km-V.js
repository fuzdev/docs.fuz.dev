import{$ as e,C as t,F as n,J as r,N as i,P as a,R as o,U as s,X as c,_t as l,ct as u,d,dt as f,ft as p,g as m,ht as h,it as g,k as _,mt as v,nt as y,rt as b,tt as x,x as S}from"../chunks/BACvywdb.js";import{t as C}from"../chunks/CqwOFnF0.js";import"../chunks/I43VcF-0.js";import{t as w}from"../chunks/rwmeHnXE.js";import{f as T,g as E,h as D,u as O,y as k}from"../chunks/DoS0Pljy.js";import{t as A}from"../chunks/P4KGtBr1.js";var j=Object.assign({"/skills/fuz-stack/SKILL.md":"---\nname: fuz-stack\ndescription: Coding conventions for the @fuzdev ecosystem's TypeScript, Svelte 5, and Rust projects — naming, file organization, testing, styling, documentation, and tooling. Use when writing or reviewing code in any @fuzdev project: gro tasks and gen files, fuz_css styling, fuz_schema schemas, tests and fixtures, TSDoc, mdz and docs prose, Svelte 5 runes, dependency injection, SQL, and the Rust workspaces (cargo and clippy, errors, CLIs, servers on the spine crates, WASM and native bindings).\nlicense: 0BSD\nmetadata:\n  author: ryanatkn\n  version: 0.1.0\n---\n\n# Fuz stack conventions\n\n> **Pre-alpha**: conventions are still moving. When code or a project's\n> `CLAUDE.md` conflicts with this skill, the code is ground truth.\n>\n> **À la carte**: each project adopts what serves it.\n>\n> **Skip for**: planning/lore-only edits, third-party code review, simple git\n> or shell operations.\n\n**Read by language**: §Shared rules, then §TypeScript and Svelte or §Rust\nCrates. Each part is the rules that most often go wrong, then references to\nread by task. The references own conventions, patterns, and traps; each repo's\n`CLAUDE.md` owns its map: the gate, where things are, and the rules no one file\nstates.\n\n## Shared rules\n\n- **snake_case across TS, Rust, and SQL**, so one identifier names the same\n  thing in every layer (`query_session_get_valid`, `keyed_hash`) with no\n  renaming at a boundary.\n- **Schemas are the source of truth for data**: shape, type, defaults, and\n  validation come from one definition.\n- **No backwards compatibility.** Rename or delete in place and update every\n  caller. No deprecated stubs, shims, or compat aliases. A published package\n  records a consumer-visible change in a changeset (`gro changeset`): a break\n  bumps `minor` while the version is below 1.0, and anything else `patch`.\n- **A new dependency needs approval**, and so does a new package or crate.\n  Prefer the allowlists in ./references/npm-dependencies.md and\n  ./references/rust-dependencies.md. Upgrades are the maintainer's,\n  `gro upgrade` included. Removing a dependency nothing uses is\n  pre-authorized.\n- **Versions, publishing, and deploys are the maintainer's.** Don't run\n  `gro publish`, `gro deploy`, or `gro release`.\n- **Pushing is the maintainer's call.** A push to a public repo publishes\n  at once, so commit, stop, and say what is unpushed. Push when asked, or\n  when the work needs CI's result.\n- **Access starts closed and is opened on purpose.** The rule for new code in\n  servers and their UX. The app's code offers what can be opened, an admin\n  opens it in the app, and environment config only describes and protects the\n  host. A new account gets no role. Write the open case out: a missing field,\n  an empty list, or `None` never means open. Record who opened what, and have a\n  closed page say who can open it, unless that tells a stranger something. Add\n  a control when a use asks for it.\n- **`// TODO` comments are welcome**, not debt to hide. `// TODO @many` marks\n  one that applies in several places. A planning doc that spans sessions\n  lives outside the repo, in whatever planning layer the workspace has:\n  `gro check` refuses a `TODO*.md` at a repo's root on CI.\n- **A claim about what JS, HTML, or CSS does cites the spec**, read from an\n  upstream clone whose age you checked, and says whether it follows an\n  editor's draft or a published version. Which spec answers what, and how to\n  search each: ./references/web-specs.md.\n\n## Packages\n\n**Dependency order**:\n`fuz_schema → fuz_util → gro, fuz_css → fuz_code, mdz → fuz_ui → fuz_app → apps`.\n\n| Package          | What it is                                                               |\n| ---------------- | ------------------------------------------------------------------------ |\n| `fuz_schema`     | the stack's schema library                                               |\n| `fuz_util`       | foundation utilities, with no `dependencies` of its own                  |\n| `gro`            | toolchain (tasks, gen, check, format) and JS runtime on V8               |\n| `fuz_css`        | semantic-first CSS framework and design system                           |\n| `fuz_code`       | syntax highlighting                                                      |\n| `mdz`            | small and strict markdown dialect: parser, renderer, Svelte preprocessor |\n| `fuz_ui`         | Svelte 5 components, theming, the docs system                            |\n| `fuz_app`        | the TS backend spine: auth, sessions, DB, actions, realtime              |\n| `svelte-docinfo` | static analysis of TS and Svelte, behind the API docs                    |\n| `tsv`            | formatter and parser for TS, Svelte, and CSS (Rust)                      |\n\nfuz_app's Rust twin is the spine crates in the `fuz` repo; servers such as\nzzz's and fuz_forge's are built on those. fuz_app's cross-backend suites hold\nthe two to one wire contract, so a wire-visible change to one spine moves the\nother.\n\n## TypeScript and Svelte\n\n### Naming\n\nFunctions, variables, and `.ts` files are `snake_case`. Types, classes,\ncomponents, and schemas are `PascalCase`. Primitive constants are\n`SCREAMING_SNAKE_CASE`. **Not camelCase.** An external API keeps its own\ncasing (`.map()`, `addEventListener()`). svelte-docinfo follows the wider\nSvelte ecosystem's conventions instead (camelCase, kebab-case files, an index\nbarrel), because that ecosystem is its audience.\n\n```typescript\nexport const git_current_branch_name = async (\n	git: SpawnProgram,\n	options?: SpawnCallOptions\n): Promise<GitBranch> => { ... };\nconst DEFAULT_TIMEOUT = 5000;\nexport const Args = s.object({ ... }); // a schema shares its type's name\nclass DocsLinks {}\n// file: src/lib/DocsLink.svelte\n```\n\nThe name's form is chosen by what disambiguates it in a flat namespace:\n\n| Pattern               | Example                   | When                            |\n| --------------------- | ------------------------- | ------------------------------- |\n| `domain_action`       | `git_push`                | the bare action is ambiguous    |\n| `domain_is_adjective` | `git_workspace_is_clean`  | a boolean in a domain cluster   |\n| `action_domain`       | `escape_js_string`        | the action reads on its own     |\n| `to_target`           | `to_file_path`            | a conversion                    |\n| `create_domain`       | `create_context`          | a factory                       |\n| `query_table_verb`    | `query_session_get_valid` | a SQL query function            |\n\nFollow the file: gro's `git.ts` holds `git_*`, and fuz_util's `string.ts` is\nmostly action-first.\n\n### Flat namespace\n\n**Every exported name is unique across a package's modules.** svelte-docinfo\nchecks it where a project's `vite.config.ts` lists\n`svelte_docinfo({onDuplicates: 'throw'})`: the plugin analyzes the package\nas Vite starts and throws, listing each conflict. That fails the build\n(`gro build`), `gro dev`, and `gro test`, since vitest starts the config's\nplugins before it runs a test, so `gro check` catches a duplicate wherever\nit runs the tests. `gro typecheck` alone doesn't run the check. Resolve one\nby renaming the side that isn't the primary API:\n\n- **The component is primary**: suffix the class `State` (`ThemeState`,\n  `AuthState`, `SidebarState`).\n- **The class is primary** (consumers instantiate it): suffix the component\n  `View` (zzz's `Chat` and `ChatView.svelte`).\n- **The `@nodocs` tag removes an export from the check and from the docs.**\n  It is right for the `task`, `Args`, and `gen` exports that every task and\n  genfile shares, and wrong for anything a consumer imports.\n\n### Files\n\n- **`src/lib/`** is exportable code, **`src/routes/`** is the SvelteKit app,\n  and **`src/test/`** is every test, mirroring `lib/`. Tests are never\n  beside the source.\n- **No barrels.** Import each module by its path\n  (`@fuzdev/fuz_app/env/load.ts`, `@fuzdev/gro/task.ts`); package `exports`\n  are wildcards. The exceptions are gro's bare `@fuzdev/gro` entry, which\n  re-exports the task, gen, plugin, and config types and `TaskError`, and\n  svelte-docinfo's index.\n- **No re-exports.** A symbol has one module, and callers import it from\n  there. The exceptions are modules whose job is to aggregate or wrap: a\n  module of action specs that fuz_app's codegen reads as one namespace\n  (`action_specs.ts`), and a hand-written entry over generated output that\n  can't be imported directly (wasm-pack's `pkg/`).\n- **Most repos keep `src/lib` flat** and cluster by filename prefix\n  (`git.ts`, `sveltekit_shim_*.ts`), zzz included. **fuz_app, fuz_forge, and\n  cord group files into subdirectories** (fuz_app's `lib/auth/`, `lib/db/`),\n  which become part of the import path and which the tests mirror. Follow\n  the repo, and don't open a subdirectory for a file or two.\n- **A domain's files split by role**: `account_schema.ts`,\n  `account_queries.ts`, `account_routes.ts`.\n\n### Code style\n\n- **Formatting is `gro format`'s** (tsv). Don't hand-format.\n- **An import names the real file**: `./bar.ts`, `./Foo.svelte`, never `.js`\n  for a `.ts` file. `src/lib` imports relatively. Outside it, `#lib/*` and\n  `#routes/*` reach into those trees and a file in the same directory is\n  imported relatively. Another package is `@fuzdev/pkg/foo.ts`. Rules and\n  reasons: ./references/path-references.md §Import specifiers.\n\n### The gate\n\n```bash\ngro check       # typecheck, test, gen --check, format --check; run it before calling work done\ngro typecheck   # svelte-check or tsc\ngro test        # vitest; `gro test foo` filters\ngro gen         # run the .gen.* files; `gro gen --check` fails on drift\ngro format      # tsv; `gro format --check` verifies\ngro lint        # eslint; CI's job\ngro sync        # svelte-kit sync, package.json exports, gen; run when check says they drifted\n```\n\n- **Run `gro` directly, never through `npx`.** gro runs the commands above\n  itself, in a kernel box, and hands what it doesn't run, such as `dev`,\n  `build`, and a project task the project's `gro.policy.json` doesn't list,\n  to the Node gro the project installed.\n- **`gro check` writes no source**, though its typecheck syncs SvelteKit's\n  generated files. It also checks that the install matches the lockfile and\n  that `package.json` is current, failing with the fix.\n  `gro check --install` installs first.\n- **Don't lint unless asked.** CI and `gro publish` run it; fix what CI's\n  lint reports.\n- **`gro check` runs the tests only when vitest is a declared dependency**,\n  or when args are forwarded to them. Without either it skips them when\n  there are no test files and fails naming them when there are.\n- **A name is a builtin; a project task runs by path**:\n  `gro task src/lib/foo.task.ts`. `gro` lists the builtins.\n- **Read the gate's exit code.** Don't pipe it through a filter and then\n  commit.\n\n### The rules by topic\n\n- **Styling** — fuz_css styles semantic HTML, and block elements space\n  themselves. The default is the baseline: name the gap before adding a\n  class or a `<style>` block. Work down the ladder (element, built-in\n  convention, composite, token or keyword class, literal class, `<style>`)\n  and never hardcode a spacing or color value. Local classes are\n  `kebab-case` and never take a fuz_css class name.\n- **Svelte** — runes only. An effect is the last resort, after `$derived`,\n  `{@attach}`, and an event handler. Shared state is a class with rune\n  fields, shared through `create_context` from\n  `@fuzdev/fuz_ui/context_helpers.ts`, never module-level runes.\n- **Schemas** — `@fuzdev/fuz_schema` is the one schema library. `s.object`\n  rejects unknown keys and is the default. A schema and its type share a\n  PascalCase name. `s.parse` at a boundary, which returns a result for\n  invalid input where Zod's throws; `s.parse_or_throw` for an invariant;\n  `s.with_default_fn` for a mutable default.\n- **Dependency injection** — side effects are small `*Deps` interfaces taken\n  as parameters and composed bottom-up; data is `*Options`. A function that\n  spawns takes each program as a handle, and one that works in a directory\n  takes a handle on it. A root (a server entry, a task) is thin, with its\n  body in a function that takes deps. Tests pass plain objects; a module\n  mock is a tripwire for a module the test must never reach, or a stand-in\n  for a framework module or a build-time flag (`$app/state`, `esm-env`),\n  never a seam.\n  In the browser, DI is Svelte context.\n- **Results and errors** — `Result` from `@fuzdev/fuz_util/result.ts` for a\n  failure the caller handles, an exception for a bug. `to_error_message(e)`\n  for a caught `unknown`.\n- **Tests** — `assert` from vitest (it narrows), `test()` not `it()`, files\n  split by aspect (`module.aspect.test.ts`), any test with a database named\n  `.db.test.ts`. Fixture `expected.json` files are generated, never\n  hand-edited.\n- **SQL** — one module per table, new functions named `query_<table>_<verb>`\n  taking `QueryDeps`, and every read projected through the table's `*_COLUMNS`\n  const, never `SELECT *`. A query never opens its own transaction, and\n  locks are taken in the one order the reference gives.\n- **TSDoc** — for the caller: keep a line only if a caller would get\n  something wrong without it. Say what brings each outcome, a throw included.\n  No comment that only expands the name, no fact said twice, one claim to a\n  sentence, and a first sentence that stands alone.\n  Check every claim against the code, old ones too. Backtick every\n  identifier; on API pages they become links. A URL is bare or a markdown\n  link, never `{@link}`. `@param name - description`,\n  `@throws ErrorType description`, `@mutates target - description`.\n- **Docs prose** — a bare `./` or `../` path is a promise that it resolves on\n  disk and renders as a link; backtick an illustrative one. A module is its\n  backticked `src/lib`-relative path. mdz is not GFM: single `*` is literal,\n  emphasis needs word boundaries, and `snake_case` survives.\n- **Tasks and gen** — a task's `Args` is a fuz_schema schema. Generated\n  files are committed. Grant flags go right after `task`:\n  `gro task --allow-read=.. src/lib/foo.task.ts`. A task the policy file\n  lists, a genfile, and `gro.config.ts` run in gro's box, where a `node:`\n  import fails: reach files and the environment through gro's host modules\n  (`@fuzdev/gro/fs.ts`, `env.ts`).\n\n### Read by task\n\n- ./references/svelte-patterns.md — components and state classes: state and\n  deriveds, contexts, snippets, effects, attachments, props, events\n- ./references/css-patterns.md — any styling: the defaults, the ladder,\n  tokens, intent colors and contrast, class rules and traps, extraction,\n  component CSS, themes and sections\n- ./references/fuz-schema.md — defining or parsing a schema: strictness,\n  brands, defaults, composing, unions, metadata, exported schemas\n- ./references/fuz-util.md — `Result`, errors, `Logger`, timings,\n  concurrency, DAGs, nominal types\n- ./references/dependency-injection.md — anything with side effects:\n  `*Deps` and `*Options`, layers, programs, directories, roots, fakes, traps\n- ./references/testing-patterns.md — writing or splitting tests: layout,\n  the quiet logger, assertions, the suites fuz_app ships, DB and\n  cross-backend tests, pinning a change, fixtures, test doubles\n- ./references/test-strategy.md — deciding what a test is judged against,\n  or whether a check can be trusted: what a green run ran, oracles, mutation\n  checks (planted in a copy), kept faults, retiring a test\n- ./references/holds.md — turning a written rule into a type, a lint, a\n  census, or a gate: the forms, how each fails, how to add one\n- ./references/db-patterns.md — any SQL: query modules, `*_COLUMNS`\n  projections, the drift guard, locks and order (TS and Rust)\n- ./references/twin-impl.md — anything with a Rust twin, and any hash, token,\n  or secret format: naming parity, the cross-backend harness, request input,\n  wire shapes, digests\n- ./references/tsdoc-comments.md — writing doc comments: what earns a line,\n  what to cut, where other text goes, tag forms, links, drift\n- ./references/tsdoc-review.md — revising or reviewing doc comments that\n  exist, and the ones the API docs lose without a warning\n- ./references/path-references.md — paths in docs and comments, import\n  specifiers in source, and case-sensitive path patterns\n- ./references/mdz.md — writing mdz content (paths, fences, and wrapped\n  lines have traps) or wiring its renderer\n- ./references/documentation-system.md — setting up or changing a docs site:\n  the pipeline, tomes, the library context, code examples\n- ./references/task-patterns.md — writing or invoking a gro task: names and\n  paths, a task a package ships, the policy file and grant flags, `Args`,\n  `invoke_task`, forwarding, errors; `gro.config.ts` and genfiles on gro's\n  host modules\n- ./references/code-generation.md — writing a `.gen.*` file: the `gen`\n  export, what it returns (JSON included), `inputs`, a gen a package ships\n- ./references/npm-dependencies.md — before adding a package, or choosing\n  between peer, dependency, and dev\n\n## Rust Crates\n\nFor every Rust workspace of the stack. Each crate's rustdoc owns its\ninvariants: read it before changing a call.\n\nThe essentials, each expanded in ./references/rust-patterns.md:\n\n- **Gate**: `cargo fmt --all --check` (by `-p` package where path deps\n  reach a sibling checkout, which `--all` would reformat),\n  `cargo clippy --locked --workspace --all-targets -- -D warnings`,\n  `cargo test --locked --workspace`, `cargo doc` with warnings denied, and\n  `cargo xtask check-release` where the workspace has it. A repo that wraps\n  or extends these (tsv, pglet, blake3, gro) names its gate in its\n  `CLAUDE.md`: run that. `cargo check` skips test targets, and DB tests run\n  on in-process pglet while the Postgres-only ones are\n  `#[ignore = \"postgres-only: …\"]`: a green `cargo test` hasn't run those\n  (the Postgres leg sets `FUZ_TEST_POSTGRES_URL` and passes\n  `--include-ignored`).\n- **No `unsafe`** outside a dedicated boundary crate. **No `unwrap`,\n  `expect`, or `panic!`** in production code without\n  `#[expect(clippy::…, reason = \"…\")]`.\n- **Errors** are `thiserror` enums with the cause in `#[source]`. The binary\n  prints the whole chain and returns an `ExitCode`: by default `2` when the\n  caller must fix something local, `1` otherwise. `fuz`, `fuzi`, `zap`, and\n  `tsv` depart from that; read a tool's table before touching its exits.\n- **A shipped CLI** parses with argh through an exit-code-correct wrapper,\n  never `argh::from_env()`. A new command whose effect is hard to undo is a\n  dry run until `--wetrun`. One developed under another name never writes\n  its own name as a literal, and config that points at a tool is named for\n  the role, not a development binary's name.\n- **Closed sets are enums**, input structs deny unknown fields, and\n  impossible states don't compile.\n- **DI** is a concrete `*Options` struct by default (no `*Deps` suffix in\n  Rust), with enum dispatch before trait objects.\n- **Names** follow ordinary Rust style, except identifiers that mirror a TS\n  twin or the wire.\n- **Don't re-roll** a file, process, or home-directory primitive. `fuz_sys`\n  has it, hardened; a workspace that doesn't depend on `fuz_sys` mirrors its\n  shape without adding the dep.\n\nRead by task:\n\n- ./references/rust-patterns.md — any Rust work: workspace setup, the gate,\n  lints, release profile, errors, shutdown, type modeling, the DI ladder,\n  testing, CLI and exit codes, system safety (state files, bounded reads,\n  the kernel box, config eval), logging\n- ./references/rust-spine.md — writing or changing a server on the spine:\n  the `run_app` shape, the server toolkit, the `testing_*` sibling binary,\n  env and browser gates, rate limiters, upkeep, actions and the JSON-RPC\n  envelope, realtime, migrations, a CLI's daemon lifecycle, `check-release`\n- ./references/db-patterns.md — any SQL: query modules, `*_COLUMNS`\n  projections, `col!` decode, the drift guard, locks and order (TS and Rust)\n- ./references/twin-impl.md — anything with a TS twin, and any hash,\n  token, or secret format: naming parity, the cross-backend harness, request\n  input, wire shapes, serde boundary conformance, digests\n- ./references/test-strategy.md — deciding what a test is judged against,\n  or whether a check can be trusted: what a green run ran, oracles, mutation\n  checks (planted in a copy), kept faults, retiring a test\n- ./references/holds.md — turning a written rule into a type, a lint, a\n  census, or an audit: the forms, how each fails, how to add one\n- ./references/rust-perf.md — a performance claim or hot path: measuring and\n  gating against a base, stores and arenas, hot-path idioms, locks\n- ./references/wasm-patterns.md — WASM, N-API, and C FFI binding crates and\n  their npm packaging: the generated entries, the package's checks after a\n  build, the publish script\n- ./references/rust-dependencies.md — before adding or choosing a crate, or\n  extracting a shared one: the allowlist, manifest conventions,\n  isolate-by-crate\n","/skills/fuz-stack/references/code-generation.md":"---\ndescription: Gro gen — .gen.* files, the gen export, inputs, where codegen is used\n---\n\n# Code Generation\n\nA `.gen.*` file produces a source file. The output is committed beside it and\nnever edited by hand: the next `gro gen` overwrites it, and `gro gen --check`,\na step of `gro check`, fails when the two have drifted. Most repos have few\ngenfiles or none: fuz_css's utility classes and the API docs metadata come\nfrom Vite plugins (`virtual:fuz.css`, `virtual:svelte-docinfo`), not from\ngen. gro's own `src/docs/gen.md` has the full mechanics.\n\n## Naming\n\nDrop the `.gen.` segment to get the output: `foo.gen.ts` writes `foo.ts`,\n`theme.gen.css.ts` writes `theme.css`, `README.gen.md.ts` writes `README.md`.\nThe source is always `.ts`. One `.gen.` segment, with at most one extension\nbetween it and the `.ts`.\n\n## The `gen` export\n\n`gen` is a function from a `GenContext` to the output, or a\n`{generate, inputs?}` object, typed `Gen` (from `@fuzdev/gro/gen.ts`, or the\nbare `@fuzdev/gro` entry this file uses).\n\n```typescript\n// fuz_code src/lib/highlight_priorities.gen.ts (abridged, its output simplified)\nimport type { Gen } from '@fuzdev/gro';\nimport { fs } from '@fuzdev/gro/fs.ts';\n\nconst theme_css_path = 'src/lib/theme_highlight.css';\n\n/** @nodocs */\nexport const gen: Gen = {\n	inputs: { files: [theme_css_path] },\n	generate: async ({ origin_path }) => {\n		const css_content = await fs.project.read_text(theme_css_path);\n		const highlight_priorities: Record<string, number> = {};\n		// … one entry per `::highlight()` rule in `css_content`\n		return `\n			// generated by ${origin_path} - DO NOT EDIT OR RISK LOST DATA\n\n			export const highlight_priorities = ${JSON.stringify(highlight_priorities)} as const;\n		`;\n	}\n};\n```\n\n- **A `@nodocs` doc comment on `gen`**, for the reason tasks carry it\n  (./task-patterns.md): every genfile exports the same name.\n- **Put `origin_path` in the generated-by banner**, so the output names its\n  source.\n- **The result** is a `string` (one file at the default name),\n  `{content, filename?, format?}` (`filename` relative to the genfile or\n  absolute; `format: false` skips the formatter), an array of those for\n  several files, or `null` to write nothing. gro formats no JSON output, so\n  return it formatted: `JSON.stringify(value, null, '\\t') + '\\n'`. An output\n  must resolve inside the project, and two genfiles writing one path fail the\n  run.\n- **The context** has `origin_id` (the genfile's absolute path),\n  `origin_path` (the same from the project root), `config`, `log`, and\n  `timings`. It has no `invoke_task`: a task that needs generated output\n  invokes `gen`, not the reverse. Its `svelte_config` loads only on the Node\n  gro, and reading it on gro fails the run.\n- **A genfile is a composition root**: it may import gro's host modules, and\n  no `node:` one, which fails on gro (./task-patterns.md §The config and\n  genfiles).\n- **A genfile reads only its own project.** On gro it is granted nothing\n  beside it, and CI checks for drift with no sibling checked out. Data from\n  another repo arrives as a committed copy, written by a task or script run\n  where the sibling is checked out, and the genfile reads that copy.\n\n## Inputs\n\nIn `gro dev` a genfile reruns when it or a module it imports changes.\n**Declare every other file it reads as `inputs`**, or the output goes stale\nuntil the next `gro gen`:\n\n- `inputs` is an object with `files` (exact paths), `patterns`\n  (gitignore-style, anchored at the project root: `*.json` at any depth,\n  `/package.json` only at the root, no `./` prefix), or both.\n- `'all'` for a gen that reads the whole tree, such as a snapshot of every\n  class a library defines.\n- Only changes under the watched directory (default `src/`) trigger a rerun,\n  and a deletion never does. `gro dev` reads a genfile's `inputs` once, so\n  an edit to them applies on restart. `gro gen` and `gro gen --check` always\n  run every genfile.\n\n## Where it is used\n\n- **Action codegen** is the commonest: an app reads its action specs and\n  emits typed method enums, metatypes, and handler interfaces through\n  fuz_app's `actions/action_codegen.ts` (zzz, fuz_forge, cord).\n- **A gen a package ships** is a `create_*_gen` factory the project's genfile\n  calls, as a packaged task is (./task-patterns.md §Names and paths). A\n  package can't import the project's modules, and on gro isn't granted `fs`\n  unless the policy file accepts it, so the genfile imports both and hands\n  the factory the project's data and a read-only handle. fuz_blog's writes a\n  blog's feed and its redirect route:\n\n  ```typescript\n  // src/routes/blog.gen.ts\n  import { fs } from '@fuzdev/gro/fs.ts';\n  import { create_blog_gen } from '@fuzdev/fuz_blog/blog_gen.ts';\n\n  import { blogs } from './blogs.ts';\n\n  /** @nodocs */\n  export const gen = create_blog_gen({ project: fs.project.readonly(), blogs });\n  ```\n- **A route tree from content**: docs.fuz.dev's `skill_docs.gen.ts` returns a\n  manifest, a typed route resolver, a data file per skill, and the\n  `+page.svelte` routes from one gen.\n- **A data file** (`foo.gen.json.ts`) computed from other files in the\n  repo, with those files as its `inputs`.\n- **A task registry** that types `invoke_task` for a project's own tasks (see\n  ./task-patterns.md).\n","/skills/fuz-stack/references/css-patterns.md":"---\ndescription: fuz_css styling — default-reliance, the styling ladder, tokens and contrast, class rules, extraction, component CSS, themes and sections\n---\n\n# CSS Patterns\n\nfuz_css is three parts: **semantic styles** (classless element defaults),\n**style variables** (design tokens as CSS custom properties), and **utility\nclasses** generated per project from the classes it uses. This page is how to\nstyle with it and what goes wrong. The catalogs (every element default,\nvariable family, class, modifier, and plugin option) are on fuz_css's\n[docs site](https://css.fuz.dev/docs).\n\n## Default styling is the baseline\n\n**The most common mistake is styling what fuz_css already styles.** Headings\nare tiered, form controls share sizing and states, and **block elements space\nthemselves**: `p`, the lists, `table`, `form`, `pre`, `blockquote`, `aside`,\nand the other flow blocks each get\n`margin-bottom: var(--flow_margin, var(--space_lg))` unless `:last-child` or\n`.unstyled`, and headings and `section` take multiples of it.\n\n```svelte\n<!-- BAD: headings and paragraphs already carry flow margin -->\n<h2 class=\"mb_md\">{title}</h2><p class=\"mb_md\">{body}</p>\n<!-- GOOD -->\n<h2>{title}</h2><p>{body}</p>\n```\n\nBefore adding a class or a `<style>` block, name the gap in the defaults it\ncloses. The usual gaps are layout (flex rows and columns, grids), a tone\n(`intent_negative` on a destructive button), and behavior specific to the\ncomponent.\n\n- **A vertical stack of flow elements needs no class**, and no flex column\n  written in `<style>` either. `column` is layout: a gap stack of cards,\n  controls, or fields, or a child that fills the rest. Around headings and\n  prose it replaces their rhythm with the one gap.\n- **`row`, `row_wrap`, and `column` zero their direct children's margins**,\n  so a `gap_*` class is their whole spacing. A margin class on a child\n  (`mb_lg`) still applies, and a `legend` keeps its margin.\n- **`box` and `fieldset` are flex columns that keep flow margins.** A `gap_*`\n  on either is added to each child's margin, and a heading's top margin\n  doesn't collapse into the margin above it.\n- **A list laid out as a stack takes `unstyled`**, which drops its markers,\n  indent, and item margins: `<ul class=\"unstyled column gap_xs\">`. Resetting\n  the list's own `list-style`, `padding`, and `margin` leaves the item\n  margins in place.\n- **An `h2` to `h6` that is the first child of a padded box** (`.panel`,\n  `.pane`, `aside`, `li`, `blockquote`, `fieldset`, `dialog`, a table cell)\n  drops its top margin.\n- **Density is one class.** `sized_xs` to `sized_xl` on a container rescale\n  `--font_size`, `--input_height`, `--icon_size`, padding, and\n  `--flow_margin` for the subtree, so a `sized_sm` panel gets tighter\n  controls, icons, and rhythm together. Headings and prose keep their sizes.\n  `sized_md` resets inside a sized parent.\n- **Elements that replace a class someone would write**: `<aside>` is a\n  bordered, tinted callout, `<small>` is at most `--font_size_sm` (in a\n  heading, a step below the heading), a `.title` inside a `<label>` is the\n  field's label, and a button or form control inside a `<p>` goes inline on\n  its own.\n- **Any class or unlayered style overrides a default**, whatever the import\n  order: the defaults are low-specificity `:where()` selectors in the lowest\n  cascade layer. Two `!important` declarations hold against a theme, a\n  class, and an unlayered style, even one marked `!important`: `[hidden]`'s\n  `display: none`, and the `prefers-reduced-motion` reset of the `duration_*`\n  tokens on the root and on sections (an element that still needs motion sets\n  the token on itself).\n\n## The styling ladder\n\nStop at the first rung that suffices:\n\n1. **Semantic HTML**: the right element, no class.\n2. **Built-in conventions**: `.selected`, `.intent_negative`, `.unstyled`,\n   and the ARIA states (§Built-in conventions).\n3. **Composite classes**: `row`, `column`, `box`, `panel`, `chip`.\n4. **Token and keyword classes**: `p_md`, `gap_lg`, `color_a_60`, `flex`.\n5. **Literal classes**: `justify-content:space-between`, `width:100%`.\n6. **A `<style>` block** with design tokens.\n\nRungs 3 to 5 are one tier and mix freely on an element.\n\n- **Never hardcode a spacing or color value**, in a class or in `<style>`.\n- **A composite only when one matches exactly** (`row` over\n  `flex align-items:center`).\n- **A token, keyword, or literal class beats a composite on the same\n  property**, modified or not: composites render in a lower sublayer.\n- **The ladder is for authoring, not for rewriting.** Moving styling up\n  (`<div class=\"callout\">` to `<aside>`) is good. Turning a working `<style>`\n  block into a long class string is churn: hover, focus, and active state\n  machines, animations, `@media` layout, parent-child and sibling selectors,\n  and positioning stay in `<style>`. A value computed at runtime is a\n  `style:` directive (§Components).\n\n## Built-in conventions\n\nThe classes the semantic styles recognize:\n\n| Class                      | Applies to                                       | Effect                                                         |\n| -------------------------- | ------------------------------------------------ | -------------------------------------------------------------- |\n| `.selected`                | `button`, `a`, `label`, `.menuitem`, `.selectable` | selected look, and `cursor: default` on all but a bare `a` |\n| `.deselectable`            | a selected `button`, `.selectable`, `.menuitem`  | keeps the selected element interactive                         |\n| `.disabled`                | `label`                                          | muted, default cursor                                          |\n| `.intent_accent`, `_positive`, `_negative`, `_caution`, `_info` | `button`, `.chip`, any other element's text but a form field's | the color of a meaning, which follows the theme |\n| `.palette_a` to `.palette_j` | `button`, `.chip`                              | a hue that carries no meaning                                  |\n| `.inline`                  | `button`, `input`, `select`, `textarea`, `code`  | inline-block inside text                                       |\n| `.unstyled`                | most elements                                    | drops the opinionated styling, keeps the normalization         |\n\n**ARIA states are styled too, and are the accessible form**: `aria-pressed`\ngives a button the selected look, `aria-current` marks the current link,\nand `aria-disabled` and `aria-invalid` have their states. Prefer them where\nthe attribute is true of the element.\n\n## Tokens\n\n- **`text_*` and `shade_*` first.** They are the opaque, scheme-adaptive\n  scales for text and surfaces. `ink_*` and `paper_*` are alpha overlays that\n  accumulate when nested; they are variables only, reached through a literal\n  (`background-color:var(--ink_10)`). `bg_*` classes are always opaque.\n- **An intent when the color carries meaning, a palette letter when it is\n  only a color.** As tokens: `positive_60`, `bg_caution_10`,\n  `border_negative_50`. On a button or chip: `intent_negative`, not\n  `palette_c`, so a theme that moves the negative hue moves the control too.\n- **Scales run from the background outward**: stop `00` is nearest the\n  ground, `50` the base, `100` the highest contrast, in both color schemes.\n- **Muted text is `text_50`, the lowest stop that holds AA** (4.5:1), on the\n  page and on one surface above it: a `.panel`, inline `code`, `shade_10`. On\n  a surface inside a surface it takes `text_60`. `text_40` is for disabled\n  text, and the stops below it are for marks nobody has to read.\n- **Colored text takes stop 60; 50 is for marks.** A palette or intent color\n  at 50 falls under AA against the page in light themes, and 60 passes, on a\n  panel inside a panel too, so an error message is `negative_60` (the color\n  `intent_negative` gives an element's text), not `color_c_50`. Icons, status\n  dots, borders, and fills need only 3:1 and can stay at 50.\n- **fuz_css solves both of those stops from the theme's ground**, so they hold\n  with no setting in most themes. A theme can still miss: a text color, a\n  stop, or `--panel_fill` it sets itself, a chroma scale above 1, a strong\n  `--neutral_chroma`, or a ground near mid lightness. `gate_theme` measures\n  it.\n- **Many token classes also set a custom property that descendants read**:\n  `font_size_lg` sets `--font_size`, `color_a_60` sets `--text_color`,\n  `border_color_30` sets `--border_color`, `outline_a_50` sets\n  `--outline_color` (focus rings follow it).\n- **Never hand-write a `rem` font size.** fuz_css sets a 62.5% root, so\n  `0.85rem` is 8.5px. Every `rem` in a rule scales that way (`16rem` is\n  160px), but a `@media` query's `rem` is the browser's 16px, since units\n  there resolve against initial values (mediaqueries-4 `#units`, editor's\n  draft). Use tokens, and when a hand-written length is unavoidable pick the\n  unit knowing which it gets.\n- **A width cap is a distance class**: `width_atmost_md` is `width: 100%`\n  with a `max-width` from the distance scale. Space-scale sizes and offsets\n  are literals (`width:var(--space_md)`).\n\n## Classes\n\n**A class name exists only when it earns its place**: it is token-backed\n(`p_md`, `color_a_60`), it completes a token family's steps (`gap_0`,\n`mx_auto`), it bundles declarations (a composite: `row`, `ellipsis`), or it\nis a CSS value keyword that reads as one property on its own (`flex`, `sticky`,\n`italic`). A keyword with no single reading (`center`, `nowrap`, `none`)\nis a literal (`align-items:center`), and so is any other single declaration:\n`flex:1`, `width:100%`, `border-radius:50%`. Don't coin a name for one\ndeclaration; `hidden` is the one exception fuz_css makes. A name fuz_css\ndoesn't define, a Tailwind name (`items-center`) included, generates\nnothing, silently.\n\n### Composites\n\n- **Layout**: `row` (flex row, items centered), `row_wrap`, `column` (flex\n  column), `box` (flex column, centered both ways). `flex` alone is only\n  `display: flex`.\n- **Surfaces and controls**: `panel` (tinted, embedded container), `pane`\n  (opaque, floating container), `chip`, `plain` (a control with a\n  transparent border whose fill and shadow show only on hover),\n  `icon_button`, `ellipsis`, `sr_only`. The rest are in fuz_css's\n  [classes docs](https://css.fuz.dev/docs/classes).\n- **Composites with rulesets already include their states.** `hover:` on\n  `clickable`, `selectable`, `menuitem`, or `plain` is redundant.\n\n### `hidden`\n\n`hidden` is `display: none` as a class, for the modifiers the attribute can't\ntake (`max-md:hidden`, `print:hidden`). Hiding by state is the `hidden`\nattribute's job (`hidden={!open}`), and the attribute beats every class. The\nclass beats a display class beside it (`flex hidden` hides) and loses to a\n`display` set in the component's `<style>`.\n\n```svelte\n<nav class=\"max-md:hidden row\"> <!-- hidden below md, a row from md up -->\n<nav class=\"hidden md:flex\"> <!-- hidden until md, then flex -->\n```\n\n**Trap**: `hidden md:row` stays hidden at every width. `row` is a composite,\nso even modified it loses to `hidden`. Put the modifier on the\nsingle-purpose class: `max-md:hidden row`.\n\n### Literals\n\n`property:value` maps to the declaration. `~` stands for a space, and `calc`\nneeds `~` around `+` and `-`: without it the class still generates, with a\nwarning, as a declaration the browser drops.\n\n```svelte\n<div class=\"margin:0~auto padding:var(--space_sm)~var(--space_lg)\">\n<div class=\"width:calc(100%~-~20px)\">\n```\n\nMore than two or three `~` means a `<style>` block. A custom-property literal\n(`--flow_margin:0`, `--button_shadow:none`) reaches any variable hook an\nelement reads.\n\n### Modifiers\n\nAny class takes prefixes for a breakpoint (`md:`, `max-md:`), a color scheme\n(`dark:`), a state (`hover:`), or a pseudo-element (`before:`), in that\norder, with several states in alphabetical order (`focus:hover:`). A class\nwith its prefixes out of order generates nothing, with a warning. Outside\nfuz_css's own docs, the stack's code uses none: responsive layout is `@media`\nin `<style>`, and states ride on the stateful composites. Reach for a\nmodifier for a one-off (`max-md:hidden`), not as a system.\n\n## Extraction\n\nThe plugin reads classes from the AST: `class=\"…\"`, `class={[…]}`,\n`class={{…}}`, `class:name`, `clsx()` and `cn()` calls, and variables or\nobject keys whose names end in `class`, `classes`, `class_name(s)`, or\n`class_list(s)`. CSS variables are also caught by a `var(--name)` scan, which\nfinds them in props such as `size=\"var(--icon_size_xs)\"`.\n\nA name built at runtime isn't found. Declare it:\n\n```typescript\n// @fuz-classes opacity:50% opacity:75% opacity:100%\n// @fuz-elements button input textarea\n// @fuz-variables shade_40 text_50\n```\n\n- **A `@fuz-*` entry that doesn't resolve is an error with suggestions. An\n  auto-detected name that doesn't resolve is skipped silently** (it may be\n  another framework's), with a warning only if it is shaped like a literal\n  or a modifier, so nothing reports a typo in a plain class name.\n- **A tag chosen at runtime isn't seen**: `{@html}` content and a\n  `<svelte:element>`, which is how mdz renders headings, table cells, and\n  registered elements, so those elements' base styles are left out. A site\n  that renders such markup passes `additional_elements: 'all'` to the plugin\n  (mdz's docs site does) or names the elements with `@fuz-elements`, and\n  declares any classes the markup needs.\n\n## Components\n\nMost components need little or no `<style>`. Where one exists it is short\nand specific to the component, with every value a token.\n\n- **Local classes are `kebab-case`** (`site-header`); fuz_css's own names are\n  `snake_case`.\n- **A local class never takes a fuz_css class name.** Extraction finds\n  classes by name, so a local `.row`, `.panel`, `.chip`, `.block`, `.grid`,\n  `.fixed`, `.bold`, or `.hidden` in markup also gets fuz_css's rule, and\n  `.title`, `.heading`, `.selected`, `.inline`, `.dark`, and `.light` meet\n  the base styles. Kebab case doesn't save `inline-flex` or `line-through`,\n  which are keyword classes.\n- **Conditional classes**: `class:name={cond}` for one toggle, which the\n  shared lint config prefers to a ternary in the class string; an array or\n  object (`class={['card', size, {active}]}`) when composing several.\n- **A component's theming API is its CSS variables.** Set one on an element\n  with `style:--name={value}` and on a component with the shorthand\n  `<PendingAnimation --font_size=\"var(--font_size_xl5)\" />`, since `style:` is\n  invalid on a component tag. The shorthand wraps the component in a\n  `display: contents` element, so its root is that wrapper's only child: it\n  reads as `:last-child` and loses its flow margin, and a parent's `>`\n  selector (the `row` and `column` margin reset) no longer reaches it.\n  Document the variables with `@cssprop`, as fuz_ui's\n  `PendingAnimation.svelte` does.\n- **A scoped selector doesn't reach a child component's root.** A parent's\n  `.list > *` or `.list > .item` matches nothing a child component renders.\n  The compiler warns only when nothing in the parent's own markup matches\n  either, so a list that mixes elements and components fails silently. Pass\n  a class or a variable, or write `.list > :global(*)`.\n- **A parent-driven state crosses a component boundary as a variable the\n  child reads, not `:global`**: fuz_ui's `TomeSectionHeader.svelte` reveals\n  its hashlink with `.tome-section-header:hover { --hashlink_opacity: 1; }`.\n- **A default a class should override goes in `@layer fuz.components`.**\n  fuz_css's utility classes live in `fuz.utilities`, and an unlayered rule\n  beats every layer whatever its specificity (css-cascade-5\n  `#layer-ordering`, editor's draft), so a component's own unlayered\n  `margin: 0` would still win over a caller's `margin:var(--space_xs)`.\n  fuz_css orders `fuz.components` above the reset and below the preference\n  mappings and utilities, and ships nothing in it.\n  A layer's place is fixed where its name first appears, so start the\n  `<style>` with fuz_css's full statement: loaded before fuz_css, a bare\n  `fuz.components` block would land below the reset. Not `fuz.base`: there\n  a default ties with the reset's zero-specificity rules, and sheet load\n  order decides.\n\n  ```css\n  /* fuz_ui PopoverButton.svelte (abridged) */\n  @layer fuz.base, fuz.components, fuz.preferences, fuz.theme, fuz.utilities;\n  @layer fuz.components {\n  	:where(.popover-content) {\n  		margin: 0;\n  		padding: 0;\n  	}\n  }\n  ```\n\n## Setup\n\nfuz_template is the working example, `vite.config.ts` and `app.d.ts` included.\n\n```typescript\n// src/routes/+layout.svelte\nimport 'virtual:fuz.css'; // generated: the base styles, variables, and classes the project uses\nimport '@fuzdev/fuz_code/theme.css'; // a package's own theme, if any\nimport './style.css'; // the project's global styles, if any\n```\n\n- **`src/app.d.ts` declares `virtual:fuz.css`, and must stay a script file**: a\n  top-level `import` or `export` turns its `declare module` into an\n  augmentation. Keep it free of them or use a separate `.d.ts`.\n- **`src/routes/style.css` stays near-empty**: element overrides, app layout\n  variables (sidebar widths), and patterns that recur across the app's\n  components but aren't general enough for fuz_css. Mark a candidate\n  `/* TODO upstream */`.\n\n## Themes and color scheme\n\nThe color scheme follows the OS in plain CSS, and a `dark` or `light` class on\nthe root overrides it. fuz_ui's `ThemeRoot` renders the selected theme and\npersists the theme, scheme, and contrast; a bare `<ThemeRoot>` in the root\nlayout is the whole setup for most apps. An app that ships a single-scheme\ntheme passes `resolve_theme={resolve_theme_stance}`.\n\n**The same `dark` or `light` class on any other element makes a section in that\nscheme**, with its own ground and text color. Put it on a wrapper, not a\n`.panel`; the `dark:` and `light:` modifiers still follow the page. The other\nlimits are in the [themes docs](https://css.fuz.dev/docs/themes).\n\nAuthoring themes, the contrast knob, the build-time `theme` option, and the\ntheme checks are fuz_css's\n[themes docs](https://css.fuz.dev/docs/themes) and `ThemeRoot`'s prop docs.\n","/skills/fuz-stack/references/db-patterns.md":`---
description: Query modules, named-column projections, the schema drift guard, and lock order — TS + Rust
---

# Database Query Patterns

**Applies to**: any module reading or writing Postgres rows: \`fuz_app\`'s
\`*_queries.ts\`, the spine crates' \`*_queries.rs\`, and a consumer's own tables
on either spine. SQL is hand-written by design, with no query builder and no
ORM: strings stay planner-visible, pglet-compatible, and readable across the
TS ↔ Rust twin (see ./twin-impl.md).

## Query module shape

One module per table, or per parent and the table that hangs off it. A new
function is \`query_<table>_<verb>\` and takes its database handle first
(\`deps: QueryDeps\` in TS, a client in Rust). A mutation returns the row
where the caller needs it (\`null\` / \`None\` for not found), otherwise a
\`boolean\` or nothing. Some older names are verb-first
(\`query_create_invite\`); they match across the twins, and a rename moves
both sides.

\`\`\`ts
const cell_grant_expr = iso8601_timestamp_expr(CELL_GRANT_COLUMNS, ['created_at']);

export const query_cell_grant_get = async (
	deps: QueryDeps,
	grant_id: Uuid
): Promise<CellGrantRow | null> => {
	const row = await deps.db.query_one<CellGrantRow>(
		\`SELECT \${columns_sql(CELL_GRANT_COLUMNS, cell_grant_expr(''))}
		 FROM cell_grant WHERE id = $1\`,
		[grant_id]
	);
	return row ?? null;
};
\`\`\`

- **Values are parameterized, never interpolated.** Only column references,
  \`$N::type\` placeholders, and projection consts are spliced into the text.
  A dynamic identifier (a table name in DDL or \`TRUNCATE\`, a computed alias)
  passes through \`assert_valid_sql_identifier\` first.
- **Transactions are the caller's.** A query takes whatever handle it's given
  (pool or transaction) and never opens its own. A query that locks says so
  in its doc: on the pool its lock ends with its statement and orders
  nothing.
- **\`INSERT … RETURNING\` rows pass through \`assert_row(row, context)\`** in
  TS: a missing row on an insert is a bug, not a not-found.
- **A unique violation surfaces as Postgres \`23505\`**
  (\`is_pg_unique_violation\`). A query a consumer may call maps it to a typed
  error (\`InviteDuplicateError\`, \`InviteCreateError::Duplicate\`), and the
  handler maps that to a wire error. The violation has already aborted the
  caller's transaction, so a write that must go on after a repeat is an
  \`ON CONFLICT\` upsert, not a caught error. A rule, by contrast, belongs in
  the query (§Locks and order).
- **A bulk delete whose rows have a post-commit effect returns their ids**,
  not a count (\`query_session_cleanup_expired\`): the caller commits, then
  closes the connections of exactly what it deleted. Effects that leave the
  database run after the commit is answered, never inside the transaction.
- **A timestamp leaves SQL already in its wire shape**: every timestamp
  column that reaches the wire projects through \`iso8601_timestamp_column\`
  (second-precision UTC, the same format literal on both spines), so the two
  serialize one instant to the same bytes with no conversion after the read.
- **A new growing list pages by keyset**, through the spine's \`find_page\`
  helpers (\`db/find_page.ts\` ↔ \`fuz_db::find_page\`) and a server-minted
  cursor, in the find's own order: a timestamp with the id breaking ties, or
  a natural key such as an item's position. An offset shifts when a row lands
  between fetches and costs its depth. The auth finds build the page in the
  query; the cell finds return rows, and their handler asks for one past the
  limit and builds the page. Each spine keeps a census in which every
  \`*_find\` method names its paging shape, with a reason for any shape but
  the cursor.
- **The SQL runs on PostgreSQL and on pglet**, which the DB tests use by
  default. Spell a construct pglet lacks in the common subset (the find
  cursor's row-value comparison is written out as a bound on the sort key
  and the ties), or give the case a Postgres-only test
  (./testing-patterns.md, ./rust-patterns.md §Testing).

## Named-column projections

Every read, \`SELECT\` and \`RETURNING\` alike, projects through the table's
exported column const. Never \`SELECT *\` or \`RETURNING *\` in a statement's
final projection; a \`*\` inside a CTE whose outer select projects through
the const is fine. A census in each spine holds it (\`sql_star_census\`).

\`\`\`ts
export const CELL_GRANT_COLUMNS = [
	'id',
	'cell_id',
	'level',
	'actor_id',
	'role',
	'scope_id',
	'granted_by',
	'created_at'
] as const satisfies ReadonlyArray<keyof CellGrantRow>;
\`\`\`

Why: with \`SELECT *\` a dropped column hydrates as \`undefined\`, and a
\`deleted_at === null\` filter then rejects every row, a silent outage. A named
projection turns the same drift into a loud \`column "…" does not exist\` at
first read, and keeps a leftover column off a strict wire schema. A mapper
that narrows the wire earns no exemption: it does nothing for the dropped
column.

The const is a column-name array, exactly the table's column set, in the
same order on both spines. It lives in the table's query module, or in the
table's \`*_sql.ts\` when two query modules project the table. SQL text is
rendered **at the read site** by the helpers in \`db/sql_columns.ts\`:

| Helper | Use |
| --- | --- |
| \`columns_sql(COLS, expr?)\` | single-table reads and \`RETURNING\` → \`a, b, c\` |
| \`qualify_columns(COLS, 'i', expr?)\` | reads that alias the table → \`i.a, i.b, i.c\` |
| \`omit_columns(COLS, 'token_hash')\` | a client-safe subset; an unknown name throws, so a typo can't keep the secret column on the wire |
| \`iso8601_timestamp_expr(COLS, ['created_at'])\` | builds the override that projects the named timestamps as ISO strings, curried by alias: pass \`expr('')\` to \`columns_sql\`, \`expr('i')\` to \`qualify_columns\`; an unknown name throws |

- **A derived column is appended as an expression** beside the rendered
  const (a correlated \`COUNT(*) AS grant_count\`), never added to it.
- **One list per table, and every other list derives from it or is checked
  against it.** No qualified copy, no column list typed at a call site. A
  narrowed row (the listing without \`token_hash\`) is \`omit_columns\` of the
  const, so the base const's guard covers it and the secret column stays
  off by construction.
- **A purpose row gets a private list.** A deliberately narrow read (the
  \`id, username\` pair a request context holds, the login lookup's
  \`id, username, password_hash\`) has its own \`<SHAPE>_COLUMNS\` beside the
  table const, named the same on both spines. TS types it against the row
  interface (\`satisfies ReadonlyArray<keyof AccountRow>\`); Rust unit-checks
  it as a subset of the table const (§Rust twin). Scalar reads
  (\`RETURNING id\`, \`SELECT EXISTS(…)\`) stay literal.
- **With an \`expr\` override, a TS read qualifies its \`ORDER BY\` column**
  (\`ORDER BY i.created_at\`). The override is aliased back to the column's
  name, and Postgres resolves a bare name against output names first, so it
  would sort on the formatted text, tie every row within a second, and skip
  the index. Rust emits no alias and needs no such rule.
- **A cascade's inner \`RETURNING\` stays raw** inside \`WITH updated AS (…)\`:
  the outer select formats the timestamps, and formatting already formatted
  text fails.

## The drift guard

The projection makes a dropped column fail loud. A column added to the DDL
but not to the const would silently vanish from every read, so each const is
asserted against the live schema, both directions, by one registry test:

\`\`\`ts
describe_db('column_projections', (get_db) => {
	test('every registered const names exactly its live table columns', async () => {
		for (const [table, columns] of Object.entries(column_projections)) {
			await assert_columns_match_live(get_db(), table, columns);
		}
	});
	test('every live public table is registered or exempted', async () => {
		// compares the catalog's table set to the registry plus its exemptions
	});
});
\`\`\`

That is fuz_app's own registry, in its test directory
(\`src/test/db/column_projections.ts\`); a consumer keeps one for its tables.
A registry beats a test per const, which can't see a table that has no
const, though a consumer with a table or two may assert each const with
\`assert_columns_match_live\`. A table with no row-shaped read is exempted
with its reason, and a table in neither list fails. A live database is the
only truth for a migration chain's end state once migrations append
\`ALTER TABLE\`s.

The \`/ready\` deploy gate checks the other side, the deployed database
against the columns the code expects: it answers 503 when a table or column
is missing and passes extra ones, so it catches a database behind its code
and not a const behind its DDL.

A failing drift test says the DDL and the const disagree. Decide which is
right; don't edit the projection to make it pass.

## Rust twin

The same discipline with the same table consts in the same order (the
\`CELL_GRANT_COLUMNS\` below is the one above), so column order can be diffed
by eye across the spines.

\`\`\`rust
/// The \`cell_grant\` table's columns, in projection order.
pub const CELL_GRANT_COLUMNS: [&str; 8] = [
    "id", "cell_id", "level", "actor_id", "role", "scope_id", "granted_by", "created_at",
];

fn grant_columns(alias: &str) -> String {
    qualify_columns(
        &CELL_GRANT_COLUMNS,
        alias,
        iso8601_timestamp_expr(&CELL_GRANT_COLUMNS, &["created_at"], alias),
    )
}

fn decode_grant_row(row: &tokio_postgres::Row) -> Result<CellGrantRow, CellError> {
    Ok(CellGrantRow {
        id: row.get(col!(CELL_GRANT_COLUMNS, "id")),
        cell_id: row.get(col!(CELL_GRANT_COLUMNS, "cell_id")),
        // … each index resolved by name at compile time; a closed-set text
        // column parses into its enum here, a miss being a decode error
    })
}
\`\`\`

- **Signature**:
  \`query_<table>_<verb>(client: &(impl GenericClient + ?Sized), …)\` returning
  \`Result<Row, E>\` or \`Result<Option<Row>, E>\`. \`E\` is the driver error, or
  the crate's \`thiserror\` type where the crate has one.
- **JSON text binds to a \`jsonb\` column as \`$N::text::jsonb\`.** Under a bare
  \`$N::jsonb\` Postgres infers a \`jsonb\` parameter, and the driver refuses
  the \`String\` at run time.
- **\`fuz_db::qualify_columns(&COLS, alias, expr)\` always qualifies**, so one
  const serves single-table reads and JOINs (pass the table name for a bare
  read or \`RETURNING\`). There is no \`columns_sql\`. \`expr\` overrides single
  columns for a \`::text\` cast or a timestamp.
- **Timestamps project through
  \`iso8601_timestamp_expr(&COLS, &["created_at"], alias)\`**, which panics on
  a name outside \`COLS\` (a misspelled one would silently ship a raw Postgres
  timestamp). A projection that also overrides another column matches on it
  and falls through. Bind the timestamp closure to a local first: it borrows
  the slice literal, and a temporary built inside a \`match\` arm dies at the
  end of that arm.

  \`\`\`rust
  let timestamps = iso8601_timestamp_expr(&CELL_COLUMNS, &["created_at"], alias);
  qualify_columns(&CELL_COLUMNS, alias, |col| match col {
      "data" => Some(format!("{alias}.data::text")),
      _ => timestamps(col),
  })
  \`\`\`
- **Decode is positional on the wire and name-checked at compile time**,
  through one decoder per row shape. \`fuz_db::col!(COLS, "level")\` is a
  \`const\` lookup: zero runtime cost, an unknown name is a compile error, and
  the decoder follows the const through any insert or reorder. A read with
  extra expressions appends them after the const's columns and indexes from
  \`COLS.len()\`. Never write a bare integer index against a const-driven
  projection.
- **A narrowed projection is a literal const pinned to its derivation** by a
  unit test, so the decoder can \`col!\` into it and the base const's guard
  still covers it:
  \`assert_eq!(API_TOKEN_CLIENT_COLUMNS.to_vec(), omit_columns(&API_TOKEN_COLUMNS, &["token_hash"]))\`.
- **A purpose row's list is unit-checked as a subset** of the table const,
  \`fuz_db::columns_not_in(&SHAPE, &TABLE)\` returning nothing, so a typo
  fails at \`cargo test\` and not at the first live read. A single-site join
  whose projection sits beside its decoder stays literal.
- **The drift guard is a crate integration test** (\`tests/columns.rs\` in the
  spine crates) on a \`fuz_testing::fresh_test_db\` database like the other
  DB suites:
  \`fuz_testing::assert_column_projections(&pool, &[…sets])\`. Every live table
  in the migrated chains is a const or a reasoned exemption, and each const
  names exactly its live columns. Each spine crate exports a
  \`fuz_db::ColumnProjections\` set per migration chain
  (\`AUTH_COLUMN_PROJECTIONS\`, \`CELL_COLUMN_PROJECTIONS\`, …); a consumer
  composes \`DB_COLUMN_PROJECTIONS\` (always: it covers \`schema_version\`), the
  sets of the chains it migrates, and a set for its own tables. Never copy a
  spine chain's table list into a consumer, so a spine table addition
  reaches every registry through one edit.
- An action handler never commits; the dispatcher does. Code that opens its
  own transaction commits with \`fuz_db::commit_checked\` (see
  ./rust-spine.md).

## Locks and order

These rules assume READ COMMITTED, where a read after a lock sees what
committed during the wait. Both spines refuse to boot over a database whose
default isolation is anything else. A query named here has the same name on
both spines.

- **A row that carries a credential or authority is inserted under its
  principal's account-row lock, with the re-check.** Mint an API token for a
  signed-in user through \`create_capped_api_token\`: it takes the lock
  (\`query_account_lock_live\`), reads the session again, holds the cap, queues
  the evicted tokens' closes and writes the \`token_create\` row. Mint a session
  through \`create_capped_session\`, after the caller's own lock
  (\`query_account_lock_verified\` for a login). Both locks are
  \`FOR NO KEY UPDATE\`, so two mints of one account take turns and a cap
  never counts stale. Refuse when the account is gone or its hash changed.
  Creating an offer, an invite, or a cell grant to an actor, or assigning a
  role, locks the parties' accounts in one statement
  (\`query_account_lock_live_parties\`, \`FOR SHARE\`) and refuses when one it
  needs isn't live in what that returns. A password change and a delete write
  the account row before they revoke, so a mint either waits and is refused
  or commits first and is revoked. The insert's own foreign-key lock is a key
  share, which that write doesn't conflict with, so it orders nothing by
  itself.
- **One class order**: a scope lock, then accounts, then the rows
  that hang off them (credentials, offers, invites), then actors and
  grants, each class in id order. A new transaction that takes rows in
  another order is the next deadlock. Every writer of an account takes its
  row first, a purge too (\`query_account_lock_for_purge\`, \`FOR UPDATE\`,
  before it revokes the credentials its cascade would otherwise delete in
  plan order). The last-admin guard locks the admins' account rows and no
  actor or grant row, so a transaction that ends an actor or a grant takes
  the account row first, or the guard's count can miss it. Where the order
  can't exclude a cycle, Postgres ends a transaction (\`40P01\`), which rolls back
  whole, and both spines answer it 503 with no retry in the server.
- **The scope lock comes before every row.** A write that brings a grant or
  an offer into a scope takes the scope's advisory lock shared
  (\`query_scope_lock_shared\`) before it reads the scope or locks a row, and
  a teardown takes it exclusive (\`query_scope_lock_exclusive\`) before it
  touches the scope's row. A write that reads its scope after a teardown
  committed is refused, and a teardown after a write waits for it and then
  ends what it wrote. The teardown waits holding no row a writer needs, so
  the lock adds no cycle.
- **Gate on an unlocked read, lock, then read again in a statement of its
  own.** A caller the first read refuses takes no lock: waiting on a row
  only when it exists would tell a stranger a hidden row exists. The
  re-check under the lock is a second statement, never a subquery of the
  locking \`SELECT\`, which keeps the snapshot from before the wait and would
  admit a grant revoked during it (\`lock_editable_cell\`).
- **A member or holder is a live grant.** A read of who holds a role goes
  through \`role_grant_live_sql\` (in fuz_app's \`auth/role_grant_sql.ts\` and
  in \`fuz_auth\`: unrevoked, unexpired, on a live actor and account); a
  hand-rolled \`revoked_at IS NULL\` lets a tombstoned account's grant count.
  A grant's audit metadata comes from \`role_grant_audit_metadata\`, so every
  event names the grant the same way.
- **A race test races the spine's own lock order.** The Rust spine exports
  each removal's phases (\`account_purge_lock\` / \`account_purge_cascade\`,
  \`account_delete_lock\` / \`_apply\`, \`role_grant_revoke_lock\` / \`_apply\`), so
  a consumer's test holds a transaction open between them instead of
  copying their statements.
- **A request's role grants are locked last, at its commit.** The role
  snapshot a request was authorized on is read before its transaction, so
  the spine reconfirms it just before the commit
  (\`query_role_grant_lock_active\`): every grant in the snapshot, \`FOR SHARE\`,
  in one id-ordered statement, after every lock the handler took.
  \`FOR KEY SHARE\` wouldn't do, since it admits a revoke, whose write of the
  non-key \`revoked_at\` takes \`FOR NO KEY UPDATE\`. Taken at the transaction's
  start instead, the lock deadlocks a revoke, which locks its revokee's
  account row before the grant.
- **Lock several rows of one class in one statement, in id order**
  (\`query_account_lock_live_many\`). Two transactions that take two rows in
  opposite orders deadlock.
- **Count in a statement after the lock's.** A locking read that waited
  re-reads the rows it locks and joins the others as they were before the
  wait, so a count taken from it can include a grant revoked meanwhile. The
  last-admin guard locks, then counts.
- **A multi-row write locks its rows first, in one id-ordered statement**
  (\`WHERE id IN (SELECT id … ORDER BY id FOR UPDATE)\`), an \`UPDATE\` as much
  as a \`DELETE\`: a bare one walks whatever order the plan picks, a cached
  generic plan included. A transaction that writes rows in two statements
  (an offer cascade's incoming and outgoing halves) locks all of them in
  one statement before either write.
- **Two rows at two strengths is two statements**, lower id first — one
  locking clause takes one strength.
- **A later statement writes only the rows its lock took** — name the locked
  ids, or hold the parent rows (the account) that keep a new row out; a fresh
  predicate picks up rows created in between, out of order.
- **A locking read that filters a row out still locks it** when a writer
  may target it: the last-admin count locks the grant a revoke excludes from
  the count and drops it in code, so two revokes of each other's grant take
  turns instead of deadlocking.
- **A cascade's writes count.** A \`DELETE\` whose foreign keys cascade or
  \`SET NULL\` into other parents' rows writes those rows in heap order: lock
  their parents first, in the class order. A provenance stamp (who granted,
  who revoked, who updated) carries no foreign key for that reason, and
  keeps a purged actor's id as the audit log does.
- **Take the weakest lock that conflicts with every write the rule guards
  against.** A guard that must order removals takes \`FOR NO KEY UPDATE\`,
  not \`FOR UPDATE\`: the foreign-key key share of an insert naming the row
  only adds, and blocking it deadlocks inserts that already hold a lock the
  guard wants next.
- **A cascade's returned rows are ordered** when anything downstream is
  compared across spines (audit rows, notifications). A CTE over
  \`UPDATE … RETURNING\` with an ordered outer select does it; unordered, the
  spines' audit logs differ.
- **A rule a caller can reach by calling a query lives in the query**, as a
  typed error (\`RoleGrantOfferError::RecipientNotActive\`), not only in the
  spine's handler, so a consumer calling the query directly gets it.

Related: ./testing-patterns.md (\`describe_db\`, \`.db.test.ts\`, pinning a
lock), ./rust-spine.md, ./twin-impl.md.
`,"/skills/fuz-stack/references/dependency-injection.md":"---\ndescription: Injectable *Deps interfaces, program and directory handles, composition roots, layer contracts, test doubles\n---\n\n# Dependency Injection\n\nSide effects are typed interfaces that functions take as parameters. A test\npasses plain objects, a different runtime passes a different implementation,\nand nothing reaches for an ambient singleton or a module mock in place of a\nseam.\n\ngro's runtime rests on the same split. Importing a host module is the\ncapability declaration, and no global carries authority (there is no global\n`fetch`), so a module reaches the system only through a host module it\nimports or a handle it is passed. Authority enters by an import at a root and\nis handed down as the narrowest handle that does the job, which leaves few\nfiles to read for what a program can reach.\n\n## The convention\n\n**Small standalone `*Deps` interfaces, composed bottom-up.** A leaf function\nimports the small interfaces it needs and intersects them. The entry point\nassembles a composite for wiring and passes pieces down. A leaf never takes\nthe composite, and nothing passes it down more than one level.\n\n```typescript\n// fuz_app runtime/deps.ts\nexport interface EnvDeps {\n	env_get: (name: string) => string | undefined;\n	env_set: (name: string, value: string) => void;\n}\n\n// fuz_app dev/setup.ts: a function declares exactly what it uses\nexport const setup_env_file = async (\n	dir: Pick<DirRead, 'read_text' | 'read_text_if_exists'> &\n		Pick<DirWrite, 'write' | 'rename'> &\n		DirRemove,\n	env_path: string,\n	example_path: string,\n	options?: SetupEnvOptions\n): Promise<SetupEnvResult> => { /* ... */ };\n\n// fuz_app runtime/deps.ts: the composite, for the wiring layer only (abridged)\nexport interface RuntimeDeps\n	extends EnvDeps, FsReadDeps, FsWriteDeps, ProcessProbeDeps, LogDeps /* … */ {}\n```\n\n- **Not `Pick<Composite, …>` at a leaf.** It makes every consumer import the\n  composite. A standalone interface is shareable, composes by intersection,\n  and mocks in one line (`{env_get: () => 'value', env_set: () => {}}`).\n  `Pick` on a _small_ interface is fine, and a `Pick` repeated across sites\n  wants a name: fuz_app's action factories take\n  `ActionFactoryDeps {log, audit}`.\n- **`*Deps` names the bundle, not the service.** A single capability keeps\n  its noun: `Keyring`, `Logger`, `AuditEmitter`, `FactStore`.\n- **Function-parameter deps are for plain TS call graphs.** A component tree\n  uses Svelte context (see ./svelte-patterns.md §Contexts). A pure library\n  (a parser, a formatter) has no effects to inject.\n\n## Suffixes\n\n| Suffix     | Holds                               | In a test                         |\n| ---------- | ----------------------------------- | --------------------------------- |\n| `*Deps`    | capabilities: functions, services   | a fresh fake per test             |\n| `*Options` | data: values, limits, flags         | a literal object                  |\n| `*Context` | the world available inside a scope  | depends on the scope              |\n\n- **Keep capabilities and data apart.** A `*Deps` holding thresholds and\n  paths beside its functions blurs what needs a fake and what needs a\n  literal. Split it, or mix on purpose in one function's own interface and\n  say so (§Shapes).\n- **A parameter bag is `*Options`, never `*Config`.** `*Config` is for a\n  config file's shape or a resolved settings record (`GroConfig`). `*Input`\n  is a mutation payload.\n- A `*Context` may satisfy a `*Deps` structurally: a route handler passes its\n  `RouteContext` to a `query_*` function that takes `QueryDeps = {db}`.\n- Names: `{Domain}Deps` (`EnvDeps`, `FsReadDeps`), `{Scope}Deps` for a wider\n  bundle (`AppDeps`, `RouteFactoryDeps`), and `create_mock_*` for a fake.\n- Rust collapses capabilities and data into one `*Options` struct and has no\n  `*Deps` suffix: a trait is already a capability (see ./rust-patterns.md\n  §Dependency injection).\n\n## Roots\n\nA **composition root** is where implementations are chosen: a server's entry\npoint, a CLI's `main`, a gro task, a genfile, a plugin, a script. It imports\nthe platform and builds the bundle once.\n\n- **Keep a root thin, with its body in an exported function that takes\n  deps.** A task that does its work inline can only be tested by mocking the\n  modules it imports. fuz_repos's tasks are the shape:\n\n  ```typescript\n  // fuz_repos src/tasks/gitops_run.task.ts, the root\n  export const task = create_gitops_run_task(() => ({\n  	config,\n  	fs_paths: create_fs_paths(fs),\n  	repos: spawn.find('repos', REPOS_PROGRAM_OPTIONS),\n  	// the command is the user's own, run as their shell would\n  	sh: spawn.program('sh', { pass_env: 'all' })\n  }));\n\n  // fuz_repos src/lib/gitops_run_task.ts, the body\n  export const run_gitops_run = async (\n  	args: GitopsRunTaskArgs,\n  	log: Logger,\n  	deps: GitopsRunDeps\n  ): Promise<void> => {\n  ```\n\n  The factory between them turns the handles into the body's deps. It takes\n  a function, called when the task runs, so `--help` opens nothing. One that\n  needs only a handle that is already open, such as `fs.project`, takes it as\n  an option (fuz_blog's `create_blog_post_task` and `create_blog_gen`). Every\n  dep is required: a default would have the library choosing a program or its\n  environment, which is the root's to choose. A test builds the whole\n  bundle in one helper and varies it there.\n- **Only a root imports the value of a granted host module** (gro's `fs.ts`,\n  `spawn.ts`, `env.ts`). **Library code names a handle's type with\n  `import type`**, never `import {type FsDir}`: under `verbatimModuleSyntax`\n  the second form keeps the import, so the library still links the host\n  module, reads as reaching the filesystem, and loads only where that\n  specifier resolves. A module that grants nothing (`fs_error.ts`,\n  `error_detail.ts`) is an ordinary import.\n- **Platform factories build the composite**: fuz_app's\n  `create_node_runtime()` (Node, and Bun runs it too) and\n  `create_mock_runtime()`.\n- **A server assembles in two steps**: fuz_app's `create_app_backend`\n  builds `AppDeps`, and `create_app_server` consumes it.\n- **Extend a built bundle through a method on the capability, not by\n  reshaping the bundle**: the audit emitter's `add_listener`, the connection\n  closer's `add`. Each registration returns its remover, and an assembler\n  runs its removers when assembly throws and when it closes.\n\n## Programs\n\n**A function that spawns takes each program as a handle, not a\nrun-this-command capability.** `RuntimeDeps` runs nothing.\n\n```typescript\n// fuz_app runtime/deps.ts\nexport interface Program {\n	out: (args: ReadonlyArray<string>) => Promise<ProgramOutput>;\n}\nexport type ProgramFactory = (env: Readonly<Record<string, string>>) => Program | null;\n\n// fuz_app dev/setup.ts\nexport interface PostgresProgramDeps {\n	createdb: ProgramFactory;\n	dropdb: ProgramFactory;\n}\n```\n\n- **The root decides which binary runs and what environment it sees.** On\n  gro that is `spawn.program(name, {pass_env})`, or `spawn.find`, which\n  returns `null` for a missing tool so the caller can report it. A gro\n  `SpawnProgram` satisfies `Program` with no import of gro.\n- **A `ProgramFactory` is for a program whose environment depends on a value\n  read at run time**, such as a password taken from a URL:\n  `{createdb: (env) => spawn.find('createdb', {pass_env: ['PG*'], env})}`.\n  Build it on the unnarrowed `spawn`: a narrowed one refuses `env` and a\n  `pass_env` glob.\n- Process liveness is `probe_process` (signal 0), not a spawned `kill -0`.\n\n## Directories\n\n**A function that works in one directory takes a handle on it, not a\npath-wide file capability.** Every path it passes is relative to the handle,\nwhich refuses one that leaves it, a symlink's target included.\n\n- fuz_app's `runtime/dir.ts` declares `DirRead`, `DirWrite`, `DirRemove`, and\n  `DirPath<T>` (a handle and a path beneath it that needn't exist yet). A gro\n  `FsDir` satisfies the first three, and the `FsOpenedPath` that\n  `fs_paths.open_path` returns satisfies `DirPath`, with no import of gro, as\n  with `Program`.\n- **The root opens each directory**, so it decides what a helper reaches, and\n  a path from input, like `HOME`, is read there and not in the helper:\n\n  ```typescript\n  // a gro task root\n  await setup_env_file(fs.project, '.env.development', '.env.development.example');\n  await setup_bootstrap_token(await create_fs_paths(fs).open_path(`${home}/.my_app`));\n  ```\n\n- **A recursive removal of a directory the root names is passed as a\n  function.** A handle's `remove` refuses only paths that leave it, so the\n  root writes the removal over gro's `fs_paths.remove_path`, which also\n  refuses the project, the working directory, and `$HOME` (fuz_app's\n  `reset_database` takes it as `remove_pglite_data_dir`).\n- **New code takes a handle.** fuz_app's setup helpers do; its servers' file\n  users (the fact store's disk storage, the bootstrap token store,\n  `load_env_file`) still take the path-based `FsReadDeps` family.\n\n## Shapes\n\n- **Required first parameter** for internal and library functions:\n  `create_account_route_specs(deps: RouteFactoryDeps, options: AccountRouteOptions)`.\n- **Optional with a default** at a public surface whose callers shouldn't\n  have to wire it: fuz_css's generator options take `deps = default_fs_deps`.\n- **One function's own interface** when a combination is unique and sharing\n  it would only couple things: fuz_app's `BootstrapAccountDeps` holds\n  `audit: Pick<AuditEmitter, 'emit'>`, a token store, one method of the\n  password deps, the keyring, and a logger. It may mix in data, deliberately,\n  and say so: fuz_app's `PgFactStoreDeps` carries `disk_root` and\n  `embedded_threshold` beside its `fs` capability.\n- **Files**, in fuz_css's layout: interfaces in `deps.ts`, production\n  implementations in `deps_defaults.ts`, fakes in a test-side module. A\n  library whose consumers need the fakes ships them from `src/lib`: fuz_app's\n  `runtime/deps.ts`, `runtime/node.ts`, `runtime/mock.ts`.\n\n## Principles\n\n- **Deps are stateless.** Mutable state is passed beside the bundle, never\n  inside it.\n- **No module-scope platform import in code that may run elsewhere.** Direct\n  `node:*` imports belong in platform factory files and in modules that are\n  single-runtime on purpose, which say so at the top.\n- **A logger a function needs is a required dep.** A shared module can't own\n  a `Logger`: the label is the consumer's. An optional `log?` that only adds\n  diagnostics is fine, and so is an optional status sink with a plain\n  console default, as fuz_app's `dev/setup.ts` helpers take in their options:\n  it prints progress and has no label to own. This is the form for new code;\n  some of fuz_app's server modules (`create_app_backend`, the connection and\n  SSE registries) still fall back to a `Logger` they label themselves.\n- **A capability whose absence skips a security effect is required, and its\n  no-op has a name.** With an optional `connection_closer?`, a revocation\n  handed none still succeeds and leaves the connections open. fuz_app makes\n  it a required member and a backend with nothing to close passes\n  `noop_connection_closer`, so opting out is written at the call site.\n\n## Layers\n\n**L0, platform shims** (`FsReadDeps`, `ProcessProbeDeps`) mirror the\nplatform: positional parameters, and they throw. Any runtime implements them\ntrivially.\n\n**L1, domain deps** (fuz_css's `FsDeps`) take one options object and return a\n`Result` whose error is a discriminated `kind`:\n\n```typescript\n// fuz_css deps.ts\nexport type FsError =\n	| { kind: 'not_found'; message: string }\n	| { kind: 'permission_denied'; message: string }\n	| { kind: 'already_exists'; message: string }\n	| { kind: 'io_error'; message: string };\n\nexport interface FsDeps {\n	read_text: (options: { path: string }) => Promise<Result<{ value: string }, FsError>>;\n	unlink: (options: { path: string }) => Promise<Result<object, FsError>>;\n	// …\n}\n```\n\n- **Callers branch on `kind`, never on the message.** `unlink` reports\n  `not_found`, and a caller that wants `rm -f` ignores that kind explicitly.\n- **Every method of an L1 interface returns a `Result`.** No `string | null`\n  reads beside `Result` writes.\n- **The implementation classifies what the platform threw** in one small\n  function (fuz_css's `fs_classify_error`, by the error's `code`).\n- **No platform types in an L1 shape** (Node's `SpawnOptions`,\n  `BufferEncoding`).\n- The error union is the package's own. gro's host modules throw an `FsError`\n  class at L0: a different type that shares the name and some `kind` names.\n\n## Testing\n\nPlain objects that implement the interfaces. `vi.fn()` on a member to record\ncalls is fine; a mocking library is not needed.\n\n- **A fake over shared state takes the state as a parameter**, so the test\n  builds it, seeds it, and inspects it: fuz_css's\n  `create_mock_fs_deps(state: MockFsState): FsDeps` reads and writes\n  `state.files`.\n- **A fake that records**: fuz_app's `create_mock_program(respond)` keeps its\n  `calls`, and `create_mock_runtime()` exposes the env, files, and exit\n  calls it saw.\n- **A stub throws by default.** `create_throwing_stub<T>(label)` (fuz_app\n  `testing/stubs.ts`) fails on any access, which catches a setup mistake that\n  a silent no-op would hide. `create_noop_stub` is for a test where\n  incidental access is expected.\n\n## Traps\n\n- **An optional capability with a platform fallback** (`read_file?:`\n  defaulting to a module-level `node:fs` import) couples the module to one\n  runtime and hides the effect. Require it, or default the whole bundle at a\n  root or a public entry (§Shapes).\n- **No seam at the call site.** A function imported and called by name from\n  middleware leaves `vi.mock` as the only way in. Thread it through a deps\n  parameter. fuz_app's auth `query_*` calls are the standing example of the\n  cost.\n- **Spreading to extend someone else's bundle** (`{...deps, extra}`\n  downstream). Building a purpose-made object where sources converge is\n  wiring; reshaping a bundle in flight is not. Selecting from one (`{db}`) is\n  fine.\n- **New `*Operations`.** fuz_repos's `GitOperations`, `FsOperations`, and\n  their siblings are an older shape than its `*Deps`. Follow local naming when\n  touching the old ones and never add one.\n","/skills/fuz-stack/references/documentation-system.md":"---\ndescription: Docs sites — the pipeline, tomes, project setup, code examples in docs\n---\n\n# Documentation System\n\nA `@fuzdev` docs site is **tomes** (hand-written pages) plus API docs\ngenerated from the source's TSDoc. fuz_ui provides the components; a project\nsupplies its tomes, its branding, and the wiring below. Writing the TSDoc\nitself is in ./tsdoc-comments.md.\n\n## Pipeline\n\n```\nsource files → svelte-docinfo plugin → virtual:svelte-docinfo (modules) ┐\n                                                                         ├→ library_json_from_modules() → Library → tomes + API routes\npackage.json → vite_plugin_pkg_json  → virtual:pkg.json (pkg_json)       ┘\n```\n\n- **`svelte-docinfo`** analyzes the project's TS and Svelte in the\n  _consumer's_ build and exposes the result as a virtual module, so a project\n  commits only the glue module in §Setup.\n- **`vite_plugin_pkg_json`** (fuz_ui) exposes a publish-safe subset of\n  `package.json`, keeping scripts and private config out of the client\n  bundle.\n- **`Library`** (fuz_ui, `library.svelte.ts`) wraps the two into `Module` and\n  `Declaration` objects with lookups by path and by name.\n\n## Traps\n\n- **`library_context.get()` throws when no ancestor set it, and only a\n  render finds out.** Typecheck and tests pass; the page fails when it\n  renders, which for a prerendered page is `gro build`: run it after moving a\n  provider. Every reader needs one above it: the link components\n  (`DocsLink`, `DeclarationLink`, `ModuleLink`, `TypeLink`), `Docs`, and an\n  `Mdz` with `DocsLink` injected. A page outside `/docs` that renders API\n  links provides its own from the same `library.ts`.\n- **Don't build the `Library` in the root layout.** That puts every analyzed\n  module in the root chunk. Build it in the layout of the subtree that reads\n  it.\n- **A component with a `library` prop provides it to its subtree**\n  (`ApiIndex`, `ApiModule`), so an aggregator can render another package's\n  library without touching the site's context.\n- **Widening the exposed `package.json` fields takes the same `keys` in two\n  places**: `vite_plugin_pkg_json` and `library_json_from_modules`. A\n  mismatch drops fields silently. Share one const between the call sites,\n  and widen the `virtual:pkg.json` ambient type to match.\n- **A library that one of its own dependencies imports needs a Vite\n  alias.** fuz_ui's `dist` imports `@fuzdev/fuz_code/Code.svelte`, so on\n  fuz_code's own docs site that name resolves through `node_modules`, to\n  nothing or to a second, published copy with its own module state. Point it\n  at the source:\n\n  ```typescript\n  // fuz_code vite.config.ts\n  resolve: {\n  	alias: [\n  		{\n  			find: /^@fuzdev\\/fuz_code\\//,\n  			replacement: fileURLToPath(new URL('./src/lib/', import.meta.url))\n  		}\n  	]\n  },\n  ```\n\n  Use a plain Vite alias, not SvelteKit's deprecated `alias`, and only for a\n  package whose module state the site shares with the dependency (contexts,\n  components).\n\n## Setup\n\nfuz_template is the working example. Config lives in `vite.config.ts`: there\nis no `svelte.config.js`.\n\n**1. Plugins and ambient types.** `onDuplicates: 'throw'` turns on the\nflat-namespace check (the skill's `SKILL.md` §Flat namespace).\n\n```typescript\n// vite.config.ts\nimport svelte_docinfo from 'svelte-docinfo/vite.js';\nimport { vite_plugin_pkg_json } from '@fuzdev/fuz_ui/vite_plugin_pkg_json.ts';\n\nexport default defineConfig({\n	plugins: [sveltekit({ /* … */ }), svelte_docinfo({ onDuplicates: 'throw' }), vite_plugin_pkg_json()]\n});\n```\n\n```typescript\n// src/app.d.ts\n// eslint-disable-next-line @typescript-eslint/triple-slash-reference\n/// <reference types=\"svelte-docinfo/virtual-svelte-docinfo.js\" />\ndeclare module 'virtual:pkg.json' {\n	import type { PkgJson } from '@fuzdev/fuz_util/pkg_json.ts';\n	const pkg_json: PkgJson;\n	export default pkg_json;\n}\n```\n\nA site that renders API docs installs `svelte-docinfo`, `@fuzdev/mdz`, and\n`@fuzdev/fuz_code` as devDependencies. fuz_ui's docs components import all\nthree and declare none as a required dependency.\n\n**2. The root layout sets site identity only**, around a `<ThemeRoot>`:\n`site_context.set(new SiteState({ icon, pkg_json }))`, with `SiteState` and\n`site_context` from `@fuzdev/fuz_ui/site.svelte.ts` and `pkg_json` from\n`virtual:pkg.json`. The glyph and repo URL derive from `pkg_json`; `icon` is\nan explicit logo import (`SvgData`, as `@fuzdev/fuz_ui/logos.ts` exports).\n`Docs` throws without `site_context`.\n\n**3. The library data is a shared module, provided per subtree.**\n\n```typescript\n// src/routes/library.ts\nimport { library_json_from_modules } from '@fuzdev/fuz_util/library_json.ts';\nimport { modules } from 'virtual:svelte-docinfo';\nimport pkg_json from 'virtual:pkg.json';\n\nexport const library_json = library_json_from_modules(pkg_json, modules);\n```\n\n```svelte\n<!-- fuz_template src/routes/docs/+layout.svelte (the `children` prop omitted) -->\n<script lang=\"ts\">\n	import Docs from '@fuzdev/fuz_ui/Docs.svelte';\n	import { Library, library_context } from '@fuzdev/fuz_ui/library.svelte.ts';\n\n	import { tomes } from './tomes.ts';\n	import { library_json } from '#routes/library.ts';\n\n	const library = new Library(library_json);\n	library_context.set(() => library);\n<\/script>\n\n<Docs {tomes}>\n	{@render children()}\n</Docs>\n```\n\n**4. Tomes.** `src/routes/docs/tomes.ts` exports `tomes: Array<Tome>`. Each\nentry has a `slug` (the URL-safe route segment and lookup key), an optional\n`title` for the display label, a `category` for the sidebar, the page's\n`Component`, and its `related_tomes`, `related_modules`, and\n`related_declarations`, where an unknown name is skipped without a warning.\nEach tome is `src/routes/docs/{slug}/+page.svelte`:\n\n```svelte\n<script lang=\"ts\">\n	import TomeContent from '@fuzdev/fuz_ui/TomeContent.svelte';\n	import TomeSection from '@fuzdev/fuz_ui/TomeSection.svelte';\n	import TomeSectionHeader from '@fuzdev/fuz_ui/TomeSectionHeader.svelte';\n	import { tome_get_by_slug } from '@fuzdev/fuz_ui/tome.ts';\n\n	const tome = tome_get_by_slug('MyComponent'); // throws for a slug not in `tomes`\n<\/script>\n\n<TomeContent {tome}>\n	<section><!-- introduction --></section>\n	<TomeSection>\n		<TomeSectionHeader text=\"Usage\" />\n		<!-- ... -->\n	</TomeSection>\n</TomeContent>\n```\n\n`TomeSectionHeader` picks its heading level from nesting depth.\n\n**5. API routes.** `docs/api/+page.svelte` renders\n`<ApiIndex minimal={href_is_current_page(DOCS_PATH, page.url)} />`, because the\ndocs root renders every tome's page and wants only a link there.\n`href_is_current_page` is from `@fuzdev/fuz_ui/page_helpers.ts`, `DOCS_PATH`\nfrom `@fuzdev/fuz_ui/docs_helpers.svelte.ts`, and `page` from `$app/state`. A\nplain `===` on the pathname misses `/docs/`.\n`docs/api/[...module_path]/+page.svelte` renders\n`<ApiModule {module_path} />` from `params.module_path ?? ''`. The index is\nitself a tome (`slug: 'api'`, its `Component` the page), which is what lists\nit in the docs menu.\n\n## Code examples in docs\n\nAn example teaches by its structure: imports show the API and names show the\ndata flow, so a comment says only what the code can't.\n\n- **A comment labels a section by concept** (`// streaming hasher`), not by\n  restating the call (`// Call the hash function`).\n- **A trailing comment carries a constraint or an alternative**, where the\n  reader meets it: `const mac = keyed_hash(key, data); // key must be 32 bytes`.\n- **Names and usage are realistic** (no `foo` and `bar`), and no comment\n  sells (\"blazing fast\") or states what the reader can see\n  (`// returns a Uint8Array`).\n","/skills/fuz-stack/references/fuz-schema.md":"---\ndescription: fuz_schema conventions — strict objects, naming, parsing at boundaries, defaults, brands, composing, unions, metadata, exported schemas\n---\n\n# fuz_schema Schemas\n\n`@fuzdev/fuz_schema` is the stack's one schema library. A schema is the\nsource of truth for a piece of data: its JSON shape, its TS type, its\ndefaults, and its metadata. A schema is plain data (`{kind, def, run}`), so\nit can be walked, exported as JSON Schema, and, for the portable subset,\nloaded by the library's Rust side. The library's README is the API reference.\nThis page is the stack's conventions over it and the traps.\n\n```typescript\nimport * as s from '@fuzdev/fuz_schema/schema.ts';\n\nexport const MyThing = s.object({\n	name: s.pipe(s.string, s.min_length(1)),\n	count: s.with_default(s.pipe(s.number, s.safe_integer), 0),\n	kind: s.literals(['a', 'b'])\n});\nexport type MyThing = s.Infer<typeof MyThing>;\n```\n\n**Imports**: fuz_app and the apps built on it import by name\n(`import {object, string, type Infer} from '@fuzdev/fuz_schema/schema.ts'`),\naliasing the reserved word (`void as fuz_void`), in `src/lib` and in most of\ntheir tests. The libraries below fuz_app, tooling, and tasks import the\nnamespace (`import * as s`) where they build schemas. Follow the files beside\nthe one you are in. This page writes `s.`.\n\n## Rules\n\n1. **`s.object` by default. It rejects unknown keys**, where Zod's and\n   Valibot's `object` drop them. Action inputs and outputs, route inputs, and\n   the members of a `union` or `tagged_union` are all strict.\n2. **Forward compatibility is the reader's job, not the schema's.** A reader\n   of a remote payload (an action result, a peer's reply) parses with\n   fuz_app's `safe_parse_dropping_unknown_keys`, as serde ignores unknown\n   fields. It can't drop a key inside a `union`, so type a remote output that\n   branches as a `tagged_union`.\n3. **`s.loose_object` (keeps unknown keys) and `s.strip_object` (drops them)\n   are for data the stack doesn't author**, each with a comment saying why:\n   a third party's API response, a file read across versions\n   (`strip_object`), protocol envelopes (JSON-RPC), REST error bodies, audit\n   metadata, and a blob defined to be extensible. New code writes the comment;\n   many existing sites lack one, such as the REST outputs of fuz_app's\n   database, version, and surface routes.\n4. **PascalCase, and the schema and its type share the name.** No `Schema`\n   suffix and no snake_case:\n   `const Foo = s.object({…}); type Foo = s.Infer<typeof Foo>;`. `FooSchema`\n   names the _type of_ an exported schema (§Exported schemas). fuz_app's\n   `FactHashSchema` is a deliberate exception, because the type\n   `FactHash` lives in fuz_util.\n5. **`s.parse` at a boundary, `s.parse_or_throw` for an invariant**\n   (§Parsing).\n6. **`meta(schema, {description})` carries what a comment can't**\n   (§Metadata).\n\n## Parsing\n\n- **`s.parse` for input that can be wrong**:\n  `const result = s.parse(Schema, data); if (!result.ok) …result.issues`.\n  Route and action specs validate input this way. It returns a result for\n  invalid input and never throws for it, so code ported from Zod or Valibot\n  that expects `parse` to throw accepts everything.\n- **`s.parse_or_throw` where invalid data is a bug** or a fatal\n  misconfiguration: internal assertions, factories. It throws a `SchemaError`\n  carrying the issues.\n- **`parse` and a custom throw** when the error needs the raw input for\n  context (fuz_app's env loading). **`parse` and return `null`** for optional\n  data, such as a config file that may be absent or malformed.\n- **`s.is(Schema, value)`** answers yes or no with no issues built. It\n  narrows to the _input_ type.\n- **`parse` can still throw**: a `RangeError` on input nested past the\n  engine's stack, well short of what `JSON.parse` reads, and any exception\n  your own `check` or `transform` throws. On untrusted JSON that can nest\n  without bound, catch it or bound the depth first.\n- **Output is copy-on-write.** A valid value that needs no change comes\n  back as itself, and a change copies only the path to it, so a parsed value\n  can alias its input: mutating one mutates the other. For a snapshot, parse\n  `structuredClone(input)`. Key order follows: an `object` nothing changed\n  keeps the input's order, and once an entry changes a value (a default\n  filled in, a `transform`) the output is rebuilt in the schema's order.\n- **Issues are `{kind, expected, received, path, message}`**, the first\n  hundred of a failing parse. They never hold the failed value, so they are\n  safe to log, but `path` keys come from the input: treat them as untrusted\n  text. Print one with `format_issue`.\n- **Recognize a `SchemaError` from another installed copy** by\n  `error.name === 'SchemaError'` and `error.issues`, since `instanceof` is\n  per copy.\n- To validate one field alone, parse with its entry:\n  `s.parse_or_throw(Foo.def.name, value)`.\n\n## Defaults and optionality\n\n```typescript\nport: s.optional(s.number), // may be left out\nemail: s.nullable(Email), // present, may be null: DB columns\nthread_ids: s.with_default_fn(s.array(Uuid), () => []), // a fresh value per parse\nselected_thread_id: s.with_default(s.nullable(Uuid), null), // an optional reference\n```\n\n- **`with_default_fn` for an array or object default.** `with_default` hands\n  out the one value it was given, so every output shares it. Neither\n  validates the default.\n- **A stored optional reference is `with_default(nullable(X), null)`**: the\n  field is always present, and `null` means none. An input field a caller\n  may omit is `optional(X)`.\n- **A key may be missing only under** `optional`, `with_default`,\n  `with_default_fn`, a `nullable`, `lazy`, or `union` that reaches one of\n  them, a `pipe` that starts with one, or a bare `check`, which is handed\n  `undefined`. A `pipe` that starts with an `optional` runs no step for a\n  missing key, so fill one in with `with_default`, not a `transform`.\n  `s.unknown` and `s.void` entries still need their key: write\n  `s.optional(s.unknown)` for an unknown value that may be absent.\n- There is no `nullish` (write `s.optional(s.nullable(X))`, sparingly) and no\n  `.catch()` (degrade an older stored shape with a `union` of the shapes, or\n  parse and fall back in code).\n\n## Input and output types\n\nA schema with a default or a `transform` has two types. `s.Infer` is the\noutput, after parsing; `s.InferInput` is what a caller provides. Export the\ninput type as `FooInput` wherever callers build partial values: constructor\nand factory parameters, config files, form state. fuz_app's codegen types an\naction's callers by the input and its handler by the output, so a defaulted\nfield is optional at the call site.\n\n```typescript\nexport type ChatJson = s.Infer<typeof ChatJson>; // all fields present\nexport type ChatJsonInput = s.InferInput<typeof ChatJson>; // defaulted fields omittable\n```\n\nzzz's Cells are the exemplar: a cell's schema spreads the base cell's entries\n(`cell_json_schema`) and its fields carry defaults, so a Cell hydrates from\npartial JSON.\n\n## Brands\n\n```typescript\n// fuz_app primitive_schemas.ts (gathered, written with `s.`)\nexport const Uuid = s.brand(s.pipe(s.string, s.uuid, s.to_lower_case), 'Uuid'); // either case in, lowercase out\nexport type Uuid = s.Infer<typeof Uuid>;\nexport const create_uuid = (): Uuid => crypto.randomUUID() as Uuid;\nexport const UuidWithDefault = s.with_default_fn(Uuid, create_uuid);\n```\n\n- **`s.brand` for an identifier or path that must have been validated.** A\n  branded value comes from a parse or a cast. `s.flavor` marks the type\n  without refusing plain values. Both change only the output type and return\n  the schema itself.\n- **The brand goes outermost**, after any step that changes the value\n  (`to_lower_case`, `transform`). A brand on an earlier step is dropped.\n- A brand of a branded schema (`s.brand(Path, 'DirPath')`) assigns to `Path`,\n  not the reverse.\n- **One fuz_schema install per app.** A second copy has its own brand types,\n  its own `SchemaMeta` augmentation, and its own `SchemaError` class, which is\n  why a library takes fuz_schema as a peer, at `>=` a floor (§Exported\n  schemas, ./npm-dependencies.md). The metadata itself is shared between\n  copies.\n\nWith no schema, use the `Flavored` and `Branded` types (see ./fuz-util.md\n§Types).\n\n## Composing objects\n\nThere are no `extend`, `pick`, `omit`, or `partial` helpers. An object schema's\n`def` is its entries, so a new schema is a spread:\n\n```typescript\nconst Admin = s.object({ ...User.def, role: s.literal('admin') }); // a later key overrides\nconst { password: _, ...public_entries } = User.def;\nconst PublicUser = s.object(public_entries);\nconst LooseUser = s.loose_object(User.def);\n// a refined object is a `pipe`: extend its bare base, then pipe\nconst Range = s.pipe(s.object({ ...Bounds.def, step: s.number }), s.check(in_order));\n```\n\nA `meta`, `message`, or `brand` on the base is not carried over. Reapply it.\n\n## Unions\n\n- **`s.tagged_union(key, options)` when one field decides the shape**;\n  `s.union` when none does, or when shapes mix with literals.\n- **Each option's discriminator is a single `s.literal`**: an option whose\n  discriminator is a `literals` or an `optional` is never picked, and the\n  types don't refuse it.\n- A failed `union` reports one issue naming its options.\n- **On untrusted recursive input a `union` whose options walk their children\n  before telling themselves apart costs time exponential in the depth**: use\n  `tagged_union`, or `s.memo_union` where there is no discriminant.\n- Recursion is `s.lazy(() => schema)`, with the schema typed `s.Schema<T>`,\n  or `s.Schema<T, TInput>` when it holds a default.\n- A registry that consumers extend validates when it is built, so a bad entry\n  fails at server init and not at request time (fuz_app's\n  `create_role_registry`).\n\n## Pipes, formats, and transforms\n\n- **`s.pipe(schema, ...steps)` stops at the first failing step**, so a later\n  `check` can assume the earlier ones passed. It is typed for up to four\n  steps; nest for more.\n- **UUIDs and timestamps use the formats**: `s.pipe(s.string, s.uuid)` and\n  `s.pipe(s.string, s.iso_datetime)` (fuz_app's `Uuid` and `Timestamp`). A\n  format serializes to the Rust side and a `regex` doesn't.\n- **There is no email or URL kind.** fuz_app's `Email` is a regex and a\n  length bound; fuz_util's `Url` checks `URL.canParse` and doesn't trim.\n- **An unbounded integer is `s.pipe(s.number, s.safe_integer)`**, as Zod's\n  `int()`. `s.integer` accepts integers past the safe range, so use it with\n  `min_value` and `max_value` that keep it inside. `s.number` refuses `NaN`\n  and the infinities. An integer read from a string (an environment\n  variable, a query parameter) is `s.pipe(s.string, s.to_integer(), …)`,\n  which reads Rust's integer grammar, not `Number`'s.\n- **`s.check(fn)` doesn't narrow.** A check keeps the type of the step before\n  it, even when `fn` is a type guard. A type with no schema of its own is\n  `s.pipe(s.unknown, s.check(is_my_type)) as s.Schema<MyType>`, sparingly.\n  Its second argument is the `expected` text of its issue, not a message:\n  `s.message(step, text)` sets the message.\n- **String lengths count UTF-16 units.** A wire string shared with a Rust\n  twin uses fuz_app's `bounded_string`, which the Rust spine counts the same\n  way.\n- **A `transform` doesn't serialize**, to output-side JSON Schema or to the\n  Rust side, and one at the root of an action or route output fails server\n  assembly. Keep transforms off outputs.\n- `s.record(value)` doesn't check its keys; `s.keyed_record(key, value)`\n  does.\n\n## No input, no output\n\n- An action with no input: a bare `s.void`. `s.optional(s.void)` isn't read\n  as void, so the dispatcher hands it `{}` and it refuses every call.\n- A `request_response` action with nothing to return: `s.literal(null)`. A\n  response always carries a `result`.\n- A notification's output: `s.void`.\n- A route with no body: `input: s.literal(null)`.\n\n## Metadata\n\n`meta(schema, {…})` (`@fuzdev/fuz_schema/meta.ts`) returns a copy carrying\nmetadata beside the schema, which stays `{kind, def, run}`. `description` is\nbuilt in. A consumer adds a key by declaration merging:\n\n```typescript\ndeclare module '@fuzdev/fuz_schema/meta.ts' {\n	interface SchemaMeta {\n		aliases?: Array<string>;\n	}\n}\n```\n\n- **A key holds JSON and isn't named like a JSON Schema keyword that asserts,\n  applies a subschema, or structures the document** (`type`, `pattern`,\n  `$ref`). `to_json_schema` copies every key into its output, and throws on\n  a value that isn't JSON and on such a key. Annotation names (`title`,\n  `examples`) are fine.\n- **Read security-relevant metadata with `collect_schema_meta`**, which reaches\n  every schema a value can pass through (pipe steps, union options, and with\n  `{structural: true}` object entries). `get_meta` reads only the schema it is\n  given, and `resolve_schema_meta` only the outer wrappers, so either can miss a\n  mark.\n- fuz_app's `sensitivity` key is the worked case: `'secret'` masks a value in\n  logs and surface snapshots, and either `'secret'` or `'personal'` keeps an\n  action input off the URL. It is read through `find_schema_sensitivity`. A\n  module that marks a field without importing fuz_app's env modules adds\n  `import type {} from '@fuzdev/fuz_app/sensitivity.ts';` for the declaration.\n\nTo walk a schema, switch on `schema.kind` or use the readers in\n`@fuzdev/fuz_schema/introspect.ts` (`unwrap_schema`, `get_schema_fields`)\nbefore hand-writing a walk. `message`, `brand`, `flavor`, and `meta` add no\n`kind` of their own.\n\n## Exported schemas\n\nA package whose `dist` ships schemas prints their types into its declarations.\nA schema that other schemas hold gets its type named once, so declarations\nprint the name and not the entries again:\n\n```typescript\nconst UserEntries = {\n	/** A doc comment on an entry is the field's doc in the inferred types. */\n	name: s.string,\n	age: s.optional(s.number)\n};\nexport interface UserSchema extends s.ObjectSchema<typeof UserEntries> {}\nexport const User: UserSchema = s.object(UserEntries);\nexport type User = s.Infer<typeof User>;\n```\n\nThe README's \"Exporting schemas from a library\" covers tagged unions, pipes, and\nnaming the output type.\n\n**Raise the peer range's floor on every fuz_schema upgrade.** A `dist` built\nagainst a fuz_schema that names a type prints that name, and over an older\ninstall `skipLibCheck` reads the missing name as `any`, with no error. A\nrelease that only prints a type under a new name isn't counted as breaking, so\nonly the floor holds a consumer to the version the declarations need.\n","/skills/fuz-stack/references/fuz-util.md":"---\ndescription: fuz_util — Result, error helpers, Logger, Timings, concurrency, DAG, type utilities\n---\n\n# fuz_util\n\n`@fuzdev/fuz_util` is the foundation library: no runtime dependencies, with\n`@fuzdev/fuz_schema` and `esm-env` as required peers. Import each module by\npath (`@fuzdev/fuz_util/result.ts`). This page is what to reach for and the\ntraps; each module's TSDoc is the reference, and the repo's\n[`CLAUDE.md`](https://github.com/fuzdev/fuz_util/blob/main/CLAUDE.md#which-module)\nsays which module fits a need this page doesn't cover (hashing, paths, CLI\nargs, LRU caches, seeded random).\n\nIt has no host modules: files, spawning, the network, watching, env, and argv\nare gro's (`@fuzdev/gro/fs.ts`, `spawn.ts`, `env.ts`). A fuz_util function\nthat needs the host takes it from its caller.\n\n## Result (`result.ts`)\n\n`Result<TValue, TError>` is `({ok: true} & TValue) | ({ok: false} & TError)`.\nThe data sits on the result itself, not under a wrapper.\n\n```typescript\nconst parse_config = (text: string): Result<{ value: Config }, { message: string }> => {\n	try {\n		return { ok: true, value: JSON.parse(text) };\n	} catch (e) {\n		return { ok: false, message: to_error_message(e) };\n	}\n};\n\nconst result = parse_config(text);\nif (result.ok) use(result.value);\nelse log.error(result.message);\n```\n\n- **`Result` for a failure the caller is expected to handle** (parsing,\n  validation, a missing file); an exception for a programmer mistake or a\n  failure nothing can act on.\n- **Hand-written results carry `{value}` on success and `{message}` on\n  failure**, the shape `unwrap(result)` reads (it returns `.value` or throws a\n  `ResultError` holding the result). A domain error adds a discriminating\n  `kind` beside the message (see ./dependency-injection.md §Layers). The\n  generated RPC clients return `Result<{value}, {error}>` with a JSON-RPC\n  error object.\n- `OK` and `NOT_OK` are the frozen results with no data. `unwrap_error`\n  returns the narrowed failure and throws on success.\n\n## Errors (`error.ts`)\n\n- **`to_error_message(value, fallback?)`** is the one normalizer for a caught\n  `unknown`: the `message` of an `Error`, else `fallback ?? String(value)`.\n- **`unreachable(value)`** ends an exhaustive match by throwing\n  `UnreachableError`. It is a call, so it fits where `throw` can't: a ternary,\n  Svelte markup.\n\n## Logger (`log.ts`)\n\n`new Logger('module')`, and `log.child('part')` for the label `module:part`.\nLevel, colors, and console are instance state: a child inherits from its\nparent until it sets its own, and `root` reaches the top of the chain.\n\n- **A shared library module takes its logger from its caller**; the label\n  belongs to the consumer. The rule, and where fuz_app's server modules\n  still default one, is in ./dependency-injection.md §Principles.\n- **`log.ts` reads no log variable and no stream: a root sets the\n  process-wide defaults once.** `configure_log_from_env(env, terminals)`\n  reads `PUBLIC_LOG_LEVEL` and decides colors, throwing on a level it\n  doesn't know; `configure_log_level` and `configure_log_colors` set each\n  alone. Every logger follows the call, those made before it included. gro\n  makes it for its commands and tasks; a server's entry makes its own\n  (fuz_forge's `server_main.ts`).\n- **Without that call `PUBLIC_LOG_LEVEL` does nothing**: the level is\n  `'debug'` in dev (`DEV` from `esm-env`) and `'info'` otherwise, and output\n  is plain. Levels run `off`, `error`, `warn`, `info`, `debug`.\n- **A repo's test setup calls `configure_log_level('off')`** from a vitest\n  `setupFiles` entry; the rule, and what a test that asserts on log output\n  does, is in ./testing-patterns.md §Structure.\n- `log_colors_detect` is the color rule: `FORCE_COLOR` decides when set,\n  then `NO_COLOR`, `NODE_DISABLE_COLORS`, `CLAUDECODE`, or `TERM=dumb` turn\n  color off, and otherwise it is on only when stdout and stderr are both\n  terminals. `print.ts`'s `st` is configured apart, with\n  `configure_print_colors`.\n\n## Timings (`timings.ts`)\n\n`const stop = timings.start('key')`, then `stop()` returns the elapsed\nmilliseconds and records them. `Timings` never logs;\n`print_timings(timings, log)` (`print.ts`) does, at `debug`, so nothing\nprints at the production default. Starting a key that is still\nrunning records under `key_2`; starting one that has stopped overwrites its\ntiming. Gro's `TaskContext` carries one.\n\n## Concurrency (`async.ts`)\n\nThree bounded runners over an iterable. Each takes `concurrency >= 1`, calls\n`fn(item, index)`, and accepts an `AbortSignal`.\n\n| Function                 | Results        | On a rejection                   |\n| ------------------------ | -------------- | -------------------------------- |\n| `each_concurrent`        | none           | stops starting items and rejects |\n| `map_concurrent`         | in input order | stops starting items and rejects |\n| `map_concurrent_settled` | settlements    | keeps going                      |\n\n**Nothing is cancelled**: calls already in flight run on and their outcomes\nare dropped. On abort the first two reject with the signal's reason. The\nsettled form resolves on abort too, with what finished: completed items keep\ntheir settlements, in-flight ones reject with the abort reason, and items\nnever started are absent, so the array can be shorter than the input.\n\nAlso: `AsyncSemaphore(permits)` to bound an arbitrary code path\n(`await acquire()`, then `try` with `release()` in `finally`; `Infinity` turns\nthe limit off without touching call sites), `wait(ms)`, and `AsyncStatus` for\nUI state.\n\n## DAG (`dag.ts`)\n\n`run_dag({nodes, execute, max_concurrency?, stop_on_failure?})` runs nodes that\nname their `depends_on`, in parallel where the graph allows. `execute` throws\nto fail a node, which skips the nodes that depend on it and, unless\n`stop_on_failure` is `false`, every node not yet started. A failed node and an\ninvalid graph are reported in the result (`success`, `results` by id), not\nthrown.\n\n## DOM (`dom.ts`)\n\n`swallow(event, immediate = true, preventDefault = true)` prevents the default\nand stops propagation in one call; when to use it is in ./svelte-patterns.md\n§Events.\n\n## Types\n\n**Nominal types** come from `@fuzdev/fuz_schema/schema.ts`, beside the\nschema helpers that produce them.\n\n- **`Flavored<TValue, TName>` is the default.** The mark is optional, so a\n  plain value assigns without a cast and two different flavors don't assign to\n  each other. Use it for identifiers and units: fuz_util's `PathId`.\n- **`Branded<TValue, TName>` when a bare value must not pass.** A value gets\n  the type from a parse, a guard, or a cast: fuz_util's `FactHash`.\n- **With a schema, mark the schema**: `s.flavor(s.string, 'GitBranch')` or\n  `s.brand(…)`, and infer the type (see ./fuz-schema.md §Brands). A\n  `Flavored<s.Infer<typeof X>, 'X'>` alias over an unmarked schema (fuz_util's\n  `Url`, gro's `InputPath`) types the alias only: a schema composed from `X`\n  outputs the plain type. New code marks the schema.\n\n**From `types.ts`**: `OmitStrict<T, K>` in place of `Omit`, which accepts keys\nthat don't exist, so a typo compiles. `Assignable<T, K>` strips `readonly` for\nan initializer that must write a readonly field. `ClassConstructor<T>` and\n`ArrayElement<T>` do what they say.\n\n**Don't model new code on** `PickUnion`, `KeyofUnion`, `PartialExcept`,\n`PartialOnly`, `PartialValues`, `NotNull`, or `Defined`, which have next to no\ncallers. Write the mapped type inline until a need recurs.\n","/skills/fuz-stack/references/holds.md":`---
description: Holds — the forms a rule takes below prose (types, lints, boot refusals, censuses, byte copies, drift gates, ledgers, audits), how each fails, how to add one
---

# Holds

A rule in a doc depends on someone reading it. A hold is whatever stops a
failure or catches it, and a rule gets stronger when it gains a lower form: a
check that holds it, or a structure that makes it unnecessary. The
[coherence pages](https://docs.fuz.dev/coherence) list what holds each kind
of failure across the stack. This reference is the forms a hold takes in
code, how each one fails, and how to add one.

## Pick the lowest form that can state the rule

1. **Shape**: a type or structure in which the wrong thing can't be written.
2. **Tool**: a lint, a census, or a gate that gives a verdict.
3. **Written**: a rule in a skill or a \`CLAUDE.md\`, with its reason.

A rule that can be a type is not left as a census, and one that can be a
census is not left as prose. When a doc states a rule, it says which of the
three holds it.

## The forms

### Type or structure

- **A required field with no default.** A capability flag every backend
  config must state has no default, so adding one fails compilation until
  each config answers (fuz_app's mount flags).
- **A table keyed by a closed set**: a \`Record\` over the union, a \`match\`
  with no wildcard. A new member with no entry doesn't compile.
- **An input that can't be forged.** A function takes the request context
  and builds the caller inside, so a caller with more reach than the request
  has can't be expressed (fuz_app's one cell read). A prepared statement
  takes \`&'static str\`, which a \`format!\` result can't be.
- **The safe operation is the only one.** A hash type whose \`PartialEq\`
  compares in constant time (\`fuz_crypto\`'s \`ContentHash\`) leaves no
  variable-time compare to reach for.
- **Isolate by crate.** A weakened implementation lives in a test-only
  crate, and an audit of the dependency graph proves it can't reach a shipped
  binary (./rust-patterns.md §Test injection).

How it fails: it reaches only what a type can state, and a cast goes around
it. An optional field whose absence means "any" is the opposite of this form:
write the open case out, so it can be searched for.

### Lint

- **Ban the lenient call** with clippy's \`disallowed-methods\` and
  \`disallowed-types\`, each with its reason (./rust-patterns.md §Lints).
- **Suppress with \`#[expect(lint, reason = "…")]\`**, which warns once its
  lint stops firing, where \`#[allow]\` stays forever.

How it fails:

- A disallowed path whose crate isn't linked is skipped silently, and a
  misspelled item in a linked crate is only a warning that \`-D warnings\`
  doesn't promote. Pin the entries with a test that has positive controls
  (fuz's request-reads census).
- A crate's own \`clippy.toml\` replaces the workspace's, and a crate's own
  \`[lints]\` table replaces the workspace's whole. A test or an audit holds
  each copy to the original.
- TypeScript lint runs in CI and at publish, not in the default \`gro check\`,
  so a TS lint rule reports after the commit unless the check is run with
  \`--lint\`.

### Boot refusal

A server refuses to start on a configuration that would be unsafe, with an
exit code and the fix (./rust-spine.md). It holds only the cases someone
enumerated: a new security-relevant variable needs its own refusal.

### Census

A test that walks every subject of a rule and fails on one the rule doesn't
cover. The stack's most used form.

- **Discover the subjects, never list them.** Read them from the tree, a
  registry, a manifest, or the live schema. A hand-kept list of subjects is
  the thing a census replaces.
- **Fail both ways**: a subject with no entry, and an entry with no subject.
  A stale entry is how a rule quietly stops applying.
- **An exemption is a row with a reason**, in a table the census reads. An
  exemption that no longer applies fails, and so does one that repeats an
  inherited row.
- **Say what it can't see.** A census over source text misses a read through
  an alias; one over a declared surface misses what is mounted off it. The
  module doc says so.
- **A census holds a declaration, not the behavior behind it.** Pair it with
  a runner where the behavior matters: fuz_app's id-access census says every
  id field declares its check, and its seeded-foreign runner sends another
  account's id to each one.
- **It runs in the default gate and reads only its own repo.**

Exemplars: each \`*_COLUMNS\` const against the live table (./db-patterns.md);
every module under \`testing/\` carrying the production guard; every
side-effecting method with a rate class; a CI job's package list against the
crates that have such tests (\`fuz_audit\`'s \`test_targets.rs\`); each of gro's
box promises with a test and a kept fault.

### Byte-equal copy

A table or SQL text that two repos read is one file and a byte-identical
copy, with a compare between them and a census that fails a table with
neither a twin nor a named exemption (./twin-impl.md §Enforcement).

How it fails: the compare needs both checkouts, so it runs where both are,
and that is not either repo's push CI. Each side's own test over its copy
runs on a push; the compare runs with the cross-backend projects. Edit both
copies in one change, and know which run will tell you.

### Generated-file drift

Generated files are committed, and \`gro gen --check\` fails when one differs
from what its genfile writes (./code-generation.md). It holds the file to the
generator, not the generator to the truth: read a regenerated diff for what
it now says.

### Doc-held test

A test reads a table, a list, or a sentence off a doc and holds the code to
it both ways: a code path with no row fails, and so does a row with no code
path. fuz_app reads its credential-gate list and its cell verb table from
\`docs/security.md\`; gro's escape suite quotes the sentence of its docs that
states each row.

How it fails: deleting or rewording a quoted sentence fails, but a sentence
added beside it that qualifies it passes, and so does a row removed from the
doc and the code together. The doc's diff is reviewed as a change to the
rule.

### Snapshot

A committed rendering of a surface (routes, methods, auth shapes), compared
on every run. Regenerating it accepts whatever the code now does, so the
review of that diff is the hold. Pair it with invariants that don't depend
on the snapshot: no public mutation outside an allowlist, no test-only
method on the surface.

### Self-cleaning ledger

A declared exception that fails both ways: when the thing happens
undeclared, and when a declared one stops happening. Declared skips, known
divergences between twins, an expected failure with a tracking id, an
allowed error log with its reason. Nothing is skipped by hand
(./testing-patterns.md §Structure, ./twin-impl.md §Enforcement).

### Release audit

A check over what ships, not over the source: the dependency graph of each
shipped binary, with every feature on, refused a test-only crate, a
forbidden crate, or a test feature on a release edge
(\`cargo xtask check-release\`, ./rust-spine.md). It runs in the CI of
the workspaces that ship a binary built on fuz's crates.

### Invariant after every test

A check the harness runs when each test finishes, for what no test thought
to assert: the database's invariants, an error logged and not declared, a
stub reached that should not have been (fuz_app's \`testing/\` library). A
test that breaks one on purpose opts out by name, with a reason.

## Adding a hold

1. **State the rule in one sentence, in both directions.** "Every X has a
   Y, and every Y names an X."
2. **Take the lowest form that can state it.**
3. **Discover the subjects.**
4. **Prove it can fail**: the hold's own tests include a planted violation
   it must catch (an expected-failure case, a positive control row, a kept
   fault; ./test-strategy.md §Kept faults).
5. **Give exemptions reasons, and make a stale one fail.**
6. **Say in its doc comment where it runs and what it leaves out.** A hold
   that needs another checkout, a server, or a scheduled run is not a push
   gate, and its doc says which run it is.
`,"/skills/fuz-stack/references/mdz.md":"---\ndescription: mdz dialect — what parses, authoring traps, the rendering seam, autolinks, preprocessor\n---\n\n# mdz — Small and Strict Markdown Dialect\n\n`mdz` (`@fuzdev/mdz`) is a small, unambiguous markdown grammar. It renders\n**TSDoc prose** on docs sites, **`<Mdz>` content** with embedded Svelte\ncomponents, and **text that streams in**, such as LLM output.\n\n**It is a dialect, not a CommonMark or GFM superset.** Ambiguous input stays\nliteral text. Don't assume a feature because GFM has it.\n\n## What parses\n\n| Feature                | Syntax                                                                                                                                 |\n| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |\n| Inline code            | a span between single backticks, on one line                                                                                           |\n| Bold / italic / strike | `**bold**`, `_italic_`, `~~strike~~`                                                                                                   |\n| Links                  | URLs, `./relative` and `../relative` (autolinked after whitespace or `(`), `[text](url)`                                               |\n| Headings               | `#` to `######` at column 0, with a slugified `id`                                                                                     |\n| Lists                  | `- item` and `1. item` at column 0; indent nests; block children go on indented lines                                                  |\n| Blockquotes            | `> ` on every line; nest with `>>`; a bare `>` is the paragraph break inside a quote                                                   |\n| Code blocks            | fenced, optional language; an unclosed fence runs to the end                                                                           |\n| Horizontal rule        | `---` alone on a line                                                                                                                  |\n| Tables                 | rows with a leading and a trailing pipe, and a `---` delimiter row whose colons set alignment; cells are inline-only                   |\n| Components / elements  | `<Alert status=\"error\">…</Alert>`, `<aside class=\"box\">…</aside>`, when registered                                                    |\n| Paragraphs             | a blank line separates; a single newline is a soft break                                                                               |\n\nThe normative reference is mdz's\n[grammar page](https://mdz.fuz.dev/docs/usage/grammar), which ends with a table\nof what differs from CommonMark and GFM.\n\n## Authoring traps\n\n- **Emphasis sits at word boundaries, with no space inside.** `**`, `_`,\n  and `~~` share one rule: an opener can't follow a letter or digit or\n  precede whitespace, a closer can't follow whitespace or precede a letter\n  or digit, and the first closer candidate decides. So intraword emphasis\n  (`foo**bar**baz`, `**404**s`) and inner-spaced emphasis (`** x **`) stay\n  literal, and so does `snake_case`. For the rare intraword case, use a\n  registered `<strong>` or `<em>` element. Single `*` and `~` are always\n  literal.\n- **A boundary `_` can run across a code span** to the next boundary `_`:\n  backtick identifiers that begin or end with an underscore.\n- **A code span can't cross a line break**, and there are no double-backtick\n  spans.\n- **A fence's info string is one word, right after the backticks.** With a\n  second word (`ts {3}`), or a space before the first, the line isn't a fence,\n  and the closing fence opens a block that swallows what follows.\n- **A wrapped line that starts with a block marker becomes a block.** When\n  hard-wrapping prose, don't let a line begin with `- `, `1. `, `# `, `> `,\n  or `---`.\n- **A list item's wrapped line is indented.** An unindented line after an\n  item ends the list and starts a paragraph.\n- **A bare `./x` or `../x` is a link** at the start of a line, after\n  whitespace, or directly after a `(`, whose parens stay text. Glued to a\n  word, an `=`, or a quote it stays literal (`foo(./x)`, `x=./y`). When a\n  path is written bare and when backticked: ./path-references.md.\n- **A bare path or URL keeps a `'`, `*`, `_`, or `~` that follows it.**\n  `./foo.md's` links to a file ending in `'s`, and a closing `**` or `_`\n  directly after the path joins the link (`**see ./foo.md**` leaves the bold\n  open). Reword so that another word comes between. Sentence punctuation after\n  it is trimmed and is fine.\n- **`*` and `+` are not bullets**, and there are no task lists, setext\n  headings, reference links, images, or link titles.\n- **A backslash escapes nothing** outside a table cell, and an HTML entity\n  stays as written. A literal delimiter goes in a code span.\n- **A blockquote has no lazy continuation.** A line without `>` ends it.\n- **A table row needs both outer pipes.** A header and delimiter that\n  disagree on column count stay a paragraph. Inside a cell, inline code\n  protects a pipe, and backslash-pipe is the one escape.\n- **A tag that fails to parse stays literal, whole.** Attribute values are\n  quoted strings or absent (`<input disabled />`). An unquoted value,\n  `a={5}`, spaces around `=`, a duplicate name, or a newline inside the open\n  tag sends the entire tag to text.\n- **An unregistered tag renders a visible placeholder**, not an error. mdz\n  ships no default registry.\n\n## Attributes are filtered\n\n- **Elements** keep only `class`, `title`, `lang`, `dir`, `role`, and\n  `aria-label`, `aria-hidden`, `aria-describedby`, `aria-labelledby`.\n  Anything else is dropped, with a DEV warning naming it.\n- **Components receive only the attributes named in their registered\n  `props`.** A bare registry entry gets none, and `props: 'all'` passes every\n  attribute, as an untyped `string | true`.\n\nmdz does no HTML sanitization beyond this, and only registered tags render, so\nregistering is the trust decision. For untrusted content name only props the\ncomponent treats safely, and leave out `script` and `style`.\n\n## Rendering: plain by default, inject richer\n\nCore renders inline code as `<code>` and blocks as `<pre><code>`. A consumer\ninjects richer renderers through getter contexts in\n`@fuzdev/mdz/mdz_contexts.ts`, set by `MdzRoot` props or by\n`mdz_set_context_with_fallback(context, () => value)`:\n\n- `mdz_code_context`: a component for inline code, taking `{reference}`.\n  fuz_ui's `DocsLink` fits it.\n- `mdz_codeblock_context`: a component taking `{lang, content}`. fuz_code's\n  `Code` fits it.\n- `mdz_components_context` and `mdz_elements_context`: the registries, each\n  component entry a component or `{component, props}`.\n- `mdz_base_context`: the base for `./relative` links, also the `base` prop\n  on `Mdz`.\n\nNewlines are kept in text nodes and collapse by default. The `whitespace`\nprop on `Mdz`, `MdzStream`, and `MdzPrecompiled` sets `pre-line` (every\nnewline breaks, for chat input) or `pre-wrap`.\n\n## Backticked identifiers become API links\n\nmdz has no syntax for this. On an API docs page fuz_ui injects `DocsLink` as\nthe inline-code renderer, and `DocsLink` looks the span's text up in the\n`Library` in context: a match renders a link (what matches is in\n./tsdoc-comments.md §Links), and anything else stays `<code>`. So a\nbackticked identifier in TSDoc links on the API pages and is inert\neverywhere else, a tome page included, unless the page injects `DocsLink`\nas `mdz_code_context` itself.\n\n## Static content compiles at build time\n\n`svelte_preprocess_mdz` (`@fuzdev/mdz/svelte_preprocess_mdz.ts`), which every\nsite that uses mdz lists in its `sveltekit({preprocess})`, compiles an `<Mdz>`\nwhose `content` is static (a string, a top-level `const`, or a ternary of them)\ninto `<MdzPrecompiled>` markup. Dynamic content is left for the runtime. **It\ndoesn't see an enclosing `MdzRoot`**, so mirror its components, elements, and\ncode renderers in the options: a missing code renderer compiles to plain\n`<code>` or `<pre><code>`, and a missing component or element leaves that `Mdz`\nto the runtime. Put a relative link's `base` on the `Mdz` itself.\n\n## Sync or streaming\n\nTwo parsers share the grammar, and tests hold them to each other.\n`mdz_parse(content)` (`@fuzdev/mdz/mdz.ts`, returning `Array<MdzNode>`) and\n`Mdz.svelte` take a whole string. `MdzStreamParser` and `MdzStream.svelte` take\nappend-only chunks, and the parser emits opcodes for a renderer to apply: they\nnever re-parse, and a correction to what was already emitted is a bounded,\nlocal opcode. Stream only when rendering partial input as it arrives.\n","/skills/fuz-stack/references/npm-dependencies.md":"---\ndescription: Approved external npm packages for TS/Svelte repos, and peer vs dependency vs dev\n---\n\n# Approved npm Dependencies\n\nThe external npm packages the stack's TS and Svelte repos use. Prefer these,\nand reach outside only with explicit approval (§Adding a dependency).\n\nEach repo's `package.json` is the source of truth. This list is kept by hand\nand leaves out what only one repo's domain needs (a map library, an editor\nextension's typings, a benchmark's reference implementations). The stack's own\npackages (the `@fuzdev` and `@ryanatkn` scopes, `svelte-docinfo`) are internal\nand not listed.\n\n## The list\n\n- **Language and build**: `typescript`, `tslib`, `svelte`, `@sveltejs/kit`,\n  `@sveltejs/vite-plugin-svelte`, `@sveltejs/adapter-static`,\n  `@sveltejs/package`, `svelte-check`, `svelte2tsx`, `vite`, `vitest`, `jsdom`\n- **Lint**: `eslint`, `eslint-plugin-svelte`, `typescript-eslint`; `@eslint/js`\n  and `globals` only inside the shared `@ryanatkn/eslint-config`\n- **Release**: `@changesets/changelog-git`, `@changesets/types`\n- **Types**: `@types/node`, `@types/estree`, `@types/pg`, `@types/ws`,\n  `@types/picomatch`, `@standard-schema/spec`\n- **Runtime utilities**: `esm-env` (the `DEV` and `BROWSER` flags), `date-fns`\n- **Parsing and source edits**: `zimmerframe` (AST walker), `magic-string`,\n  `acorn`, `acorn-jsx`, `@sveltejs/acorn-typescript`, `@webref/css` (CSS\n  reference data), `@jridgewell/trace-mapping`\n- **Server** (fuz_app's optional peers): `hono`, `@hono/node-server`,\n  `@hono/bun`, `pg`, `@electric-sql/pglite`,\n  `@node-rs/argon2`, `ws`\n- **Tooling internals**: `chokidar` (gro); `picomatch`,\n  `tinyglobby`, and `commander` (svelte-docinfo)\n\n**Not for app code**:\n\n- `prettier` and `prettier-plugin-svelte` are retired. tsv formats every repo\n  through `gro format`.\n- Other schema libraries (`zod`, `valibot`, `arktype`, `typebox`, and the\n  rest of fuz_schema's baselines) and equality helpers (`dequal`,\n  `fast-deep-equal`) appear only as benchmark baselines in fuz_schema and\n  fuz_util.\n- A new CLI in TS parses with fuz_util's `args_parse`, not a parser package\n  (see ./task-patterns.md §Args). `commander` stays where it is.\n\n## Adding a dependency\n\nPrefer a web standard, then the platform's own module, then this list.\n\n- **In code gro runs** (a task, a genfile, `gro.config.ts`) **the platform\n  module is a gro host module** (`@fuzdev/gro/fs.ts`, `spawn.ts`, `env.ts`):\n  a `node:` import fails on gro, which runs the config, the\n  genfiles, and each task the policy file lists. The host modules replace\n  the `node:` built-ins one at a time, each with a Node implementation and\n  gro's behind one import.\n- **In code only Node runs** (a server, a Vite plugin) it is the `node:`\n  built-in.\n- **Code that fetches takes `fetch` as a dep.** gro has no `fetch` global:\n  it is `net.fetch`, an import of the `net` host module, built on the Node\n  gro and not yet on gro.\n- **New scripts and tasks run through gro** (or the Node gro,\n  ./task-patterns.md §The policy file and grants), never on Deno.\n\n**A new package needs the maintainer's explicit approval, however small and in\nany dependency field.** Propose its name, its purpose, what it replaces or\nenables, and its rough size and transitive footprint, and wait. Upgrades are\nthe maintainer's.\nRemoving a dependency nothing uses is pre-authorized: check that nothing\nreferences it (build scripts and re-exports included), drop it, say so, and\ndrop it from this list if that was its last user.\n\n## Peer, dependency, or dev\n\nFor a **published library** the field is a correctness decision. The test:\n_if a consumer ended up with a second copy of this package, would anything\nbreak?_ Yes means a peer. No, but published code imports it, means\n`dependencies`. Only the build or tests see it means `devDependencies`.\n\n- **`peerDependencies`**: anything that must be one instance in the\n  consumer's tree. That is a framework host (`svelte`, `@sveltejs/kit`) and\n  anything whose values or types cross the library's API: `@fuzdev/fuz_schema`\n  schemas, `esm-env` flags, the other `@fuzdev` libraries. Two copies break\n  `instanceof`, Svelte context keys, fuz_schema's brand types, and the\n  dev/prod gate. List it in `devDependencies` too, so the library's own build\n  resolves it: a fuz_schema peer is `>=` a floor, and its dev range is `^` the\n  same version.\n- **An optional peer** (`peerDependenciesMeta`) is for a path many consumers\n  skip: a preprocessor, a server adapter, a module reached only by deep\n  import. A singleton may be optional only when a _required_ peer already\n  brings it in: `svelte` and `@sveltejs/kit` both depend on `esm-env`, so a\n  library requiring either can leave `esm-env` optional (mdz, fuz_ui). With\n  no such peer it is required (fuz_code), and npm installs it for the\n  consumer. A types-only package erased at build (`@types/estree`) can be an\n  optional peer either way.\n- **`dependencies`**: an implementation detail the library imports and never\n  hands across its API, such as the `magic-string` and `zimmerframe` inside a\n  Svelte preprocessor, or `svelte/compiler` used purely as a parser\n  (fuz_css). Never leave something published code imports in\n  `devDependencies` alone: every consumer that reaches the path breaks.\n- **`devDependencies`**: build and test only, never in `dist`.\n\n**An app, site, or template is not a library.** Nothing installs it, so\neverything is `dependencies` or `devDependencies`. An app that is also\npackaged as a library (zzz) classifies its imports as a library does.\n","/skills/fuz-stack/references/path-references.md":"---\ndescription: Path typography in docs (navigable vs module vs code-shaped), import specifier rules, and case-sensitive path patterns\n---\n\n# Path References\n\nIn prose, the typography says what a path is: a **file you can navigate to**\nis bare, and a **code identifier** is backticked. mdz turns a bare `./` or\n`../` path into a link, so the wrong form is a broken link or a dead\nreference.\n\n## Navigable paths are bare\n\n- `./foo` and `../foo` are relative to the file they appear in.\n- A path anchored at the workspace root through the home directory\n  (`~/<workspace>/foo`) reads the same at any depth. Prefer it to a deep\n  `../../foo`, but not in content that a site publishes, where it leaks the\n  author's layout and resolves for no reader.\n\n**A bare path is a promise that it resolves on disk.** A path that is only an\nillustration goes in backticks, which mean \"literal, don't follow\": a\nconceptual location (`./build/`), an example, an import quoted in prose.\n\n- **No `'`, `*`, `_`, or `~` glued to a bare path**: mdz reads it as part of\n  the path. Reword or backtick. The cases, and where a path links or stays\n  text, are in ./mdz.md §Authoring traps.\n- **Don't backtick a navigable target.** A backticked workspace path reads as\n  an identifier and links nothing. TSDoc is the exception (./tsdoc-comments.md\n  §Links).\n- **Link syntax is for text that isn't the path**:\n  `[@fuzdev/fuz_app](../../fuz_app)`. In a doc that only GitHub or npm\n  renders, such as a README, a bare path isn't a link, and `[path](path)` is\n  how to make one.\n\n## Modules are backticked and `src/lib`-relative\n\nA reference to a module in the same repo is its path under `src/lib`, in\nbackticks: `auth/account_schema.ts`. The backticks frame an identifier,\nso a `./`, a `../`, or a `src/lib/` prefix contradicts them.\n\n```\n✅ `server/upload_route.ts`\n❌ `src/lib/server/upload_route.ts`   redundant prefix\n❌ `./src/lib/server/upload_route.ts` prefix plus ./\n❌ `../server/upload_route.ts`        traversal inside backticks\n❌ `./classroom_service.ts`           self-relative inside backticks\n```\n\n- From outside `src/lib` (a root `CLAUDE.md`, `docs/`), include the prefix so\n  the reference is unambiguous: `src/lib/auth/CLAUDE.md`.\n- A section reference puts `§Heading` outside the backticks.\n- This form is same-repo only. A backticked path into another repo, or one\n  that is deliberately literal, stays as written.\n\n## Code-shaped non-paths are backticked\n\nCommands (`gro check`, `npm run build`), top-level project files\n(`package.json`, `vite.config.ts`), and system locations (`~/.fuz/`).\n\n## Other repos\n\nPoint at a sibling repo with a bare navigable path\n(`../other-repo/src/lib/foo.ts`). For a published package's module, the\nimport specifier is the reference: `@scope/pkg/foo.ts`.\n\n- **TSDoc never points outside its repo.** Source comments render into\n  published API docs, where the package has no siblings. Credit outside work\n  in prose or with a URL. A twin is named by its crate or package and file,\n  not by a path to it.\n\n## Docs rendered on a website\n\nA doc published through mdz, as this skill is on docs.fuz.dev, links what an\neditor only displays:\n\n- **Backtick every `./` and `../` example that isn't a real `.md` file\n  beside the doc.** Bare relative `.md` links are rewritten to routes; any\n  other bare relative path becomes a broken link.\n- A `~/` path isn't linked: mdz links only `./` and `../`.\n- mdz's other traps for prose are in ./mdz.md §Authoring traps.\n\n## Import specifiers\n\nIn source, an import names the real file and picks its form by whether the\nmodule ships.\n\n- **The real source extension**: `./foo.ts`, `./Foo.svelte`,\n  `./state.svelte.ts`. Never `./foo` or `./foo.js` for a `.ts` file. gro\n  resolves exactly the file named: nothing is probed, and `.js` never maps\n  to `.ts`. The build rewrites relative `.ts` to `.js` in `dist`.\n- **`src/lib` imports relatively, always.** `#lib` resolves against whichever\n  package imports it, so library code that is generated or injected into a\n  consumer would point at the consumer's `src/lib`. Code a preprocessor or\n  generator emits for a consumer uses the package name\n  (`@fuzdev/<pkg>/…`).\n- **Outside `src/lib`, reach into it with `#lib/*`, and into another\n  directory of `src/routes` with `#routes/*`** (`#lib/db/db.ts`,\n  `#routes/library.ts`), the `package.json` subpath imports\n  (`\"imports\": {\"#lib/*\": \"./src/lib/*\", \"#routes/*\": \"./src/routes/*\"}`).\n  That covers routes, tests, servers started outside Vite, benchmarks, and\n  `gro run` scripts: it resolves under Vite, Node, Bun, and gro. A file in\n  the same directory is imported relatively (`./tomes.ts`), and so are a\n  test's own helpers.\n- **Another package is `@fuzdev/<pkg>/sub.ts`**, resolved through that\n  package's `exports`. A package with no subpath exports\n  (`@fuzdev/blake3-wasm`) is imported by its bare name.\n- **SvelteKit 3 has no `$lib`**, and `$routes` is a deprecated kit `alias`\n  entry. `$app/*` stays, except `$app/environment` (use `$app/env`). `$env/*`\n  is deprecated: env goes through `$app/env/public` and `$app/env/private`,\n  which export only the variables declared in `src/env.ts` with\n  `defineEnvVars`.\n- The shared eslint config warns on `$lib` and `$routes` everywhere and on\n  `#lib` and `#routes` inside `src/lib`. It doesn't see an inline\n  `import('#lib/…')` in a type position, so keep those out of `src/lib` in\n  review.\n\n## Path patterns match by case\n\nA glob or ignore pattern matches names in the case they have on disk, on\nevery OS: `gro format`'s patterns, gen `inputs`, and the ignore files tsv\nreads (`.gitignore`, `.formatignore`, `.prettierignore`). Case folding\nbelongs to a filesystem, not an OS (a macOS volume can be case-sensitive, and a\ndirectory on Linux can fold), so a pattern that relied on it would name\ndifferent files on different machines. Write it in the case on disk.\n\n- **Ignore-file patterns and gen `inputs` compare as text and never fold.**\n  tsv's matcher is case-sensitive where git on macOS and Windows is not\n  (`core.ignorecase`), and gen `inputs.patterns` go through the same\n  matcher; `inputs.files` are compared to the changed file's path exactly.\n- **For `gro format`, a named file and a glob's directories up to its first\n  wildcard resolve through the filesystem**, which accepts any case it folds\n  (`gro format src/Lib/foo.ts` on a folding volume finds `src/lib/foo.ts`).\n  Past the first wildcard nothing folds, even on a folding volume:\n  `src/**/*.TS` doesn't match `a.ts`, and `src/*/Lib/*.ts` doesn't match\n  `src/x/lib/a.ts`, as in the shell.\n","/skills/fuz-stack/references/rust-dependencies.md":"---\ndescription: Approved external crate allowlist, manifest conventions, isolate-by-crate\n---\n\n# Approved Rust Dependencies\n\nThe external crates the ecosystem's Rust workspaces may use. Prefer std, then\nthis list; anything else needs approval (§Adding a dependency). Inside the\necosystem the list is a gate; for an external adopter it's advice.\n\nIt mirrors the union of the workspaces' manifests, and each workspace takes a\nsmall subset. When this list and a manifest disagree, the manifest is the fact\nand this list gets fixed. Path deps on a sibling checkout aren't dependencies\nin this sense. Workspaces of another paradigm (a game, a native window host)\nkeep their own lists.\n\n## The list\n\nA crate with no note does the obvious thing. A note is a rule for using it.\n\n**Serialization** — `serde`, `serde_json`, `hex`, `base64`\n\n- `serde_json` takes `float_roundtrip` wherever a float crosses a TS ↔ Rust\n  wire, so a decimal parses to the same double `JSON.parse` gives. Features\n  that change its behavior (`preserve_order`, `arbitrary_precision`) never go\n  in a crate published as a library: features unify, so they would change\n  every consumer's `serde_json`.\n- `postcard` — compact binary records (fuzd's socket wire, pglet's storage)\n- `toml` — parse-only features (`std`, `serde`, `parse`), for reading a\n  declarative registry\n- `zmij` — shortest round-trip `f64` formatting, called directly so a shipped\n  crate needn't link `serde_json` for it (tsv)\n\n**Core** — `thiserror`, `time`, `uuid`, `semver`, `url`, `tempfile`,\n`futures` / `futures-util` (`BoxFuture`, sinks and streams), `bytes`,\n`smallvec`, `similar` (text diffs in debug tooling), `unicode-ident` /\n`unicode-segmentation` / `unicode-width`\n\n- `bumpalo` — arena allocation in dev tooling, `Bump` alone through its\n  safe API (see ./rust-perf.md §Stores and arenas)\n- `phf` — compile-time perfect-hash keyword tables\n- `crc32fast` — storage page checksums (pglet)\n- `lru` — bounds a map an attacker can grow by enumerating keys (the\n  `RateLimiter`) or a cache\n\n**Async and network** — `tokio`, `tokio-util` (`CancellationToken`,\n`TaskTracker`), `axum`, `tower` / `tower-http`, `reqwest`\n\n- `hyper` / `hyper-util` — named directly only where a server owns its accept\n  loop (`fuz_http::serve_with_shutdown`); kept on the versions axum links\n- `tungstenite`, `tokio-tungstenite` — named directly for the spine's own\n  server WebSocket (`fuz_realtime::WsSocket`), which sends a large message as\n  fragments, as axum's socket can't, and tells an oversized message from\n  other read errors by the error's type; kept together, on the versions axum\n  links\n- `rustls`, `rustls-graviola`, `graviola` — `reqwest` is wired\n  `rustls-no-provider` and the process installs one provider itself, never\n  `aws-lc-sys` (a C library behind a cmake build), so binaries cross-compile\n  to static musl. `fuz_sys::tls` installs `rustls-graviola` (pure Rust, with\n  a post-quantum hybrid key exchange), with `graviola` named directly for\n  its CPU-support check and for verifying npm registry signatures\n  (`fuz_npm`). zap installs `ring` in a module of its own.\n- `socket2` — sockets of a family std can't make, in tests\n- `http-body-util` — reading response bodies in a server's tests\n\n**Concurrency** — `parking_lot` (see ./rust-perf.md §Locks)\n\n**Database** — `tokio-postgres`, `deadpool-postgres`\n\n**Crypto** — `blake3`, `argon2`, `ed25519-dalek`, `hmac` / `sha2`, `subtle`\n(constant-time compare), `zeroize`\n\n- `sha1` — only where a protocol or web API mandates it: TURN credentials\n  (HMAC-SHA1), Web Crypto's `SHA-1` digest\n- `getrandom` — the source for new randomness\n- `rand` — pinned to the line `ed25519-dalek` requires, for key generation\n  only; new code uses `getrandom`\n- `ring` — zap's TLS provider, and its SHA-512 since it is already in the\n  graph, behind one wrapper module so the backend swaps in one place\n\n**Filesystem and OS** — `tar`, `flate2`, `notify`\n\n- `nix` — the default for syscall wrappers (`flock`, permissions, signals)\n- `rustix` — safe syscalls `nix` lacks (xattr reads, `tcflush`)\n- `libc` — raw types and constants neither wraps (PTY, syscall numbers for a\n  filter). Don't use two of the three for one job.\n- `landlock`, `seccompiler` — the kernel box (see ./rust-patterns.md\n  §Kernel box)\n- `flate2` takes the `zlib-rs` backend, set at the workspace so one backend\n  compiles\n- `brotli` — decodes `br` bodies in gro's `net.fetch`, as `deno_web` already\n  links it\n- `memchr` — the boundary search in gro's `formData()` parse, at the version\n  other crates already link\n\n**CLI** — `argh` (see ./rust-patterns.md §CLI)\n\n**Logging** — `tracing`; `tracing-subscriber` and `tracing-appender` are\nconsumed through `fuz_sys::logging`, not per consumer (a test may take\n`tracing-subscriber` as a dev-dep to capture logs)\n\n**WASM, N-API, and JS hosts** (see ./wasm-patterns.md)\n\n- `wasm-bindgen`, `js-sys` — pin `wasm-bindgen` exactly where wasm-pack's CLI\n  must match it\n- `wasm-bindgen-futures`, `web-sys` — a browser binding's default-off OPFS\n  feature (pglet), outside the shipped artifact\n- `console_error_panic_hook` — panic messages to the console, an optional\n  dep of a browser binding\n- `talc` — WASM global allocator, a wasm32-only target dep. Name the\n  `WasmGrowAndExtend` source, so a changed default can't move it:\n  `WasmGrowAndClaim` fragments a long-lived instance's linear memory.\n- `napi` / `napi-derive` / `napi-build` — the native Node and Bun path\n- `wit-bindgen`; `wasmtime` / `wasmtime-wasi` (host side, tests and benches)\n- `deno_core` / `deno_web` / `deno_webidl`, `v8` — gro's runtime. `v8` is\n  pinned to the exact version `deno_core` re-exports, so V8 builds once.\n- `tsv_ts`, `tsv_css`, `tsv_svelte`, `tsv_ignore` — tsv's parsers and its\n  ignore-file reader as published crates, for an in-process type strip and\n  format (gro)\n\n**Images** — `libvips`, bindings to the system library (the engine `sharp`\nwraps), for a server's upload pipeline; approved, and in no public workspace\nyet. It links dynamically (`libvips-dev` to build, the runtime package on\nthe host), so it's not for a static-musl\nbinary. Its `unsafe` stays inside the binding. Chosen over the pure-Rust\n`image` stack, which needs the same C codecs for WebP and AVIF across more\ncrates.\n\n**Bench and fuzz only** — `rusqlite` (`bundled`) as a pinned comparison\nbaseline, confined to a bench crate; `libfuzzer-sys` in a standalone\n`cargo fuzz` workspace\n\n## Manifest conventions\n\n- **Declare at `[workspace.dependencies]`** so members share one version. A\n  member-level declaration is for a dep only one crate takes: a\n  target-specific or dev-only dep, or one of a single binding, bench, or\n  test-harness crate.\n- **A non-obvious dep carries a comment** saying why it's there and what\n  holds its version (`tungstenite` tracking axum; `v8` tracking `deno_core`).\n  \"Already in the graph\" is the strongest argument for a direct dep, so say\n  it when it's true.\n- **`default-features = false` plus an explicit list** for a dep with a heavy\n  optional tree (`reqwest`, `nix`, `notify`, `rustls`, `hyper`).\n- **`multiple_crate_versions = \"allow\"`** tolerates duplicate majors the\n  graph forces. It's not a license for drift you control. tsv keeps the lint\n  on and holds its graph to one version of each crate.\n\n## Isolate by crate, not by feature\n\nA capability that must stay **out of** a binary for security or trust reasons\nis a separate crate, never a cargo feature. Features unify across a\n`--workspace` build, so an unrelated crate can turn a feature-gated signing\nor test-hasher path on. A crate is in the graph or it isn't, and that's\nauditable.\n\n- `fuz_sign` is a crate, not a `fuz_crypto` feature: `fuz` links\n  verification only and can never sign.\n- `fuz_testing` is a crate, not a `fuz_auth` feature: the weakened test\n  Argon2 parameters can't reach a production binary.\n- `cargo xtask check-release` (`fuz_audit`) enforces it: no shipped binary\n  links a forbidden crate (see ./rust-spine.md §check-release).\n\nThe one sanctioned feature seam is a `test_*` feature enabled only from\n`[dev-dependencies]`, for a seam inside the production path itself\n(see ./rust-patterns.md §Test injection). The audit refuses one on a normal or\nbuild edge.\n\n## Extract a shared leaf on the third copy\n\nA utility reimplemented a third time becomes a spine-free leaf (no HTTP, DB,\nor server surface), so spine-free workspaces can link it too. Prefer a\ndefault-off feature of an existing leaf (`fuz_sys`'s `periodic`, `capture`,\n`signal`) over a new crate, which needs approval. When reuse is known up\nfront, extract on first use.\n\n## Adding a dependency\n\nA new crate needs explicit approval, whether third-party or a new first-party\nworkspace member: name, purpose, what it replaces or enables, transitive\nfootprint. \"New\" means new to the workspace: wiring up a crate already in\n`[workspace.dependencies]` or present in the lockfile is ordinary work.\nRecord an approved crate here. Removing an unused dep is pre-authorized:\ncheck that nothing references it (features and build scripts included), then\ndrop it from the manifest and this list in one change. Version bumps are the\nmaintainer's.\n","/skills/fuz-stack/references/rust-patterns.md":'---\ndescription: Rust workspace setup, the gate, lints, errors, type modeling, DI, testing, CLI, system safety\n---\n\n# Rust Patterns\n\n**Applies to**: every Rust workspace in the ecosystem, and any workspace\nadopting these conventions. All are edition 2024 on a pinned stable toolchain.\n\nThis reference owns conventions. Each repo\'s `CLAUDE.md` owns its inventory\n(crates, commands, env vars), and each crate\'s rustdoc owns its invariants.\nWhere a `fuz` crate is named as a pattern\'s implementation, a workspace that\ndoesn\'t depend on it adopts the pattern\'s shape without adding the dep (zap\'s\nengine is the worked precedent).\n\n## Workspace setup\n\n1. `[workspace.package]`: `edition = "2024"`, `license = "0BSD"`,\n   `publish = false` until publishing is real. `resolver = "3"`.\n2. `rust-toolchain.toml` pins an exact stable version with the `rustfmt` and\n   `clippy` components. Nursery lints at warn plus a gate that denies warnings\n   means a floating toolchain breaks the build on a new lint. CI installs from\n   the file (`rustup toolchain install --no-self-update`) and names no second\n   version. A workspace that states `rust-version` writes the pin\'s\n   major.minor and moves the two together.\n3. The `[workspace.lints.*]` block (§Lints), `[lints] workspace = true` in\n   every crate, and a root `clippy.toml` with\n   `allow-{unwrap,expect,panic}-in-tests = true`.\n4. `[profile.release]` (§Release profile).\n5. rustfmt at its defaults: no `rustfmt.toml`.\n6. Crates are `{project}_{crate}` under `crates/` (`zap_core`, `tsv_lang`).\n   A binary typed often gets a short bare name (`fuz`, `fuzd`, `zap`); the\n   crate may stay `{project}_cli` with a bare `[[bin]]`. A pure, IO-free\n   types crate at the bottom of the graph (`zap_types`) is the cheapest place\n   to enforce §Type modeling.\n7. Errors from the first commit: `thiserror` enums, `fn main() -> ExitCode`,\n   an exit-code dialect chosen and tested (§Errors, §CLI).\n8. An `xtask` crate for dev automation, aliased in `.cargo/config.toml`\n   (`xtask = "run --package xtask --"`): install, `check-release` (see\n   ./rust-spine.md), publisher-only operations kept out of shipped binaries.\n   A mixed TS and Rust repo puts its one local gate there (gro\'s\n   `cargo xtask check`).\n9. Dependencies from ./rust-dependencies.md, declared at\n   `[workspace.dependencies]`.\n\n## The gate\n\n```bash\ncargo fmt --all --check\ncargo clippy --locked --workspace --all-targets -- -D warnings\ncargo test --locked --workspace\nRUSTDOCFLAGS="-D warnings" cargo doc --locked --workspace --no-deps --all-features --document-private-items\ncargo xtask check-release   # where the workspace has the audit\n```\n\n- Lints are warn-level in the manifest and denied in the gate, so iteration\n  isn\'t blocked and nothing lands with a warning.\n- `--all-targets` matters: `cargo check` and a bare `clippy` skip test\n  targets, so a signature change can leave tests uncompilable and unnoticed.\n- A workspace with path deps on a sibling checkout formats by package\n  (`cargo fmt -p a -p b --check`). `--all` follows path deps and reformats\n  the sibling.\n- rustdoc lints fire only under `cargo doc`, and rustdoc checks only the docs\n  it renders, so `--document-private-items` is what covers a private or\n  `pub(crate)` item\'s comment. The pass condition is the exit code, never a\n  grep for warnings: under `deny` a broken link prints as an `error:`.\n- Iterate with `check`, `clippy`, and `test`. A release build isn\'t part of\n  the loop: fat LTO makes it slow and it proves nothing the gate doesn\'t.\n\n## Lints\n\n```toml\n[workspace.lints.rust]\nunsafe_code = "forbid"\nmissing_debug_implementations = "warn"\ntrivial_casts = "warn"\ntrivial_numeric_casts = "warn"\nunused_lifetimes = "warn"\nunused_qualifications = "warn"\n\n[workspace.lints.rustdoc]\n# a doc link is the only machine-checkable claim a doc comment makes\nbroken_intra_doc_links = "deny"\ninvalid_html_tags = "deny"\nbare_urls = "deny"\nredundant_explicit_links = "deny"\n\n[workspace.lints.clippy]\n# groups at priority -1 so single lints can override\nall = { level = "warn", priority = -1 }\npedantic = { level = "warn", priority = -1 }\nnursery = { level = "warn", priority = -1 }\ncargo = { level = "warn", priority = -1 }\n\n# pedantic\nassert_is_empty = "allow" # fires on test asserts; its rewrite reads worse\nmodule_name_repetitions = "allow"\nmust_use_candidate = "allow"\nsimilar_names = "allow"\ntoo_many_lines = "allow"\n# nursery\nsignificant_drop_tightening = "allow"\n# cargo\ncargo_common_metadata = "allow"\nmultiple_crate_versions = "allow"\n# restriction: a panic point needs an explicit, justified suppression\nclone_on_ref_ptr = "warn"\ndbg_macro = "warn"\nexpect_used = "warn"\npanic = "warn"\ntodo = "warn"\nunwrap_used = "warn"\n```\n\n- **Suppress with `#[expect(lint, reason = "…")]`, not `#[allow]`.** `expect`\n  warns once the lint stops firing, so a suppression can\'t outlive its cause.\n  The reason is a claim about the code and is checked like one: a fulfilled\n  `missing_const_for_fn` expectation disproves "calls non-const methods".\n  Where no true reason exists, fix the lint (backtick the doc word, add the\n  `# Errors` section, derive `Debug`).\n- **`#[allow]` is for a lint that fires in only some builds of the item**:\n  under one `cfg`, feature, target, or toolchain; in the lib build and not\n  the test build; in some of the test binaries that compile a shared\n  `tests/common` module (`dead_code` there goes on each helper, and a crate\n  with one test binary needs none: §Testing); or inside macro output (an\n  `expect` on a `#[wasm_bindgen]` item never registers as fulfilled). It\n  carries a lead comment saying which, opening "`allow`, not `expect`:".\n- **The `clippy.toml` test carve-out covers `#[test]` fns and `#[cfg(test)]`\n  modules**, so a suppression of `unwrap_used`, `expect_used`, or `panic`\n  there is dead. A helper outside a `#[test]` fn in `tests/*.rs`, and a\n  module of a test-support library crate (`fuz_testing`), isn\'t test code to\n  clippy and still takes one.\n- **A `clippy.toml` `disallowed-*` list fails open.** A path naming a crate\n  the linted crate doesn\'t link is skipped silently, and a misspelled item\n  is a warning `-D warnings` doesn\'t promote, so fuz pins each spelling of\n  its request-read entries with a test (`fuz_testing`\'s\n  `request_reads_census`). A crate-level `clippy.toml` replaces the root\n  one, so it repeats the root\'s settings.\n- **A workspace may diverge on purpose** (tsv\'s parser-shaped block, the\n  cast-lint allows of numeric code). Compare a crate against its own\n  workspace\'s block, not this one.\n- **A crate-level `[lints]` table replaces the workspace\'s whole**; Cargo\n  can\'t override one lint. A crate that must differ re-declares every lint\n  and changes only what it must. A hand-kept copy silently drops lints, so a\n  check holds it to the workspace\'s: `cargo xtask check-release` does in\n  every workspace on the shared audit (see ./rust-spine.md §check-release),\n  and gro and tsv each carry a test.\n- **`unsafe` lives in a boundary crate that wraps it in a safe API**\n  (`gro_sys`, `gro_v8`, `fuz_pty`, `tsv_ffi`), never in one function of a\n  general crate. That crate sets `unsafe_code = "deny"`, lifts it per item\n  with `#[expect(unsafe_code, reason = "…")]` and never at the crate root,\n  adds `clippy::undocumented_unsafe_blocks = "warn"`, and writes `// SAFETY:`\n  on every block. The comment states the invariant that makes this block\n  sound (who owns the descriptor, why the pointer is valid and aligned, why\n  nothing aliases it), not that a caller upholds a contract; an `unsafe fn`\n  states its full contract under `# Safety`. Crate-wide `"allow"` is left\n  only for a crate whose `unsafe` is emitted by a macro that can\'t carry the\n  attribute (a wit-bindgen component), and the audit refuses it.\n- Nursery\'s `doc_link_code` rejects a generic spelled as adjacent code-span\n  links (a linked `Arc`, a `<` span, a linked `T`, a `>` span). Wrap the\n  whole expression in `<code>`.\n\n## Release profile\n\n```toml\n[profile.release]\nlto = true\ncodegen-units = 1\npanic = "abort"\nstrip = true\n```\n\nCarried unchanged across workspaces, with three deliberate departures:\n\n- **A workspace that builds an HTTP server sets `panic = "unwind"`.** The\n  spine\'s stack catches a request panic and answers a generic 500; under\n  abort one bad request kills the server. The same holds wherever\n  `catch_unwind` must work: an N-API addon (a panic would kill the host\n  process), a corpus run that records panics as data.\n- **A WASM-first workspace sets `opt-level = "s"` or `"z"`**, and raises it\n  for a build that wants speed, through `RUSTFLAGS` (blake3\'s component) or\n  a derived profile (pglet\'s native bench).\n- **A derived profile needs a driving need and a comment saying what it\'s\n  for.** Each inherits `release`: `profiling` (`debug` on, `strip = false`),\n  and a non-LTO, parallel-codegen profile where rebuild time matters more\n  than the last few percent (a test stub rebuilt before every suite run, a\n  corpus audit).\n\n## Errors\n\nLibraries export `thiserror` enums. A binary wraps them with `#[from]` in\nits own top-level enum and owns the exit:\n\n```rust\nfn main() -> ExitCode {\n    let Err(e) = run() else { return ExitCode::SUCCESS };\n    // prints `error: <chain>` and `hint: <hint>`; the print site owns both labels\n    fuz_sys::cli::report_failure(&e, e.hint(), e.exit_code())\n}\n```\n\n- **A variant keeps its cause in `#[source]`, not in its message**, and the\n  print site prints the whole chain. `{e}` alone drops the reason (the errno,\n  the refused connection). `fuz_sys::cli::format_error_chain` joins the\n  causes with `: `, skips one the text so far already ends with, and bounds\n  and escapes each; `report_failure(&e, hint, code)` prints it after `error:`,\n  the hint after `hint:`, and returns the `ExitCode`. A workspace without\n  `fuz_sys` writes the same walk once. The skip matches a trailing repeat\n  only: a message that carries its cause first or mid-sentence\n  (`"{source}: {path}"`) prints it twice.\n- **Log the chain too.** In `tracing`, record the error as a value\n  (`let error: &(dyn Error + \'static) = &e; warn!(error, "…")`) or as\n  `error = %format_error_chain(&e)`. `error = %e` logs the top message alone,\n  and `?e` prints a `Debug` dump. A handler that logs and then returns the\n  plain error response routes through `fuz_http`\'s `*_with_source` forms,\n  which log the chain (see ./rust-spine.md).\n- **A cause that must not be printed stays out of `source()`**: a URL that\n  can carry a credential, text the error\'s own message already shows\n  bounded, a third-party error whose message already holds its own causes\n  (written into the variant\'s message, so a chain walk doesn\'t print them\n  again).\n- **Untrusted text is escaped in the `Display` of the type that holds it**\n  (`fuz_sys::text::{escape_untrusted, quoted, truncate}`): a remote stderr, a\n  response body, a field read before its signature was checked. The struct\n  keeps the value as given. Unescaped, bytes from outside reach the terminal\n  raw, control sequences included.\n- **`.hint()` is advice for fixing the error, defined once beside the\n  variant** and forwarded by every wrapper, so one wording appears on every\n  path. A leaf whose hints are all constants returns `Option<&\'static str>`;\n  once one interpolates, `Option<Cow<\'static, str>>`, with an aggregator\n  lifting its leaves by `.map(Cow::Borrowed)`. A print site passes\n  `e.hint().as_deref()`. No `""` for "no hint". Add `.hint()` only where some\n  binary renders it.\n- **`.exit_code()` belongs to the binary\'s top-level error**, since the\n  codes are part of the binary\'s interface (§CLI). A library with exactly one\n  binary consumer may carry it beside the variants (`zap_core::Error`).\n- **Classifiers** are `&self -> bool`, named for the decision a caller makes,\n  not for the variant: `is_security_violation` (never retry, never trust the\n  bytes), `is_unconfirmed` (couldn\'t confirm; retrying may succeed). They\n  live on library errors, and every wrapper forwards them complete, even one\n  nothing calls yet, so a future caller never inherits a fail-closed\n  classification with a hole in it.\n- **A parser error carries its location behind accessors** (tsv\'s `Error`:\n  `kind()` to branch on, `span()`, `to_report()` for a caret frame) and\n  stays pointer-sized (see ./rust-perf.md §Hot-path idioms).\n\n## Shutdown and background work\n\ntokio, with one `CancellationToken` owned at the top and cloned into every\ntask that must react. The signal → token helper is single-sourced\n(`fuz_sys::signal::shutdown_token()`, re-exported by `fuz_http`); a workspace\nwithout it hand-rolls one task selecting ctrl-c and SIGTERM.\n\n- **A spine server calls `serve_until_shutdown`** and writes none of this\n  (see ./rust-spine.md). The rest applies to daemons and tools that own their\n  loop.\n- **Every long-running task selects on `shutdown.cancelled()`**, and that arm\n  flushes what the task holds. **Every drain is bounded by a timeout**, or a\n  hung handler keeps the process alive.\n- **A periodic sweep runs on `spawn_periodic(name, interval, shutdown, pass)`**\n  (`fuz_sys::periodic`, re-exported by `fuz_http`), not a hand-rolled\n  `interval` loop: a pass at startup and then one per interval, never\n  overlapping, a slow one delaying the schedule and a failed one logged with\n  its chain and retried next interval. Cancelling drops the pass in\n  progress, so a pass must be safe to drop mid-flight: transactional work\n  rolls back and the next start\'s pass picks it up. The owner awaits the\n  handle after the drain.\n- **A batching flusher is `Notify`-driven, with a debounce and a maximum\n  wait** (`fuzd_server`\'s request log), so steady traffic can\'t hold the\n  flush off and an idle daemon doesn\'t tick. Its `select!` carries the\n  shutdown arm with a final flush.\n- Add `TaskTracker` when shutdown must prove every worker exited.\n\n## Naming\n\nOrdinary Rust naming for free functions: `fn parse`, `fn create_artifact`,\nnot the TS `domain_action` form. The exception is a name that mirrors a twin\nor wire identifier, which matches the other side exactly:\n`query_<table>_<verb>` (see ./db-patterns.md), a handler named for its wire\nmethod (`diskfile_create`).\n\nA crate may expose a flat root API over private modules (`mod seed;` and a\nroot `pub use seed::seed_account_actor;`), so each item has one path, the\nroot\'s (`fuz_testing`). The TS rule against re-exports doesn\'t carry over,\nbut a re-export kept so an old path still works is a compat shim, banned\nlike any other.\n\n## Type modeling\n\n- **A closed set is an enum**, not a `bool` or a sentinel string. An\n  exhaustive `match` is a contract that fires when the set changes. At a\n  deserialization boundary this is validation: a `String` accepts a typo that\n  fails at a late guard or misbehaves silently, where a\n  `#[serde(rename_all = "snake_case")]` enum rejects it at parse. A\n  single-variant enum still earns its place. Keep a `String` only for a value\n  passed verbatim to an external system with an open set, that you never\n  dispatch on.\n- **Input structs take `#[serde(deny_unknown_fields)]`**: the closed set of\n  fields beside the closed set of variants. The exception is a client\'s\n  reader of server output, which tolerates unknown fields so an added field\n  doesn\'t break an older client; its variant sets stay closed.\n- **Make impossible states unrepresentable.** Mutually exclusive → enum;\n  co-present → struct. A field that means something only for some variants\n  goes inside those variants, not beside them as an `Option` the rest\n  ignore. Two bools whose `{true, true}` is meaningless are one enum.\n- **"Can\'t happen" is the never type, `!`**, not an empty enum or a `()`\n  placeholder: `Result<T, !>`, `Ok::<_, !>(…)` from a callback that can\'t\n  fail (the annotation is still needed), `-> !` on a function that never\n  returns. New code writes `!`, not `Infallible`. On the pinned toolchain\n  `std::convert::Infallible` is an alias of `!`, so an existing `Infallible`\n  site, or a dependency\'s signature that names it, takes every pattern below\n  and is not a fault to sweep in passing.\n  - Unpack with the irrefutable `let Ok(v) = r;`, never `.unwrap()` or\n    `Err(e) => match e {}`. Nothing else catches those: `unwrap_used` is\n    silent on a `Result<_, !>`, and a leftover `Err` arm draws no warning.\n  - `?` can\'t widen a `Result<T, !>` into another error (there is no\n    blanket `From<!>`); the `let` does.\n  - Code after a `!` value is `unreachable_code`, which the gate denies, and\n    spawning an `async fn … -> !` gives a `JoinHandle<!>`.\n  - An empty enum stays where its name is the point: marker tags that must\n    be distinct types, which `!` would make one.\n  - A workspace whose `rust-version` is below 1.100 writes `Infallible` and\n    gets the same patterns.\n- **A validated scalar is a transparent newtype** checked at the serde\n  boundary (zap\'s `AccountName`, `Mode`, `EnvVarName`, `ContentHash`), with a\n  validating constructor for parsed input and an infallible one for computed\n  values (`ContentHash::new` and `of_bytes`).\n- **A newtype reaches the wire and persistence shapes**, not only the compute\n  helper. When the wire format is fixed, a per-field serde adapter writes the\n  legacy primitive (`#[serde(with = "fuz_crypto::blake3_hex")]`). A closed\n  set whose wire form is a primitive gets a hand-written `Serialize`\n  (`fuz_http::JsonrpcErrorCode` writes its bare `i32`).\n- **A fixed wire shape doesn\'t excuse a loose type.** Model the enum and\n  serialize through a flat wire struct\n  (`#[serde(try_from = "Wire", into = "Wire")]`) or a hand-written\n  `Serialize`. Two shapes to refuse:\n  `struct { available: bool, error: Option<String> }` with a comment saying\n  it matches a TS union (the comment is the smell), and response bodies built\n  with `json!({"kind": …})` across `match` arms, a tagged union evading the\n  enum (`#[serde(tag = "kind", rename_all = "snake_case")]` gives identical\n  output).\n- **Type state for a phase that must not be skipped.** The shape in use is\n  the consuming transition, not `PhantomData<S>`: gro\'s\n  `EvalPrepared::confine(self, …) -> Result<EvalConfined, _>`, with the\n  engine constructor taking a `Confinement` that holds a confined state or\n  is the explicitly named `Confinement::Unconfined`, so the unconfined\n  choice is written down at the call site; zap\'s\n  `SecretRegistry::freeze(self) -> Result<SecretMasker>`. In both, the\n  fallible transition doubles as validation. Skip it when the states are\n  data-driven or the API serves casual callers.\n- **A failure is an enum, never parsed from a message**: the step that failed\n  builds the kind a caller branches on.\n\n`zap_types` is the reference crate for all of the above.\n\n## Dependency injection\n\nThe TS `*Deps` discipline doesn\'t carry over: the crate graph, trait bounds,\ntest crates, and tokio\'s mock clock already solve what it exists for. Treat\nDI as a ladder and climb only on a concrete need.\n\nThe goal is **effects at the edges**: a thin edge reads, a pure function\ndecides on the parsed value, and the binary renders the result (human,\n`--json`, `--quiet`). `println!` in library code is an effect. Inject the\nresult, not the source.\n\n1. **Import and call.** Pure helpers (parsers, validators, canonical JSON)\n   aren\'t injected.\n2. **A concrete `*Options` struct**, the default. App-owned state passes per\n   call site as a struct of `Arc<T>` fields, capabilities and parameters\n   together (`SignupOptions`: the auth gate, the hasher, the audit emitter,\n   the limiters, the timing floor). Route-group state is `*RouteState`. **No\n   `*Deps` suffix in Rust.**\n3. **A boxed closure** for a one-shot injection point (a factory or hook\n   supplied once at startup): a `Box<dyn FnOnce(…) + Send>` alias, generic\n   over the consumer\'s type where a lower crate declares it\n   (`ExtraActionSpecsFactory<App>`). No trait until there are several methods\n   or long-lived state.\n4. **A capability trait**, named as a pure noun (`PasswordHasher`, `Storage`,\n   `ConnectionCloser`), when polymorphism is real: a test swap, several\n   production impls, or a lower crate declaring a need a higher one fills.\n\nRules along the way:\n\n- **Enum dispatch before trait objects.** A set of impls closed at compile\n  time is an enum whose methods match on `self`: static dispatch, exhaustive,\n  async without boxing (`fuz_storage::StorageBackend`, `zap_core::Connection`\n  with local and SSH arms). A wrapper enum over a trait must forward\n  every provided-method override, or it silently regresses each backend to\n  the default. A trait earns its place when the set is open or crosses a\n  crate boundary the lower crate can\'t name.\n- **A single-impl `Arc<dyn Trait>` is a deferred enum.** Stay concrete until\n  a second impl or a test double exists, and keep a hot service that never\n  swaps concrete (`Keyring`). `Arc<dyn Trait>` is fine on a cold path where\n  the operation dwarfs the vtable (a password hash), and where erasing the\n  type spares generic plumbing.\n- **Async traits**: return-position `impl Future + Send` for a trait used as\n  a bound or concretely. A trait used as `dyn` returns `BoxFuture` by hand,\n  not `#[async_trait]`; `BoxFuture<\'static, _>` with owned arguments when\n  the body moves to `spawn_blocking`. A trait needed both ways pairs the\n  `impl Future` trait with an object-safe `*Dyn` companion.\n- **A `pub` trait in a shared crate states its object safety**: an\n  "Object-safe" or "Not object-safe" line in its doc, so the next editor\n  knows whether a generic method is allowed.\n- **Per-request context borrows; the app owns.** `ActionContext<\'a>` holds\n  `&dyn Fn` notify and `&` token references, and the App holds the `Arc<T>`s.\n  A hot seam stays `&dyn Fn`, not `Arc<dyn Fn>`.\n- **Time**: tokio time is controlled with\n  `#[tokio::test(start_paused = true)]`, so no `Clock` trait. Wall-clock time\n  is injected as a value or a function (`now: SystemTime`,\n  `now: fn() -> SystemTime`).\n- **What stays concrete**: tokio, tracing, `std::fs`, `std::env`. For the\n  filesystem, a domain-scoped trait (`BootstrapTokenStore` with `read_token`\n  and `burn_token`) beats a general `Fs`: narrow seams compose, wide ones\n  accumulate.\n\n### Test injection\n\n- **A weakened impl of anything security-relevant lives in a test-only\n  crate** (`fuz_testing`: the fast password hasher, disabled limiters, the\n  daemon-token minter), never behind a cargo feature and never a runtime\n  "if testing" branch. The audit proves it can\'t reach a shipped binary (see\n  ./rust-dependencies.md §Isolate by crate). For a server, the shape is two\n  binaries over one `run_app` (see ./rust-spine.md).\n- **A seam inside the production path itself is a `test_*` feature enabled\n  only from `[dev-dependencies]`** (`fuz_home/test_home_override`,\n  `fuz_http/test_router_access`). The audit refuses one on a release edge.\n- **A double with nothing to weaken** can be an arm of a closed enum that\n  only tests construct (`zap_core::Connection`\'s mock), or a `#[cfg(test)]`\n  variant or impl beside its own crate\'s unit tests (zap\'s\n  `EventHandler::Capture`). What\'s ruled out is the `cfg(test)` shadow: a\n  production item given a different body under test, so the tests exercise\n  code that never ships.\n- `std::env::set_var` is `unsafe` in edition 2024, so\n  `unsafe_code = "forbid"` rules it out. Read through an injected getter\n  (`from_vars(get)`), or overlay a process-wide `OnceLock<HashMap>`\n  consulted before `std::env` (zap\'s `--env-file`).\n\n## Testing\n\n- **Parsers and formatters**: snapshot fixtures (input plus a generated\n  `expected.json`, never hand-edited) and a differential oracle, with the\n  corpus run under an unwind profile so a panic is recorded as data.\n- **Binding crates**: correctness is asserted from the consumer language\n  against shared vectors. `cargo test` may be only a compile gate\n  (see ./wasm-patterns.md).\n- **Servers on the spine**: the TS cross-backend suite (see ./twin-impl.md)\n  drives the server\'s `testing_*` sibling binary (see ./rust-spine.md).\n- **DB tests open their database with `fuz_testing::fresh_test_db`** (a\n  suite\'s const as `DB.open()`): an in-process pglet server per test, forked\n  copy-on-write from a base the process migrated once for that migration\n  set, so they run in plain `cargo test`, in parallel; with\n  `FUZ_TEST_POSTGRES_URL` set, each creates and drops a PostgreSQL database\n  of its own.\n- **A crate whose many test files link the spine builds one test binary.**\n  Cargo links one per file in `tests/`. Set `autotests = false` and declare\n  one `[[test]]`, `suite`, at `tests/main.rs` with a `mod` line per file. A\n  file with no `mod` line silently never runs, so `cargo xtask check-release`\n  refuses one. The files share a process: a test that changes process-wide\n  state (a panic hook, the environment) or measures it keeps a target of its\n  own.\n- **Optimize the dependencies the tests spend their time in**, by name, in\n  `[profile.dev.package]` (pglet and Argon2), and keep\n  `debug = "line-tables-only"`: a panic still names its line. Cargo reads\n  profiles from the workspace being built alone, so each server\'s repeats\n  fuz\'s.\n- **A `Drop` that blocks a test\'s runtime waits a bounded time.** What it\n  waits for can depend on a task of that runtime by a path nobody sees: a\n  `DROP DATABASE` waits on a login that the blocked runtime was answering.\n- **A green `cargo test` hasn\'t run the Postgres-only tests.** A test of\n  what only PostgreSQL has takes `TestEngine::Postgres` and\n  `#[ignore = "postgres-only: <why>"]` (one waiting on pglet,\n  `#[ignore = "pglet: <feature>"]`), and the Postgres leg is\n  `cargo test -p <db crates> -- --include-ignored` with the variable set.\n  Run it locally.\n- **A test holds a CI job\'s package list to the tree.** A crate that gains\n  DB tests joins the Postgres job\'s `-p` list by hand, and a missing entry\n  leaves the job green with the suite never run. `cargo xtask check-release`\n  is that test for a workspace on the spine: the list is the crates that\n  dev-depend on `fuz_testing`.\n- **A race is made exact, not hammered**\n  (./testing-patterns.md §Tests that pin a change): a lock wait is observed\n  with `fuz_testing`\'s `until_lock_waiters` or `until_blocked_by`\n  (PostgreSQL only; pglet has no `pg_stat_activity`), never inferred from a\n  sleep, and `in_tx!` / `race!` play the transactions.\n- **Shared spine doubles are `fuz_testing`\'s**: `unreachable_pool`,\n  `RecordingConnectionCloser`, the seeding and credential mints, and the\n  dispatcher harness (`dispatch_options`, `perform_as`, `assert_rpc_ok`,\n  `assert_rpc_err`) for a suite that drives `perform_action` directly.\n- **A gated suite never passes by skipping.** A test that needs an external\n  program returns early where it\'s absent, and one sentinel test fails\n  naming every missing program unless an explicit `*_ALLOW_NO_<NAME>=1`\n  accepts it (zap\'s `required_programs.rs`). Where a stand-in binary can\n  replace the program, build one (`testing_fake_gro`).\n- **Assert each exit-code category and each file mode.** A mode assertion is\n  only as strict as the umask the tree was born under, so CI runs the suite\n  twice, at the runner\'s umask and at `000`.\n- **A test of a path guard runs where a broken guard is harmless**: the real\n  binary under a scratch `HOME` and cwd, a decoy seeded where the wrong\n  resolution would land, any network call aimed at a dead port. A regression\n  shows as the decoy being read, never as a write into the operator\'s home.\n  A test that spawns a daemon gives it an isolated home the same way.\n- **A test that restricts its own process** (a seccomp filter, closed\n  descriptors, a cleared environment) runs in a child process with the\n  harness off, since libtest\'s threads would be caught by it.\n- **Deliver a signal at a program phase, not at a time.** To interrupt a\n  child mid-phase, duty-cycle it under `SIGSTOP` and `SIGCONT` and send the\n  signal only on a state observed while every thread is stopped. A run that\n  misses the phase reads as a retry, never a pass. Continue the child on\n  every exit path, and spawn it from the harness: a non-interactive shell\'s\n  `&` job starts with `SIGINT` ignored.\n\n## CLI\n\n**argh** (`#[derive(FromArgs)]`) for every shipped binary with flags or\nsubcommands; it\'s a small fraction of clap\'s size, and clap isn\'t used.\nHand-parsing is for a test stub, a one-flag binary, or an xtask with a few\nsubcommands. Where a CLI exists in TS and Rust, flag names and aliases match.\n\n- **Never `argh::from_env()`**: it exits `1` on a parse error, the code that\n  means a real outcome. Parse through\n  `fuz_sys::cli::parse_env_args::<T>(usage_exit)` (`argh` feature): help goes\n  to stdout with exit `0`, a parse error to stderr with `usage_exit`\n  (`EXIT_USAGE`, `2`, in the default dialect; `64` in the sysexits one). A\n  workspace without `fuz_sys` writes the same `from_args` + `EarlyExit`\n  mapping once.\n- **`fn main() -> ExitCode`**, returning through `run() -> Result`. The\n  honest uses of `std::process::exit` are each one function: a sync CLI\n  leaving on EPIPE, a signal thread exiting `128 + signum` after its\n  cleanup, and a runtime that leaves its engine for the OS to reclaim\n  because teardown costs more (gro\'s `end(code) -> !`, the one step every\n  command exits by).\n- **Dry-run posture is per command, and stated.** A command whose effect is\n  hard to undo is a dry run by default and executes on `--wetrun`, the flag\n  the TS tools use too (zap\'s convergence, the prune and release-log\n  commands). An installer or builder executes by default and takes\n  `--dry-run` (`fuzi`, `fuz artifact build`). A new destructive command takes\n  the first form.\n- **`--json`** is the machine surface: results on stdout, a stable\n  snake_case `error.kind` on failure. Library code prints nothing.\n\n### A binary\'s name\n\nWhere a program is shipped under one name and developed under another,\nnothing it writes may assume either.\n\n- **No literal of its own name.** Usage text, hints, and error messages take\n  the name from one constant, or from the name the program was invoked as,\n  escaped for display. A test\'s expected output holds a placeholder for it.\n  Renaming the binary is then one line.\n- **A development build takes a prefixed name, and the shipped artifact the\n  plain one.** gro develops as `fgro` and ships as `gro`, so a build from\n  the checkout never stands in for the installed tool on `PATH`.\n- **Config is named for the role, never for the development binary.** An\n  environment variable, a flag, a lock-file field, or a wire field that\n  points at another tool says what the tool is (`ZAP_GRO`, `--gro`,\n  `gro_blake3`), since these outlive the development name and a lock or wire\n  field costs a version bump to rename.\n- **An installed development copy sits at a path no build overwrites**, and\n  is updated deliberately. A tool that pins another by hash pins that copy,\n  never one in a build tree.\n\n### Exit codes\n\nA small, stable contract: settle it early, document the table in the crate\ndoc, assert each category in a test. **Key codes to what the caller must do\nnext, not to the error\'s type.**\n\n- **Default dialect**: `0` success; `2` the caller must change something\n  local before running again (arguments, config, credentials); `1`\n  everything else. Don\'t mint a code nothing branches on. A tool whose\n  outcome has grades returns them (zap: `0` converged, `2` drift found by a\n  dry run, `1` failed or couldn\'t establish).\n- **Agent tier**, for a CLI automation drives: `sysexits.h` codes plus the\n  `error.kind` in `--json`. `fuzi` is the reference, and `fuz` uses the same\n  codes for failures an operator handles differently: `75` retry later (a\n  lock held, a check that couldn\'t confirm), `73` no disk space, `65` bytes\n  not to trust (a failed integrity check, any `is_security_violation()`),\n  never retried.\n- **Checker dialect**, for a formatter or linter run as a check (tsv): `0`\n  clean, `1` would change, `2` error, the convention of the tools it stands\n  beside.\n- A new tool takes one of these three and doesn\'t invent a fourth.\n- **Extend with a structured `kind`, not new integers.** The exception is a\n  status signal, a reserved code for a non-failure the caller branches on\n  (`fuz`\'s `10`, an update is available).\n\n## System safety\n\nLook in `fuz_sys` (`fs`, `secure_file`, `file_lock`, `capture`, `limits`,\n`text`) before writing a file or process primitive: hand-rolled copies kept\ngetting one step wrong.\n\n- **One `$HOME` lookup**: `fuz_sys::home_dir`, never `std::env::var("HOME")`\n  or `std::env::home_dir`. An empty or relative home is an error, not a path;\n  joined onto, it names a directory under the cwd. A `~` path the process\n  will read or create goes through `expand_tilde_checked`; `collapse_tilde`\n  is the display inverse. Guard it with a `clippy.toml` `disallowed-methods`\n  entry for `std::env::home_dir` (it doesn\'t catch a direct `HOME` read;\n  §Lints has the traps of such a list).\n- **State files are written atomically**: `fuz_sys::fs::write_atomic` (temp\n  file, `sync_all`, rename, fsync of the parent directory), and\n  `secure_file::write_secure_file` for a key or credential. Calibrate\n  durability by authority: the parent fsync is required for authoritative\n  state that can\'t be regenerated, and may be waived for a content-addressed\n  body (a torn write is caught by re-hashing) or a regenerable cache. Say so\n  where you waive it.\n- **State several processes mutate takes an advisory lock before the\n  read-modify-write** (`fuz_sys::file_lock::FileLock`). `flock` locks the\n  inode, not the path. Either lock a stable path that is never unlinked or\n  replaced, or, when the locked file is itself replaced by rename, re-check\n  after locking that the path still names the locked inode and take the lock\n  again if it doesn\'t (zap\'s `LockGuard`).\n- **Don\'t follow links you didn\'t make.** Open with no-follow and check\n  permissions on the descriptor (`open_nofollow_regular`); probe a directory\n  that must be real (`probe_real_dir`) so a store entry that turns out to be\n  a link is refused, not read through.\n- **Modes are deliberate**: `0o600` files and `0o700` directories for\n  anything secret (`SECURE_FILE_MODE`, `SECURE_DIR_MODE`), and a stated\n  choice where non-secret state is wider so tooling can read it.\n- **Never read an input of untrusted size unbounded.** Files: read with\n  `take(MAX + 1)` and treat `len > MAX` as an error, so a file that grew\n  after its `stat` is refused, not truncated. Streams: `Content-Length` is a\n  hint; count bytes mid-stream, abort on overrun, unlink the partial output.\n  Subprocess pipes: `capture::read_capped`. One private ceiling behind named\n  public aliases (`fuz_sys::limits`).\n- **A writer into a removable tree creates directories only below its\n  root.** `create_dir_all` re-creates every missing ancestor, so a writer\n  racing a removal (an interrupt, a cleanup sweep) puts the root back and\n  the tree outlives whoever removed it. `fuz_archive::create_dir_all_below`\n  never creates the base; a removed root then fails the next write.\n- **Naming a store never creates it.** A command that reads storage refuses\n  a missing local root; only the first publish creates one.\n- **A child that runs code you don\'t control** gets a cleared environment\n  built from an allowlist (a language runtime acts on its environment before\n  any permission check of its own, so a denylist is incomplete by\n  construction), a wall-clock timeout that kills its process group, and\n  capped output.\n- **Secrets**: compare in constant time (`subtle::ConstantTimeEq`); prefer\n  OS-level peer auth over a token where the transport allows (`fuzd`\n  authenticates its socket by `SO_PEERCRED`). Mask at the consumption\n  boundary, not at emission: execution stays masking-unaware, a report is\n  masked once at render, and a live event stream by a decorator around its\n  sink. Register each secret with its encoded forms (URL-encoded,\n  JSON-escaped, shell-quoted) and replace longest first.\n- **A checked-in `.cargo/config.toml` `[env]` holds only non-secret dev\n  overrides**; every `cargo run` inherits it.\n\n### Evaluating config code\n\nExecutable config (a TS module that yields JSON) is evaluated by a separate,\npinned, sandboxed runtime, one fresh process per call. `fuz_eval` is the\nclient and `gro eval` the runtime; don\'t re-roll either half.\n\n- **The walls belong to the runtime**: no write, network, exec, or\n  environment; reads only under the project and the packages linked into it;\n  the clock, randomness, and dynamic import refused. So the result is a pure\n  function of declared inputs, which is what lets it be cached and reviewed\n  by hash.\n- **The client decides which binary runs, as whom, and how far its output is\n  believed**: the binary is pinned by hash and executed through the\n  descriptor that was hashed; it never runs as root (a root caller drops to\n  the project\'s owner, and a root-owned project is refused); the config\'s\n  directory chain must not be writable by others; stdout is capped and read\n  as one strict envelope; a timeout kills the process group.\n- Anything the evaluated code needs from the world is a **declared, inert\n  input** the trusted parent resolves and records. An injected live\n  capability is an input no cache key can capture.\n\n### Kernel box\n\nA process whose job is to run untrusted code confines itself on Linux before\nthat code runs. gro\'s `confine` module is the reference, and its rustdoc\ncarries the rules. The rules below are those of its eval box, a read-only\nprocess; its `run` module is the reference for a box whose process spawns and\nwrites.\n\n- **Install while the process has one thread**, checking the count and\n  refusing otherwise, so every later thread inherits the box.\n- **Order**: `no_new_privs`, then Landlock (read-only roots named by handles\n  opened when found, not by paths; no write, no execute, no TCP), then\n  seccomp.\n- **seccomp is two filters**: a tripwire that kills the process on calls\n  only escaped code would make (`execve`, `ptrace`, `io_uring_*`), then an\n  allowlist where every other call fails with `ENOSYS`. `ENOSYS` is what a\n  missing syscall returns, so libc falls back where it can (`clone3` to\n  `clone`, whose flags a filter can inspect).\n- **Fail closed**: a kernel without the required Landlock ABI refuses the\n  confined mode, naming what\'s missing. There is no opt-out flag.\n- **Gate it in the types** (§Type modeling): no engine starts before the\n  process is confined or explicitly named unconfined.\n- The allowlist comes from a census of what the runtime calls on a real\n  kernel, and a change to it reruns the census.\n\nThe policy stays the primary control. The box turns "true if the code is\ncorrect" into "true even if it has a bug".\n\n## Logging\n\nServers and daemons use `tracing`, with subscriber setup single-sourced in\n`fuz_sys::logging::init_non_blocking_stdout` (`logging` feature; hold the\nreturned guard for the life of the process). Consumers depend on `tracing`\nalone.\n',"/skills/fuz-stack/references/rust-perf.md":`---
description: Rust performance — measuring and gating changes, stores and arenas, hot-path idioms, locks
---

# Rust Performance

**Applies to**: every Rust workspace in the ecosystem. ./rust-patterns.md
covers shape; this covers speed, and mostly how a speed claim gets made.
General Rust performance practice is assumed and not restated.

Constraints: stable Rust with no \`#![feature]\`, \`unsafe_code = "forbid"\`
outside boundary crates, tokio.

## Measure

**A perf claim comes from a harness, not from reasoning.** State what was
measured, on what, against what.

- **Gate a change against its base** where the repo has the harness: it
  builds the base revision and the candidate and runs them interleaved, in
  fresh processes, in one sitting (gro's
  \`cargo xtask bench <suite.json> --counters --base <rev>\`, tsv's
  \`npm run perf:ab -- <base>\`; each compares instruction counts and wall).
  A move past the repo's threshold is fixed or carries a written reason in
  review. pglet records timings on a quiet box (\`cargo xtask measure\`) with
  no base comparison.
- **A reading from another sitting is a lead, not a result.** Two sittings
  of one binary can differ on wall-clock by more than the change under
  test, so a win or a regression is claimed from a side-by-side run.
- **Prefer instruction counts where the harness has them**
  (\`instructions:u\` under \`perf stat\`): they repeat where wall-clock follows
  load and CPU frequency. Report wall and cycles beside them, because an
  instruction count is blind to code size, to cache and store stalls, and
  to code layout: a change that removes instructions can still lose wall
  time.
- **Every comparison states its noise floor**: the same build measured
  against itself (gro's A/A noise row, tsv's \`perf:ab HEAD HEAD\`), a fresh
  process per sample, medians. A difference inside that spread isn't a
  result.
- **A wall-clock reference run needs a quiet machine.** Never time beside a
  build or another bench, say so when a number came from a loaded machine, and
  ask before recording a baseline on a shared workstation. gro's
  \`--attest-quiet\` records that the machine was quieted by hand.
- **Measure what ships.** A binding is benched from its consumer language
  across the real boundary. Native rows load the build users get, including
  profile-guided optimization where the shipped artifact has it (tsv's
  \`build:pgo\`: trained on corpora held out from the measured set, gated on a
  fully applied profile and on output byte-identical to a plain build). An
  A/B of a source change builds both sides plain: retraining a profile per
  side would compare two trainings.
- **Corpora are pinned.** Benches and audits read real code from the
  \`corpora\` checkout at a recorded tree, so two runs measure the same bytes.
- **Profile with Linux \`perf\`** on the \`profiling\` profile
  (./rust-patterns.md §Release profile), which is \`release\` with symbols
  kept: \`perf record --call-graph=dwarf\`, then \`perf report\` and
  \`perf annotate\`. \`heaptrack\` for allocation sites.
- **Sizes are gated like speed**: a WASM artifact has a committed size band
  or ceiling checked by script, and a type whose size matters is pinned with
  \`const _: () = assert!(size_of::<T>() == N);\`.
- There are no \`[[bench]]\` targets and no bench framework. A repo with enough
  to measure has a harness crate or scripts that own sampling and statistics
  (\`gro_bench\`, \`pglet_bench\`, tsv's \`benches/\`).

## Stores and arenas

The allocation pattern for a parser or formatter called once per file in a
loop, as tsv builds it (\`tsv_lang::store\` for a parse, a doc arena for a
format): a tree is written into per-document **stores**, one \`Vec\` of plain
rows per row type, where an edge is a typed \`u32\` id and a list is a run
over a store. Nothing is allocated per node, and a store is rewound between
documents, not freed.

- **Park the reusable state per thread, and take and park it: no \`RefCell\`
  guard.** One value per thread in a \`Cell<Option<Box<T>>>\`, boxed so a take
  moves a pointer. Each call takes it out and parks it back rewound, so the
  capacity the largest input grew is kept and per-call allocation amortizes
  to zero. A nested call finds the slot empty and pays one fresh allocation
  instead of panicking, and the slot recovers after a \`catch_unwind\` or a
  WASM trap, where a held guard would leave the instance unusable. A caller
  that owns its loop holds the same slot itself (tsv's \`Formatter\`).
- **Turn store-borrowed work into an owned return before the park.** An id,
  a run, or a pooled text means something only to the stores that minted
  it, until their next rewind: a stale one reads some other row, in bounds,
  with no panic. An internal feature for tests and audits stamps stores and
  handles to catch that (\`_internal_store_check\`).
- **Capacity parked for a loop (a binding's or a \`Formatter\`'s) is kept,
  never trimmed.** It is released by dropping its holder: the \`Formatter\`, the
  thread, or the WASM instance. A one-shot free function parks up to a cap and
  drops anything larger, which bounds what a thread retains between calls.
- **A row is plain \`Copy\` data** (ids, runs, spans, pooled-text handles), so
  a rewind drops nothing and a list is copied into its store as a block. A
  by-value copy of a row has its own address: a memo keyed by a row's
  address takes a reference into the store, never a copy.
- **A bump arena holds only plain data.** It never runs \`Drop\` for what it
  holds, so a global-heap \`String\` or \`Vec\` moved into one leaks. \`bumpalo\`
  is \`Bump\` alone through its safe API, and only in dev tooling.

## Hot-path idioms

- **Keep \`Result\` small.** \`Result<T, E>\` is as large as its larger arm, so a
  fat error taxes every hot \`Ok\` path. tsv's \`Error\` is a pointer-sized
  newtype over a boxed private payload, pinned by a \`const\` size assert;
  callers read accessors and no signature mentions a \`Box\`. Don't box at the
  call site instead (\`Result<T, Box<Error>>\`): that's a second indirection
  for nothing.
- **A new or changed inline attribute on a hot path is a measured
  decision.** A workspace release build already inlines across crates
  (\`lto = true\`, \`codegen-units = 1\`), so \`#[inline]\` isn't needed there for
  visibility; a crate published as a library can't count on its consumer's
  profile, so its small hot accessors carry it. Beyond that, reshaping an
  inlined probe can un-inline it, and an out-of-line leaf's real cost is
  paid by its caller. \`#[cold]\` goes on error constructors and formatters.
- **Compact index types**: tsv's \`Span { start: u32, end: u32 }\` halves span
  memory against \`usize\` pairs. The 4 GiB cap that buys is enforced by an
  explicit too-large error at the entry point.
- **\`SmallVec\` where a histogram says most instances fit inline** (tsv's
  printer buffers), sized from lengths measured on the corpus the change is
  then graded on. Grade it on the measured allocation and wall delta, not on
  a spill rate: a high rate over a small population changes nothing.
- **Don't round-trip a closed set through serde on a hot path.** Match the
  literals in a \`parse(&str)\` and single-source \`as_str\`, \`Display\`, and the
  serde rename from the same table.

## Locks

- **\`parking_lot\`** for short sync sections in a crate that already depends
  on it: no poisoning, so no \`Result\` at every lock under \`unwrap_used\`.
- **\`std::sync\`** elsewhere; don't add the dep for one lock. New code
  recovers a poisoned guard with \`unwrap_or_else(PoisonError::into_inner)\`
  when the protected state stays valid after a panic, in place of a
  suppressed \`.lock().unwrap()\`.

## Unsafe for speed

No workspace has a performance-justified \`unsafe\` crate. The bar for the
first one: the unsafe kernel sits in its own boundary crate
(see ./rust-patterns.md §Lints), a committed bench shows it wins by a margin
worth the audit cost, and a safe fallback stays beside it. "The compiler
should be able to prove this" and dodging a \`clone()\` don't clear it.

## Not adopted

No workspace's own code has any of these. Each needs a measurement that
calls for it (a contended map is a profiling result before it's a redesign)
and dependency approval (see ./rust-dependencies.md):

- a Rust bench framework (Criterion, Divan)
- a sharded or lock-free map, or a hand-rolled lock-free structure
- a zero-copy archive format (\`rkyv\`); wire surfaces stay on \`serde_json\`
- a global allocator swap for native binaries (\`talc\` under WASM is the one
  allocator in use, ./wasm-patterns.md)
- a thread-per-core runtime in place of tokio
- runtime CPU-feature dispatch; builds target one feature set, and SIMD comes
  from \`target-feature\` flags and crate features. \`std::simd\` is
  nightly-only on the pinned toolchain.
`,"/skills/fuz-stack/references/rust-spine.md":"---\ndescription: Servers on the Rust spine — run_app shape, the server toolkit, env, actions, realtime, check-release\n---\n\n# Rust Spine and Consumer Servers\n\n**Applies to**: the spine crates in the fuz workspace and the servers built\non them (`zzz_server`, `fuz_forge_server`, app servers). The spine is the Rust\ntwin of `fuz_app`'s TS backend (see ./twin-impl.md). Consumers take it as **path\ndeps to a sibling checkout of the fuz repo**, with a `pglet` checkout beside\nit, which `fuz_testing` path-depends on; nothing is published.\n\nShape and idiom conventions are in ./rust-patterns.md. This reference is the\nexception to conventions-not-inventory: a server author needs the names they\ncall in one place. Behavior, gate orders, and error cases are each crate's\nrustdoc, the source to read before changing a call. A spine signature change\nsweeps every consumer and its test targets.\n\n## What a server names\n\n- `fuz_actions` — `ActionSpec`, dispatch, the RPC and WebSocket routers, and\n  `server`, the toolkit `run_app` composes\n- `fuz_http` — `compose_stack` (the one composition root), `BaseServerEnv`,\n  the JSON-RPC envelope, the origin and host gates, the strict request\n  readers, shutdown\n- `fuz_auth` — credentials, sessions, roles, rate limits, audit\n- `fuz_db` — pool, migrations, query helpers, `status`\n- `fuz_realtime` — WebSocket and SSE registries\n- `fuz_cell` / `fuz_cell_actions`, `fuz_fact` / `fuz_fact_serving` — cells\n  and content-addressed bytes, for servers that store them\n- `fuz_sys` — logging init, `cli::report_failure`, the OS primitives\n- `fuz_testing` (the `testing_*` binary and dev-deps only), `fuz_audit` (the\n  xtask only)\n\n## A server's shape\n\n`main` is logging init, swap-point selection, and one call. `run_app` owns the\nlifecycle. `build_router` owns composition. Every piece that isn't the\nconsumer's own domain comes from the toolkit. This is a deployed server\nbehind a reverse proxy, with `fuz_forge_server` the exemplar; a loopback\ndaemon differs at the edges (below).\n\n```rust\n// main.rs\nlet invocation = match server_invocation(\"appd\", StartCommand::Implicit) {\n    Ok(invocation) => invocation,\n    Err(exit) => return exit, // --help → stdout, 0; anything unknown → usage, 2\n};\nlet _log_guard = fuz_sys::logging::init_non_blocking_stdout(\"info\");\nif invocation == ServerInvocation::DbStatus {\n    return fuz_db::status::run_db_status_cli(&app_migration_namespaces()).await;\n}\nmatch run_app(RunAppOptions {\n    spine: SpineRunOptions::production(\n        Arc::new(Argon2idHasher::new()),\n        // a parameter with no implicit default: every server names its schedule\n        AuthCleanupSchedule::DEFAULT,\n        DEFAULT_ADDR,\n    ),\n    extra_action_specs_factory: None,\n    final_action_specs_factory: None,\n}).await {\n    Ok(()) => ExitCode::SUCCESS,\n    Err(e) => fuz_sys::cli::report_failure(&e, e.hint(), e.exit_code()),\n}\n\n// runtime.rs\npub async fn run_app(options: RunAppOptions) -> Result<(), StartupError> {\n    let RunAppOptions { spine, extra_action_specs_factory, final_action_specs_factory } = options;\n    let SpineRunOptions { backend, default_addr, drain_timeout } = spine;\n    let env = BaseServerEnv::from_process()?;\n    let addr = env.bind_addr(default_addr)?;\n    let shutdown = fuz_http::shutdown_token();\n    let router = match build_router(&env, backend, extra_action_specs_factory, final_action_specs_factory).await? {\n        BuiltRouter::BootOnly(router) => router,\n        // the backend's auth cleanup rides on the router (its serve duties)\n        BuiltRouter::Live { router, .. } => router,\n    };\n    let extra_upkeep = Vec::new(); // the server's own sweeps, if any\n    let options = ServeOptions { server_name: SERVER_NAME, addr, drain_timeout, shutdown, extra_upkeep };\n    serve_until_shutdown(router, options).await\n}\n\n// router.rs, the body of\n// build_router(env, backend_options, extra_action_specs_factory, final_action_specs_factory)\nif env.database_url.is_none() {\n    return Ok(BuiltRouter::BootOnly(boot_only(env, &APP_BACKEND_SPEC, SERVER_NAME)?));\n}\nlet BootedAppBackend { backend, ready } = create_app_backend(env, &APP_BACKEND_SPEC, backend_options).await?;\nlet app = App::new(backend); // the consumer's domain state, holding the backend\nlet backend = &app.backend;\nlet gate = backend.auth_gate(); // one gate, cloned into every route state\nlet limits = ActionRateLimits::defaults(backend.rate_limiters); // one budget across RPC, WS, auth\nlet mut specs = protocol_action_specs();\nspecs.extend(backend.auth_spec_set(authorize, role_registry));\nspecs.extend(app_action_specs(&app));\n// then the testing binary's seams (its extra specs, then the manifest over the\n// whole list), then the compile; a failed compile refuses the boot\nlet registry = assemble_action_registry(\n    specs, backend, || Arc::new(app.clone()),\n    extra_action_specs_factory, final_action_specs_factory,\n)?;\n// refuses a per-method budget the registry can't charge\nlet dispatch = backend.action_dispatch(gate.clone(), registry, &limits)?;\nlet group = RouteGroup::new(\n    \"api\",\n    probe_router(SERVER_NAME) // `/health` and `/`; `health_router()` when `/` is the app's\n        .merge(ready.unwrap_or_default())\n        .nest(\"/api/account\", backend.auth_rest_routes(gate.clone()).into_router())\n        .nest(\"/api\", rpc_router(dispatch.clone())\n            .merge(register_action_ws(backend.ws_route_state(dispatch, WsRoleGate::AnyAccount))))\n        .merge(backend.audit_stream_router(gate)?),\n    BodyCap::Bytes(DEFAULT_BODY_LIMIT_BYTES),\n);\nlet router = compose_stack([group], fallback_group(), &backend.stack_options());\nOk(BuiltRouter::Live { router, app })\n```\n\n**The consumer declares**:\n\n- `AppBackendSpec`, a `const` (or built once at startup and leaked, for a\n  server whose cookie name or chain follows its command line or what it\n  mounts): session cookie name (`__Host-` prefixed, or the boot refuses),\n  `migration_namespaces`,\n  `expected_schema_json` (the committed fixture `/ready` compares against,\n  regenerated and drift-guarded by a test over\n  `fuz_testing::assert_expected_schema_fixture`; a namespace run only when\n  mounted commits a fragment instead, guarded by\n  `fuz_testing::assert_expected_schema_fragment` and merged at startup with\n  `fuz_db::merge_expected_schemas`), `audit_sse`, `browser_gates`\n- any env of its own, read beside `BaseServerEnv`\n- one function returning its migration chain (a `const fn` when the chain\n  is fixed; one taking what's mounted when it isn't), shared by the boot,\n  `db-status`, and the schema fixture test so they can't drift. Auth first:\n  the other chains reference `actor`.\n- `RunAppOptions`, embedding `SpineRunOptions` as `spine` and adding only its\n  own seams\n- its `App`, its action specs, and its `BuiltRouter` (an enum: the boot-only\n  router alone, or the full router with its app)\n\n**The toolkit owns, and a consumer never re-implements**: the boot\n(`create_app_backend`; its rustdoc has the order), every route state\n(`AppBackend`'s builders), serving and shutdown (`serve_until_shutdown`;\nits order is below, under Upkeep), the standard command line (`start`,\n`db-status`, `--help`; a server with commands of its own extends it over\n`parse_server_invocation`), and the error policy (`StartupError`, whose\n`exit_code()` is `2` for what the operator must fix locally and `1`\notherwise).\n\nThe server's workspace sets `panic = \"unwind\"` in its release profile, so\nthe stack can answer a request panic with a 500 (see ./rust-patterns.md\n§Release profile).\n`fuz_http::server_env`'s module doc lists the shared env vars and their\nrules.\n\nA per-route-state difference is struct-update syntax over a builder's result\n(`AccountRouteState { login_fail_floor_ms: 0, ..backend.account_route_state(gate) }`).\nA bound the core builds is a `SpineBackendOptions` field set before boot,\nnever patched onto the built core. A server with no signup passes\n`signup: None` in its `AuthRestRoutes`.\n\n**A loopback daemon launched with flags** (zzz) makes the same toolkit calls\nand differs around them: it parses its own strict command line, builds its\n`AppBackendSpec` and `BaseServerEnv` at runtime from that line (a per-port\ncookie name), requires a database (no boot-only mode), and trusts no proxy.\n\n### Two binaries over one `run_app`\n\nThe production binary and a `testing_<name>` sibling call the same `run_app`\nand differ only in injected options. The sibling is what the TS cross-backend\nsuite launches.\n\n- Its `main` calls `fuz_testing::testing_server_start`, which answers\n  `db-status` or mints the daemon token under the directory an env var\n  names. A server that already resolves its own directory (zzz) calls\n  `require_daemon_token` on that one instead, so there is one source for the\n  path. It then boots on `fuz_testing::testing_spine_run_options` (a fast\n  test hasher, limiters disabled, that token, the production cleanup\n  schedule), setting what differs with struct-update syntax, and passes an\n  `extra_action_specs_factory` that mounts its `_testing_*` actions:\n  `testing_standard_specs(backend, reset_state)` first, the backdoors every\n  testing server shares, then its own. The reset truncates the server's\n  state with `truncate_reset_state` over the spine's exported table lists\n  plus the server's own tables.\n- `fuz_testing` never enters the production graph: the factory type is\n  generic over the consumer's `App` and lives in `fuz_actions`, each consumer\n  instantiating it with a one-line alias\n  (`pub type ExtraActionSpecsFactory = fuz_actions::ExtraActionSpecsFactory<App>;`).\n  The `testing_` prefix and `check-release` keep the binary unshippable.\n- The factory returns `Result<Vec<ActionSpec>, StartupError>`, so a test seam\n  can refuse the boot.\n- `fuz_actions::FinalActionSpecsFactory` is optional, applied last by the\n  toolkit's `assemble_action_registry` over the assembled spec list. The\n  testing sibling passes `fuz_testing::testing_action_manifest_factory()`,\n  which mounts `_testing_action_manifest` over every method mounted before\n  it and feeds the rate census and the frontend action-manifest parity\n  test.\n- In-process router tests build the core with `fuz_testing::test_app_backend`\n  (`inert_app_backend` without a database) and send through\n  `GatedRouter::send_for_testing` from `fuz_http::TEST_PEER` (`fuz_http`'s\n  `test_router_access` feature, dev-deps only). `fuz_testing`'s crate doc\n  lists the rest: the censuses, the argv pin, the seeding.\n- A `_testing_*` action declares `fuz_testing::TESTING_ACTION_AUTH` (the\n  daemon-token credential only) and never re-declares it: that const is the\n  one fence on the backdoor surface, whose actions write what the production\n  wire never exposes.\n\n## Rules\n\n**Env**\n\n- Read the shared vars through `BaseServerEnv::from_vars(get)`\n  (`from_process()` in `run_app`), so tests inject a map. A consumer with\n  vars of its own keeps them in its own struct beside the base, and its\n  `from_process` is\n  `fuz_http::EnvLookup::read_process(|get| Self::from_vars(&get))`, which\n  refuses a non-UTF-8 value where `std::env::var(k).ok()` would read it as\n  unset. No stray `std::env::var` in router code. Test that retired var\n  names are no longer read.\n- A hand-parsed command line reads `fuz_sys::cli::env_args_utf8()`, never\n  `std::env::args`, which panics (exit `101`) on an argument that isn't\n  UTF-8.\n- **Fail loud, not just closed.** Misconfiguration with a security\n  consequence refuses the boot instead of running degraded. Exit `2`: an\n  empty origin allowlist, a wildcard origin without\n  `FUZ_ALLOW_ORIGIN_WILDCARDS=true`, a malformed trusted-proxy list, missing\n  or weak cookie keys, a database not at READ COMMITTED. Exit `1`, as a\n  build defect: an action registry that doesn't compile (an empty one would\n  answer `method_not_found` to everything).\n- Secret-shaped names carry the `SECRET_` prefix on both spines. A\n  consumer's booleans parse through `fuz_sys::env::parse_stringbool` (a\n  closed set; unknown values error); the spine's wildcard opt-in takes\n  exactly `true` or `false`.\n- `FUZ_TRUSTED_PROXIES` is required on every spine server, like\n  `FUZ_ALLOWED_ORIGINS`, because a default would be wrong silently: too few\n  proxies and every client shares the proxy's address in the rate limits\n  and the audit log, too many and a client picks its own. `127.0.0.1,::1`\n  is a local reverse proxy, and `,` trusts none, the setting for a server\n  with no reverse proxy.\n\n**Browser gates**\n\n- `SameSite=Strict` keeps other sites out but not other ports on the same\n  host, so a `POST` a browser would send cross-origin with no preflight is\n  answered 415. A spine JSON handler (RPC, the auth REST routes) requires\n  exactly one well-formed `application/json` `Content-Type` line: a missing\n  header, any other type, a repeat, an empty line, or a comma is refused. A\n  group whose `POST`s take other bodies sets\n  `RouteGroup::refuse_simple_requests`, which refuses a missing, malformed,\n  or preflight-free type (`text/plain` and the two form types); a route\n  that takes a multipart upload stays outside it and carries its own CSRF\n  defense. Both rest on the server answering no CORS preflight: a CORS\n  layer that grants cross-origin requests reopens what they close.\n- The host gate (DNS rebinding) is on by default: a server answers only to\n  loopback names and the hosts its allowlist names, so a deploy lists the\n  origin it's served from.\n- A loopback daemon lists exact origins. A WebSocket upgrade is a `GET`,\n  never preflighted and outside the content-type gate, so the origin\n  allowlist is what keeps another local page off it, and\n  `http://localhost:*` admits every local page.\n- A hand-written route reads its query with `RawQuery` and\n  `fuz_http::read_query_pairs` (then `query_first`), and its path params\n  with `fuz_http::RouteParams<T>` as its first extractor that can refuse,\n  never axum's `Query` or `Path`: those decode leniently and refuse in plain\n  text. An undecodable query is `invalid_query_params`, a param\n  `invalid_route_params` (./twin-impl.md §Request input). The fuz\n  workspace enforces it with clippy's `disallowed-types` and\n  `disallowed-methods` (axum's `Path`, `RawPathParams`, `Query` and `Form`,\n  `form_urlencoded::parse`, `Url::query_pairs`); a consumer workspace copies\n    those entries into its own `clippy.toml` and holds the copy and its\n  suppressions with a `fuz_testing::request_reads_census!` test.\n- A handler that reads a JSON body takes `fuz_http::InboundBody` as its last\n  extractor, where it would take `Bytes`, and its state hands over the\n  server's in-flight budget (`FromRef`). The body is charged to the budget\n    as it arrives, and a refusal (the budget spent, or too many JSON tokens)\n  is carried to the handler, which answers it after its own earlier checks:\n  `fuz_http::parse_json_body` takes the body and answers a REST route's\n  refusals, and `InboundBody::admit` gives a handler with a shape of its own\n  the body or the refusal.\n\n\n- Route each path in one `RouteGroup`: each group's method router carries\n  the 405 fallback, and `compose_stack` panics at boot on a path split\n  across two. A server with a static or SPA fallback of its own answers an\n  unmatched `/api/` path with `fuz_actions::server::unmatched_route_response`.\n- A server's own token verb mints through `fuz_auth::create_capped_api_token`\n  and writes its own rows after it in the same transaction. One that mints a\n  session takes the account lock first (./db-patterns.md §Locks and order).\n\n**Rate limiters**\n\n- **An attempt whose work awaits is reserved, then settled**: `try_reserve`\n  (or `reserve`, which waits a bounded time for a slot held only by attempts\n  in flight) before the work, then `record` or `release` by the outcome. A\n  `check`, an await, then a `record` lets a concurrent burst past the cap.\n  The dispatcher charges a spec's own rate class.\n- Build every spine limiter through `RateLimiterMode`\n  (`mode.limiter(fuz_auth::DEFAULT_LOGIN_IP_RATE_LIMIT)`), never\n  `Some(Arc::new(RateLimiter::new(…)))` with a conditional null. Production\n  passes `Enforced` and the testing binary `DisabledForTesting`, so a newly\n  wired surface can't stay enforced while the rest are off, and a process\n  that nulls a limiter says so at startup.\n- A consumer-owned limiter that isn't a spine surface (an upload cap) stays\n  live in both modes.\n\n**Upkeep**\n\n- The spine's auth cleanup rides on the router. `SpineBackendOptions`\n  carries an `AuthCleanupSchedule` with no implicit default:\n  `AuthCleanupSchedule::DEFAULT` in production, `Every` with its own\n  `interval` and `audit_retention` for a server with a reason to differ,\n  `Off` for a server held to a twin that sweeps nothing, or a test that\n  must not sweep. The cleanup also deletes audit rows past\n  `audit_retention` (`DEFAULT_AUDIT_RETENTION` unless there's a reason to\n  differ), a number of days per outcome, each from 1 through\n  `AUDIT_RETENTION_MAX_DAYS`, else the boot refuses.\n- A server's own periodic work goes in `ServeOptions::extra_upkeep`: each a\n  boxed closure taking the shutdown token and calling\n  `fuz_http::spawn_periodic` or a spine sweeper\n  (`fuz_fact::spawn_orphan_temp_sweeper` for a server with a disk fact\n  store). All upkeep starts after the bind, so migrations have run, and must\n  stop on the token: the shutdown joins it within its one bound and aborts\n  it past that. `build_router` spawns nothing.\n- The router carries what serving it owes: `AppBackend::stack_options`\n  sets the backend's `ServeDuties` (the auth cleanup, the connection closer\n  and the `BackgroundWrites` tracker), and `serve_until_shutdown` discharges\n  them. It binds, spawns the upkeep and serves; then, within one drain\n  timeout counted from the token, it closes live connections and drains the\n  requests, joins the upkeep, and drains the detached writes. Compose a live\n  router only over the backend's options: one over\n  `StackOptions::without_backend` is served with no cleanup, no close and no\n  drain.\n- **The stack clears an invalid session cookie, not a handler**:\n  `AppBackend::stack_options` also sets `StackOptions::cookie_clear` from\n  the auth gate. Invalid is what the cookie alone shows (unreadable, badly\n  signed, expired); one whose session row is gone is left.\n- A shutdown that gives up on anything is a failed exit:\n  `serve_until_shutdown` returns `StartupError::ShutdownGivenUp` with the\n  counts (exit `1`), and prints no `shutdown complete` line.\n- Consumer teardown (killing child processes) runs after\n  `serve_until_shutdown` returns.\n\n**Actions and the JSON-RPC envelope**\n\n```rust\n#[derive(Deserialize)]\n#[serde(deny_unknown_fields)]\nstruct ThingGetParams { id: Uuid }\n\nfn thing_get_spec() -> ActionSpec {\n    // `action_handler` gives the unannotated closure its higher-ranked type\n    let handler = fuz_actions::action_handler(|params, ctx| {\n        Box::pin(async move {\n            let ThingGetParams { id } = fuz_http::parse_strict_params(params)?;\n            let thing = fuz_db::action_db_call!(ctx, query_thing_get(id))\n                .map_err(|e| fuz_http::internal_error_with_source(\"thing_get\", &e))?\n                .ok_or_else(|| fuz_http::not_found(\"thing\", None))?;\n            fuz_http::serialize_result(thing)\n        })\n    });\n    ActionSpec::read_only(\n        \"thing_get\",\n        AuthSpec::account_grain(CredentialGate::Any),\n        InputShape::Object,\n        handler,\n    )\n}\n```\n\n- Input is a typed `#[derive(Deserialize)]` struct with\n  `#[serde(deny_unknown_fields)]`, read by `fuz_http::parse_strict_params`\n  (an explicit `null` is refused as a strict schema refuses it;\n  `parse_strict_params_allowing_null` names the keys that may be null). No\n  `params.get(…).and_then(Value::as_str)` chains.\n- Errors come from `fuz_http`'s constructors (`invalid_params`, `not_found`,\n  `conflict`, `forbidden`, `validation_error`, `rate_limited`,\n  `internal_error`), never a hand-built envelope. The cross-backend tests\n  assert the envelope.\n- Whenever there is an error value, use\n  `internal_error_with_source(context, &e)` or `db_unavailable_with_source`\n  (or their flat-REST `*_response_with_source` forms), which log its cause\n  chain and SQLSTATE. The label is for the log and never reaches the client;\n  a text meant for a person goes through\n  `internal_error_with_public_message(message, &e)`. With no error value,\n  `internal_error_with_logged_context(context)` logs the label and answers\n  the same fixed text. Plain `internal_error(text)` logs nothing and sends\n  `text` to the client.\n- Codes are `JsonrpcErrorCode` variants, never magic numbers. A consumer's\n  own code is one `const` declaring number and HTTP status together,\n  `ConsumerErrorCode::new(-32020, StatusCode::BAD_GATEWAY)`, emitted with\n  `consumer_error(code, message, data)`. `new` refuses a base-set number, a\n  code outside `-32099..=-32000`, and a non-error status, at compile time.\n- **The dispatcher owns the transaction.** A spec declared with side effects\n  (`ActionSpec::with_side_effects`; `read_only` otherwise) runs in one,\n  committed after the handler returns, and a handler never commits. A handler\n  reaches the database through `ctx.db`, which is a pooled client or that\n  transaction: `fuz_db::action_db_call!(ctx, query_x(…))` runs\n  `query_x(client, …)` over whichever it holds (`action_db_call_ctx!` passes\n  `&ctx` after the client, for a mutation's audit), and\n  `fuz_db::action_db_dispatch!(ctx.db, client => …)` is the general form.\n  Effects that leave the database (closing a socket, a notification) queue\n  on `post_commit_effects` and run after the commit.\n- `ActionSpec::no_db` is for a handler that uses no database: its context\n  carries no `db`, and no client is checked out while it runs. Pass `true`\n  for its `side_effects` argument when the handler changes anything outside\n  the request, which keeps the method off `GET /rpc`.\n- **An action's audit row goes through `ctx.audit_emit(client, input)`**,\n  which routes it by outcome: a success row is written in the transaction of\n  its change, a failure row on the pool, so it survives the rollback.\n- Code that opens its own transaction (a hand-written route, a task) commits\n  with `fuz_db::commit_checked`, which refuses to commit a transaction a\n  swallowed statement error already aborted. That commit also marks the\n  request, so a client that drops it past the commit no longer cancels\n  what follows (`fuz_db::CommitWatch`). An autocommit write on a pooled\n  client, or a commit on a task the request spawns, marks nothing: a\n  request write with a tail (a broadcast, a close, an effect, an audit\n  row) goes in a transaction committed through `commit_checked`, or keeps\n  its tail on the task that commits. Such a route that resolves an acting\n  actor calls `fuz_auth::route_helpers::reconfirm_route_role_snapshot` last\n  before that commit, as the dispatcher reconfirms an action: a refusal\n  writes the `role_snapshot_refused` row on the pool and answers 403\n  `role_revoked`.\n- Gate reads by the action's `AuthSpec`, not by which transport it arrived\n  on.\n\n**Handler context**\n\n- `ActionContext<'a>` is the borrowed per-request seam (its rustdoc lists\n  the fields). Thread `signal`, the request's cancellation token, into long\n  work. `connection_id` is set on WebSocket and `None` on HTTP.\n- A handler whose spec requires an actor takes it with\n  `ctx.auth.require_actor()?`: a missing one is a wiring bug, answered\n  `internal_error`. Only a handler that admits anonymous or account-grain\n  callers reads `ctx.auth.actor()` and branches.\n- Handlers capture `Arc<App>`, so the compiled registry can't exist before\n  the App. Where the App must hold its registry, the field is a\n  `OnceLock<Arc<ActionRegistry>>` set after construction.\n- Streaming past the request needs an owned sender, since the borrowed\n  `notify` can't move into a `'static` closure: build a boxed\n  `Fn(Value) + Send + Sync` that wraps chunks with `fuz_http::notification`\n  and routes through `ConnectionRegistry::send_to`, only when the request\n  carries a progress token and arrived over WebSocket. Over HTTP the action\n  doesn't stream.\n\n**Realtime**\n\n- Admission, close-on-revoke, the per-account connection cap, outbound queue\n  budgets, write deadlines, credential-expiry closes, and shutdown closes are\n  spine-owned. A consumer mounts `register_action_ws` (or\n  `register_action_ws_with_options` to set `ActionWsOptions`:\n  `max_message_bytes`, `outbound_queue_bytes`, `receive_timeout`) and the\n  audit stream, and writes none of it.\n- `required_roles` on the WebSocket is a `WsRoleGate`: `AnyAccount`, or\n  `WsRoleGate::only(&[..])`, which doesn't build from an empty list. The\n  roles hold for the socket's life: revoking one closes the account's\n  sockets on that endpoint.\n- A consumer that writes its own WebSocket handler admits through\n  `fuz_actions::admit_upgrade`, after every upgrade gate. It registers the\n  connection pending, so a revocation can already close it, re-reads the\n  credential, the acting actor, and the required roles on an autocommit pool\n  client, so it sees every revocation committed before it, and only then\n  admits, which is where the per-account cap evicts: a refused request never\n  evicts a live socket. A stream of its own runs the same phases over\n  `SseRegistry::subscribe_pending`, `fuz_auth::recheck_admission`, and\n  `admit`. Admitting in one step leaves a connection on a credential revoked\n  during the upgrade.\n- Both registries bound what waits to be sent: a WebSocket's sender is built\n  with a byte budget (`fuz_realtime::connection_channel`), and a connection\n  that falls behind it is closed, never waited on. A long-lived response a\n  consumer builds off the registries owes its own outbound bound; the serve\n  loop's write-progress deadline still ends it once its client stops reading.\n- Close codes are `fuz_realtime`'s `WS_CLOSE_*` constants, whose rustdoc\n  says when each is sent; codes and reason strings match `fuz_app`'s. Its\n  client schedules no reconnect after 4001 (the credential was revoked or\n  expired), 4004 (a newer connection took the account's slot), or 4006 (a\n  required role was revoked).\n\n**Migrations and tables**\n\n- Substrate DDL lives in the owning crate (`fuz_auth::AUTH_MIGRATIONS`,\n  `fuz_cell::CELL_MIGRATIONS`, `fuz_fact::FACT_MIGRATIONS`). The consumer\n  lists them with its own namespace in `AppBackendSpec`, and the boot runs\n  them. Namespaces and migration names match the TS twin, so one database\n  serves either backend.\n- Migration names are descriptive (`full_<domain>_schema`, then named\n  appends), never `_vN`.\n- **An entry that has run doesn't change; append another.** The runner\n  records each entry's checksum, over its raw SQL, comments included, and a\n  text that no longer matches refuses the boot. A namespace whose entries are\n  edited in place declares `.editable()` and gets a warning instead. The\n  spine's own modes are fixed: `fuz_cell` is editable, `fuz_auth` and\n  `fuz_facts` aren't.\n- **A changed schema regenerates two committed files**: `expected_schema.json`,\n  the column names `/ready` checks, and `schema_description.txt`, everything\n  else (types, defaults, constraints, indexes, collations), written on\n  PostgreSQL and compared by `fuz_testing::assert_schema_description`. A\n  spine schema change does this to every consumer.\n- Query modules and column projections: ./db-patterns.md.\n\n**Internal routes**\n\n- A loopback-gated internal route checks that the `ConnectInfo<SocketAddr>`\n  peer is loopback and a per-resource secret. `X-Forwarded-For` can't fake\n  the peer.\n\n## Daemon lifecycle on the client side\n\nA CLI that starts, stops, and probes its daemon models liveness as **one\nstate enum and one resolver** (`Running(info)`, `Unresponsive(info)`,\n`Stopped`, `Stale(info)`), not scattered `pid_alive` and `healthy` booleans.\n\n- The lifecycle splits by transport. `fuzd`'s Unix-socket lifecycle is\n  `fuz_daemon`; an HTTP daemon's (a port in `daemon.json`, a `/health` probe)\n  stays local to its own CLI and reuses only `fuz_sys` primitives. Don't\n  build a transport-generic lifecycle crate for one consumer.\n- A pid alone doesn't identify a process. Record what distinguishes this\n  boot (start ticks, a boot id) and compare it before signalling.\n- An HTTP daemon's lifecycle code never enters the `fuz` / `fuzd` graph.\n\n## check-release\n\n`cargo xtask check-release` audits the dependency graph of every shipped\nbinary. Each workspace with path deps on fuz crates wraps the shared audit\nand never hand-rolls it:\n\n- `fuz_audit::xtask_main()` — a complete single-command xtask in one line\n- `run_check_release_cli()` — for an xtask with commands of its own\n- `run_check_release_cli_with_rules(&AuditRules)` — extra forbidden crates\n  and per-binary forbids, for a workspace with its own trust boundaries (fuz\n  forbids `fuz_sign` everywhere and the installer crates in `fuz` / `fuzd`)\n\nIt refuses a forbidden crate (`fuz_testing`, `fuz_audit`) declared on a\nnormal or build edge of any local package outside `testing_*` and\n`dev_only`, or reached by a shipped binary's runtime graph walked with every\nfeature on; a violation of the built-in library layering rules (which crates\na storage or OS leaf must never reach); a `test_*` feature enabled on a\nrelease edge; a crate with no `[lints]`, or whose re-declared tables have\ndrifted from the workspace's (a dropped lint, a changed level, `unsafe_code`\nbelow `deny`, or a crate-root lift of it); and a file in `tests/` that no\ntarget runs, or a CI PostgreSQL leg whose package list isn't the crates with\nDB tests (./rust-patterns.md §Testing). Exit `0` clean, `65` a policy\nviolation, `69` / `70` a tooling failure. The output lists the subjects it\nchecked, so a renamed crate shows up instead of passing silently.\n\n- The xtask crate carries `[package.metadata.fuz_audit] dev_only = true`,\n  the one setting that can't be inherited from the workspace.\n- Grow the layering rules one per real invariant. A rule must account for\n  what the subject's legitimate deps pull in, since the walk covers the\n  whole runtime graph.\n- Why a forbidden capability is a crate and not a feature:\n  ./rust-dependencies.md §Isolate by crate.\n","/skills/fuz-stack/references/svelte-patterns.md":"---\ndescription: Svelte 5 in the stack — state, deriveds, contexts, snippets, attachments, events\n---\n\n# Svelte 5 Patterns\n\nThe stack's deltas over Svelte's own docs, not a runes tutorial. Runes mode\neverywhere and no legacy syntax: no `$:`, `export let`, `on:click`, slots,\nstores, `use:` actions, or `<svelte:component>`. Shared state is a class with\nrune fields, provided through context.\n\n## State\n\n- **`$state.raw()` for a value that is only ever reassigned; `$state()` for\n  an object or array mutated in place** (`push`, a property write, `bind:` on\n  a property). Mutating a raw value changes it and updates nothing. For a\n  primitive the two behave the same.\n- **A field assigned in the constructor is declared with `!`**:\n  `theme: Theme = $state.raw()!;` (fuz_ui's `ThemeState`).\n- **`JSON.stringify` and `toJSON()` walk a `$state()` proxy. `structuredClone`,\n  `postMessage`, and IndexedDB throw on one**: pass `$state.snapshot(value)`.\n- **A declaration initialized with `$state.snapshot(x)` loses the clone in\n  server output** (seen through Svelte 5.60): `const r = $state.snapshot(x)`\n  compiles to `const r = x` there, and `let` likewise, so a write to `r`\n  writes `x`. Client output and expression positions\n  (`return $state.snapshot(x)`) are fine.\n\n## Deriveds\n\n- **`readonly` on a `$derived` class field** unless reassigning it is the\n  point.\n- **A `$derived` that markup reads returns `undefined`; it doesn't throw.** A\n  throw crashes every consumer's render. Guard at the call site.\n\n  ```typescript\n  // zzz thread.svelte.ts\n  readonly model: Model | undefined = $derived.by(() =>\n  	this.app.models.find_by_name(this.model_name)\n  );\n  ```\n\n- **A `$derived` field that reads a field declared without an initializer\n  uses `$derived.by(() => …)`.** A field assigned only in the constructor\n  trips TS2729 \"used before its initialization\" in a direct\n  `$derived(this.app.lookup(this.name))`. A field declared `= $state.raw()!`\n  counts as initialized. Both forms read lazily at runtime; only the\n  typecheck differs.\n- **A `$derived` belongs to the effect that was running when it was created.**\n  State built during a component's init, in `onMount`, or in an `$effect`\n  stops recomputing when that component or effect is destroyed, and reads\n  return the last value (Svelte warns `derived_inert` in DEV). State that must\n  outlive its creator is constructed outside any effect: an event handler, an\n  async continuation, or a never-destroyed `$effect.root` (zzz's\n  `create_detached`).\n- **A value computed in markup is `{const x = $derived(…)}`**, not the legacy\n  `{@const}`. Without `$derived` it's read once and never updates, and nothing\n  warns. Inside a `{#snippet}` write `{const x = $derived.by(() => …)}`:\n  ESLint's parser fails on `$derived(…)` there, and `gro check` doesn't lint.\n- **An immutable tree built at module scope uses getters with private\n  caches, not `$derived`.** Svelte's server runtime memoizes a `$derived` only\n  when it is created during a render, so a module-scope instance recomputes\n  on every read while prerendering. fuz_ui's `Library`, `Module`, and\n  `Declaration`:\n\n  ```typescript\n  #repo_url: Url | undefined;\n  get repo_url(): Url {\n  	return (this.#repo_url ??= repo_url_parse(this.pkg_json.repository)!);\n  }\n  ```\n\n  Reactivity moves up a level: swap the instance, don't mutate it.\n\n## State classes\n\n- **No module-level runes for shared state.** A module-level `$state` behind\n  getters is a hidden global: it can't be reset per test or session, a second\n  instance is impossible, and under SSR it leaks between requests. Export a\n  class, instantiate it at the right root, and share it by context:\n\n  ```typescript\n  export const world_ui_context = create_context<WorldUiState>();\n  export class WorldUiState {\n  	show_map: boolean = $state.raw(false);\n  	show_sidebar: boolean = $state.raw(true);\n  }\n  // layout: world_ui_context.set(new WorldUiState()); descendants: world_ui_context.get()\n  ```\n\n- **A serializable class pairs `Foo`, `FooJson`, and `FooOptions`** (usually\n  `Partial<FooJson>`), with `toJSON(): FooJson`. fuz_ui's `ThemeState` is the\n  small exemplar. zzz's Cells make `FooJson` a fuz_schema schema and hydrate\n  from it in a base class (see ./fuz-schema.md §Input and output types).\n- **A `Map` or `Set` mutated in place is a `SvelteMap` or `SvelteSet`** from\n  `svelte/reactivity`: `$state()` proxies neither, so `.set()` on a plain one\n  updates nothing. One that is replaced whole on each change is a\n  `ReadonlyMap` or `ReadonlySet` in `$state.raw()` (cord's\n  `CordSpaceAudienceState`). A collection read by several lookups keeps\n  secondary indexes beside the primary map, so a derived does a `.get()` and\n  not an array scan (zzz's `IndexedCollection`).\n- **An imperative loop is a plain class with no runes**, mounted by a thin\n  component: a canvas renderer, a `requestAnimationFrame` loop, a long-lived\n  pointer tracker. Its fields stay non-reactive so per-frame writes schedule\n  nothing, and the component calls its `destroy()` on unmount (zzz's\n  `MarkdownScrollSync`).\n- **Role-gated UI reads global grants**: `auth.is_admin` or\n  `auth.has_global_role(role)` on fuz_app's `AuthState`, the rule the\n  server's role gates apply. Never scan grant role names, which reads a\n  grant scoped to one resource as authority everywhere.\n\n## Contexts\n\n`create_context<T>()` from `@fuzdev/fuz_ui/context_helpers.ts` is the one way\nto define a context; nothing calls `setContext` or Svelte's `createContext`\ndirectly. Without a fallback, `get()` throws when unset and `get_maybe()`\nreturns `undefined`. With `create_context(() => fallback)`, `get()` returns\nthe fallback. A library below fuz_ui in the dependency order carries its own\ncopy of the helper, as mdz does.\n\n```typescript\nexport const frontend_context = create_context<Frontend>();\nexport const section_depth_context = create_context(() => 0);\n```\n\n**A context whose value can be replaced holds a getter**, `() => T`, so the\ncontext itself never changes (`theme_state_context`, `library_context`). Read\nit lazily. Calling the getter once at init captures a snapshot:\n\n```typescript\ntheme_state_context.set(() => theme_state);\n// a consumer\nconst get_theme_state = theme_state_context.get();\nconst theme_state = $derived(get_theme_state());\n```\n\n**A child that registers with its parent does it during init**, not in an\neffect, which the server never runs. Pass getters for what can change, and give\n`onDestroy` the function that removes it. That function removes only its own\nentry, since a replacement initializes before the old child is destroyed:\n\n```typescript\n// after fuz_ui's TomeHeader.svelte, simplified\nconst id = $props.id();\nonDestroy(\n	docs_links.add(\n		{\n			id,\n			get text() {\n				return title;\n			}\n		},\n		page.url.pathname\n	)\n);\n```\n\n`onDestroy` runs on the server too, as the render ends, and a parent that renders\nthe entries has to read them after its children.\n\n## Snippets and each blocks\n\n- **A snippet takes typed arguments.** fuz_ui's `Dialog` hands its content a\n  `DialogContext` (`children: Snippet<[dialog: DialogContext]>`), and a\n  generic list (`generics=\"T\"` on the script tag) takes `Snippet<[item: T]>`,\n  as zzz's `SortableList` and fuz_app's `Datatable` do.\n- **A tree renders through recursive snippets, not a recursive component**,\n  so the whole tree is one component instance and one set of context reads\n  (mdz's `MdzNodeView`).\n- **`icon?: string | Snippet`** branches on `typeof` at the render site\n  (`Card`, `Alert`).\n- **Every `{#each}` is keyed** (the lint config requires it), by identity:\n  `(item.id)`. The index is a key only for a positional list that never\n  reorders.\n\n## Effects\n\nAn effect is the last resort. Compute with `$derived`, sync an element with\n`{@attach}`, react to the user in an event handler.\n\n- No `if (browser)` inside an effect: effects don't run on the server.\n- `<svelte:window>` and `<svelte:document>` for global listeners, not an\n  effect around `addEventListener`.\n- `effect_with_count(fn)` from `@fuzdev/fuz_ui/rune_helpers.svelte.ts` passes\n  a run count, so an effect that persists a change can skip the first run.\n  Read the state before the early return, or the first run tracks nothing\n  and the effect never reruns:\n\n  ```typescript\n  // fuz_ui ThemeRoot.svelte\n  effect_with_count((count) => {\n  	const v = theme_state.color_scheme;\n  	if (count === 1) return;\n  	save_color_scheme(v);\n  });\n  ```\n\n- **Measure an element with a binding**: `bind:clientWidth`,\n  `bind:offsetHeight`, or another of Svelte's dimension bindings, not\n  `bind:this` plus a `ResizeObserver` in an effect. An observer made by hand is\n  for what a binding can't do: watch an element the component doesn't render\n  (the scroll container, `document.body`), or run an attachment's or a state\n  class's own measuring.\n- **`untrack` a call that runs the page's code**: `focus()`, `showModal()`, and\n  `showPopover()` fire events at once, so in an effect or an attachment any state\n  that a listener reads becomes a dependency (fuz_ui's `Dialog.svelte`).\n\n## Attachments\n\n`{@attach}` replaces `use:`. A standalone attachment is exported as a factory\nthat takes its config and returns the `Attachment`:\n`{@attach autofocus(options)}` (fuz_ui's `autofocus.svelte.ts`).\n\n- **An attachment that builds an expensive observer takes a getter**, as\n  `intersect(() => params)` does, and reads it in an effect of its own.\n  Reactive callbacks then update without rebuilding the observer.\n- **An attachment runs in an effect**, so one that reads reactive state\n  reruns when it changes. A class exposes attachments as fields to share its\n  state with the element:\n\n  ```typescript\n  // after zzz's scrollable.svelte.ts, simplified\n  export class Scrollable {\n  	scroll_y: number = $state.raw(0);\n  	readonly scrolled: boolean = $derived(this.scroll_y > 0);\n\n  	container: Attachment = (element) => {\n  		const onscroll = () => {\n  			this.scroll_y = element.scrollTop;\n  		};\n  		onscroll(); // the event won't fire on mount\n  		return on(element, 'scroll', onscroll);\n  	};\n\n  	// reruns when `scrolled` flips\n  	target: Attachment = (element) => {\n  		if (!this.scrolled) return;\n  		element.classList.add('scrolled');\n  		return () => element.classList.remove('scrolled');\n  	};\n  }\n  // <div {@attach scrollable.container} {@attach scrollable.target}>\n  ```\n\n## Props\n\n- **Treat a prop as a value that will change.** Derive from it; never read it\n  once at init.\n- **Rest props are typed from `SvelteHTMLElements['div']`** (`svelte/elements`),\n  intersected with the component's own props, spread as `{...rest}`, with the\n  class merged as an array after the spread (`class={['card', rest.class]}`).\n  A caller may pass an array or object, which interpolation\n  (`class=\"card {rest.class}\"`) turns into a string.\n- **The caller's class goes last**: `class={['card', { selected }, rest.class]}`.\n  In Svelte 5.63, a `false` in a class object removes that class from everything\n  before it, so with the flags last, `selected={false}` strips a caller's own\n  `selected`.\n- **When the root tag varies**, don't intersect both element types. Type the\n  shared rest as `HTMLAttributes<HTMLElement>` and take each branch's own\n  attributes as an `*_attrs` prop: `Card`'s `a_attrs?: SvelteHTMLElements['a']`,\n  `Alert`'s `button_attrs` and `div_attrs`.\n- **`$props.id()`** for `id`/`for` pairs and SVG `<defs>` references. No\n  counters, no `crypto` ids.\n- **An owner that may refuse a `$bindable` value binds a getter and a setter**:\n  `bind:value={() => size, (v) => { if (in_stock(v)) size = v; }}`. With a plain\n  `value={size}` the component shows its own write until it's passed another\n  value.\n- **A helper that gives an element attributes and behavior returns props to\n  spread**, with the attachment under `createAttachmentKey()`: fuz_ui's\n  `<button {...tooltip('save')}>`.\n- Props are documented inline in the `$props()` type (see\n  ./tsdoc-comments.md).\n\n## Events\n\n- **`on()` from `svelte/events` for a DOM listener added in code**: an\n  attachment, a `.svelte.ts` class, a helper. It keeps ordering with\n  Svelte's delegated handlers and returns its cleanup. On an ancestor it\n  runs the delegated handlers below it first; on the event's target it runs\n  before them, so a listener there can `swallow` the element's own\n  `onclick`, as `PendingButton` does while pending. This is the form for\n  new code; some listeners still call `addEventListener`. Non-DOM targets (an\n  `AbortSignal`, a `WebSocket`) take `addEventListener`.\n- **Handling an event claims it.** `swallow(event)` from\n  `@fuzdev/fuz_util/dom.ts` calls `preventDefault()` and\n  `stopImmediatePropagation()`; reach for it where a handler would call\n  `preventDefault` on a key or pointer event that other handlers could also\n  see. `swallow(e, false)` uses `stopPropagation` in place of the immediate\n  form, and `swallow(e, true, false)` leaves the default. A parent that must\n  see the event first listens in the capture phase. A form's `onsubmit` just\n  calls `preventDefault()`.\n- A conditional handler passes `undefined` to detach:\n  `onkeydown={active ? on_keydown : undefined}`.\n\n## Styling\n\nComponent CSS, conditional classes, the theming API, and the scoped-selector\ntrap are in ./css-patterns.md §Components.\n","/skills/fuz-stack/references/task-patterns.md":"---\ndescription: Gro tasks — .task.ts modules, names vs paths, the policy file and grant flags, Args schemas, invoke_task, errors, the config and genfiles on gro's host modules\n---\n\n# Task Patterns\n\nA gro task is a `*.task.ts` module exporting a `task` object. This page is the\nconventions and traps; the full mechanics are gro's own `src/docs/task.md`.\n\n```typescript\n// src/lib/greet.task.ts, run as `gro task src/lib/greet.task.ts --name Claude`\nimport type { Task } from '@fuzdev/gro/task.ts';\nimport * as s from '@fuzdev/fuz_schema/schema.ts';\nimport { meta } from '@fuzdev/fuz_schema/meta.ts';\n\n/** @nodocs */\nexport const Args = s.object({\n	name: s.with_default(meta(s.string, { description: 'who to greet', aliases: ['n'] }), 'world')\n});\nexport type Args = s.Infer<typeof Args>;\n\n/** @nodocs */\nexport const task: Task<Args> = {\n	summary: 'greet someone by name',\n	Args,\n	run: async ({ task_args, log }) => {\n		log.info(`hello, ${task_args.name}!`);\n	}\n};\n```\n\n- **Imports**: `@fuzdev/gro/task.ts` has `Task`, `TaskContext`, and\n  `InvokeTask`; `@fuzdev/gro/task_error.ts` has `TaskError`, `ReportedError`,\n  and their guards. The bare `@fuzdev/gro` entry re-exports the `Task`,\n  `TaskContext`, `Gen`, `GenContext`, `Plugin`, and config types and\n  `TaskError`, and nothing else. Both spellings are in use: follow the files\n  beside the one you are in.\n- **A `@nodocs` doc comment on `Args` and `task`.** Every task module exports\n  those two names, so in a library's `src/lib` they would collide under the\n  flat-namespace check.\n\n## Names and paths\n\n**A name means a builtin. A project task runs by path.** `gro check` reaches\ngro's `check`; `gro task src/lib/db/migrate.task.ts` runs yours, relative to\nthe project root, the `.task.ts` suffix (or `.task.js`) required. Nothing is\nsearched, and a project task never shadows a builtin. `gro` alone lists the\nbuiltins, `gro task` the project's tasks under `src/`. A task's own flags go\nafter the path.\n\n- **To change what a builtin does, wrap it**: a task that takes the builtin's\n  own `Args` (`import { Args } from '@fuzdev/gro/test.task.ts'`) and invokes\n  it by name, with the `package.json` script pointed at the wrapper's path.\n  `gro check` still runs the builtin, not the wrapper. Pass the forwarded\n  args on, `invoke_task('test', task_args, { implicit_rest_args })`: an\n  invoked task gets none otherwise, and the `--watch` of\n  `gro task src/lib/test.task.ts -- --watch` is dropped silently.\n- **To run a task a package ships, call its factory in a task file of your\n  own.** fuz_repos exports `create_gitops_plan_task(get_deps)`, and the\n  project's `src/tasks/gitops_plan.task.ts` passes the config and the handles\n  it opens, so the project picks what each program may see\n  (./dependency-injection.md §Roots).\n- **To ship a task, export a `create_*_task` factory** from a module not named\n  `*.task.ts`, with its schema named for the task (`GitopsPlanTaskArgs`), since\n  a library's exports share one namespace. The exception is a setup task that\n  creates those task files: fuz_blog's ships as a task module and runs by its\n  path in `node_modules`, on the Node gro\n  (`gro task node_modules/@fuzdev/fuz_blog/dist/init.task.js`).\n\n## The policy file and grants\n\ngro runs a project task itself, in a kernel box, only when the project's\n`gro.policy.json` lists the task. An unlisted task goes to the Node gro the\nproject installed, which confines nothing.\n\n```json\n{\n	\"tasks\": {\n		\"src/routes/post.task.ts\": { \"invokes\": { \"gen\": {} } },\n		\"src/test/fixtures/mdz/update.task.ts\": {}\n	}\n}\n```\n\n- **A key is the task's path from the project root, and `invokes` names the\n  builtins it may invoke**, of `format`, `gen`, `lint`, `test`, and\n  `typecheck`. Invoking one the entry doesn't name fails the run.\n- **A listed task reads the project and nothing more until a grant says\n  so.** Its run holds the grants of the builtins its entry names, so listing\n  `gen` or `format` hands it their write on the project, and the grant flags\n  of the command line: `--allow-read=`, `--allow-write=`, `--allow-env=`,\n  `--allow-run=` and the rest, which gro's `src/docs/run.md` defines.\n- **Grant flags go right after `task`, before the path**:\n  `gro task --allow-read=.. src/routes/evidence_check.task.ts`. After the\n  path they are a usage error, and no flag of a task's own may start\n  `--allow-`. `-A` is refused for a task in the box. Name the home directory\n  `$HOME`, never `~`. The Node gro takes\n  the same flags with a warning that they confine nothing, so one command\n  line serves both, and a repo's `CLAUDE.md` records the line each task\n  needs.\n- **Write a directory a flag grants through a handle opened on it**,\n  `await fs.open_dir(import.meta.dirname)`. `fs.project` and the handles\n  made from it don't carry a narrower directory's grant: they write under a\n  grant on the project's root, `--allow-write=.` or the write a listed `gen`\n  or `format` brings.\n- **A refusal fails the run even when the code catches it**: a read, write,\n  environment variable, or program the run wasn't granted. A `try`/`catch`\n  probe is not a fallback there.\n- **What only the Node gro has also fails the run**: a `node:` import, a host\n  module gro doesn't have (`net.ts` and `watch.ts` among them; the\n  table is in gro's `src/docs/host_modules.md`), and the task context's\n  `svelte_config` and `graph`. A task that needs one stays unlisted.\n- **List a task once it runs green on gro.** Code that tests\n  `typeof process` or `typeof fetch` takes its other branch there without\n  failing, so a task written for Node can do less and still exit `0`.\n\n## Args\n\n`Args` is a fuz_schema schema, exported with its inferred type under the same\nname. `--help` is generated from it.\n\n- **`s.object`**, so an unknown flag is refused.\n- **`meta(entry, {description, aliases})`** gives the help text and the short\n  flags (`-n`).\n- **A flag that can be left out is `s.with_default`, `s.with_default_fn`, or\n  `s.optional`.** An entry with none of them is required. Don't wrap a\n  default in `s.optional`: a missing key then stays missing and the default\n  never applies.\n- **Positionals** are `_: s.with_default_fn(s.array(s.string), () => [])`:\n  an array or object default is a `with_default_fn`, and an integer is\n  `s.pipe(s.number, s.safe_integer)` (./fuz-schema.md has why).\n- **An opt-out boolean is a `--no-*` pair**:\n  `typecheck: s.with_default(s.boolean, true)` beside\n  `'no-typecheck': s.with_default(s.boolean, false)`. Help shows only the\n  `no-` entry.\n- gro parses with `args_parse` from `@fuzdev/fuz_util/args.ts`, which expands\n  aliases and syncs the `no-` pairs. A new CLI or script outside gro uses\n  the same call, not `node:util`'s `parseArgs`:\n  `args_parse(argv_parse(argv), schema)`, its schema with an entry for `_`,\n  which `argv_parse` always sets. `s.parse_or_throw(Args, value)` expands no\n  alias and syncs no pair, which is fine for a test passing canonical keys.\n\n## Context\n\n`run` receives `task_args`, `config`, `log`, `timings`, `invoke_task`, `gro`\n(the running Gro's version and directory), the forwarded sections as\n`implicit_rest_args` and `raw_rest_args` (§Forwarding args), and\n`svelte_config` and `graph`, which load on first use. A task reaches the\nfilesystem and child processes by importing gro's host modules itself (see\n./dependency-injection.md §Roots for keeping that testable). A host module's\nerror says only `kind: target` in its `message`, with the OS's detail in its\n`cause`: to show one to a person, print it with `format_error_detail` from\n`@fuzdev/gro/error_detail.ts`, not `to_error_message`.\n\n**`invoke_task(name_or_path, args?, {config?, implicit_rest_args?})`**\nfollows the CLI's rule: an input with a `/` or a `.task.ts` or `.task.js`\nsuffix is a path from the project root, anything else a builtin.\n\n- **Invoke, don't import and call.** `other_task.run(ctx)` skips the logging,\n  the forwarded args, and the error handling.\n- **A failed invoked task has already logged its error.** It rejects with a\n  `ReportedError` carrying the original as `cause`, so the invoker reports only\n  that it failed.\n- **An invoked task shares its invoker's `timings` and module graph**, so a\n  `config` passed to it doesn't change what the graph watches; `log` is a\n  child of the invoker's.\n- **Literal names and args are type-checked** against gro's builtins out of\n  the box. A project types its own tasks with a genfile whose output augments\n  the registry, keyed by each task's root-relative path:\n\n  ```typescript\n  // src/gro_tasks.gen.ts\n  import { gen_task_registry } from '@fuzdev/gro/task_registry.ts';\n  import { fs } from '@fuzdev/gro/fs.ts';\n  import { create_fs_paths } from '@fuzdev/gro/fs_paths.ts';\n\n  export const gen = gen_task_registry(create_fs_paths(fs));\n  ```\n\n  A task without an exported `Args` accepts anything, so export the schema.\n  `gro dev` regenerates the registry when a task is added or changed, not\n  when one is deleted: run `gro gen` after removing a task.\n\n## Forwarding args\n\nA `--` section forwards to a tool that some task in the run calls, at any\ndepth. The first word after each `--` names the tool:\n`gro check --lint -- vitest --run foo -- eslint --max-warnings -1`.\n\n- **An outside tool gets its section verbatim**, and a forwarded flag\n  replaces the same flag the task passes itself.\n- **A gro task is `-- gro test --coverage`**, or by path\n  `-- gro task src/lib/foo.task.ts --a`. Forwarded args beat the args passed\n  to `invoke_task`.\n- **`gro test -- --watch` is special to `gro test` invoked directly.** Any\n  other builtin but `gro run` refuses a section starting with a flag, which\n  it would drop:\n  `gro check -- --watch` is refused, so write `gro check -- vitest --watch`,\n  and `gro publish -- --dry` is refused, so write `gro publish --dry`. A\n  project task's sections are never refused: it reads what it likes.\n- **`gro run <path> …rest`** runs a TS file like `node` does. Everything after\n  the path reaches the script, a `--` included, and gro exits with the\n  script's code. A flag before the path is an error, other than `--help` and\n  the grant flags, which on gro are the script's grants as they are a\n  listed task's (§The policy file and grants).\n\n## Errors\n\n| Throw           | Stack | Message logged | Use when                              |\n| --------------- | ----- | -------------- | ------------------------------------- |\n| an `Error`      | yes   | yes            | something unexpected                  |\n| `TaskError`     | no    | yes            | a known failure the message explains  |\n| `ReportedError` | no    | no             | already reported; just exit non-zero  |\n\nThe CLI exits `1`, or the `exit_code` of a `TaskError` thrown by the task it\ninvoked (`new TaskError(message, {exit_code})`, 1 to 255).\n\n**Match a caught one with `is_task_error` and `is_reported_error`**, from\n`@fuzdev/gro/task_error.ts`, never `instanceof`, which misses an error from\nanother copy of Gro, such as a project's install beside the binary's.\n\n## The config and genfiles\n\n`gro.config.ts` loads for every command of Gro's but `gro run` (and the bare\n`gro` and `gro -v`, which gro answers natively), and a genfile runs under\n`gro gen` and `gro check`. Both run inside the run's box, under the same\nrefusals as a listed task (§The policy file and grants): a `node:`\nimport fails to load, so the whole command fails. A `.json` module loads\nwhen imported `with { type: 'json' }`. Reach the filesystem and environment\nthrough gro's host modules, which behave the same on the Node gro:\n\n- **Files**: `import { fs } from '@fuzdev/gro/fs.ts'`, and paths in the\n  project go through its handle `fs.project`: `read_text`,\n  `read_text_if_exists`, `write`, `copy`, `list`,\n  `mkdir(path, {recursive: true})`,\n  `remove(path, {recursive: true, missing_ok: true})`, and `read_text_sync`\n  for a genfile that reads synchronously (gro's `src/docs/fs.md` has every\n  op). Build paths with template strings or the `posix_*` helpers of\n  `@fuzdev/fuz_util/path.ts`, not `node:path`.\n- **A sibling checkout** (`../fuz`) is outside the project: test for it with\n  `fs.real_path`, which follows a symlink anywhere, and treat `not_found` as\n  absent:\n\n  ```typescript\n  import { is_fs_error } from '@fuzdev/gro/fs_error.ts';\n\n  const sibling_exists = async (name: string): Promise<boolean> => {\n  	try {\n  		await fs.real_path(`${fs.project.path}/../${name}`);\n  		return true;\n  	} catch (error) {\n  		if (is_fs_error(error, 'not_found')) return false;\n  		throw error;\n  	}\n  };\n  ```\n\n- **Environment**: `env.get(name)` from `@fuzdev/gro/env.ts`, not\n  `process.env`. On gro only a granted name reads, where an unset one\n  is `undefined`; any other name throws `not_granted`.\n- **Read the environment, and anything outside the project, only inside a\n  plugin hook or a `build_cache_config` function**, never in code that runs\n  at load time: the config's top level (an object-form `build_cache_config`\n  included) runs on every command, and the box refuses what it wasn't\n  granted even when the code catches the error. Plugins run under `gro dev`\n  and `gro build`, which gro leaves to the Node gro, and a\n  `build_cache_config` function runs only in a build, once per build.\n- **Hashes**: BLAKE3 for a new digest (`@fuzdev/gro/blake3.ts`), and\n  `hash_sha512` from `@fuzdev/fuz_util/hash.ts` for a format a consumer\n  fixes, such as a `sha512sum` file.\n- **Float output a check compares**: gro's `Math.tan`, `log`, `exp`\n  and the like are correctly rounded and Node's can differ in the last bit,\n  so a genfile shouldn't round a computed value near a boundary\n  (`Math.ceil(span * (1000 / span))` can give 1001): emit the exact value.\n","/skills/fuz-stack/references/test-strategy.md":`---
description: Test strategy — what a green run ran, choosing an oracle, proving a test can fail, kept faults, retiring a test
---

# Test Strategy

./testing-patterns.md is how a test is written. This is what makes a check
worth trusting: what it is judged against, whether it can fail, and where it
runs. It applies to TypeScript and Rust alike.

## What a green run ran

**A green gate is a claim about the legs it ran, and no others.**

- **A repo's testing doc says which command runs which legs**: the default
  gate, CI on a push, a scheduled run, and what runs only by hand (fuz's
  \`docs/testing.md\` § CI).
- **A leg that needs a server, a sibling checkout, a built binary, or a
  kernel feature is not in the default gate.** Run it before claiming what
  only it shows, and name the leg in the claim: "green on PostgreSQL", not
  "green".
- **A check too slow for the gate still has a gate**: a CI job of its own
  (gro's kept faults, fuz_app's fault replay), a scheduled workflow (the
  Rust-backed cross suites), or a named run before a release. A check that runs
  only when someone remembers it is a review signal.
- **Test the build that ships where the difference can matter.** A test
  binary built with test features or another profile shows that build's
  behavior. gro checks its shipped file from a run off the build tree.

### What the time buys

A slow leg is measured before it is cut: read the log for what is building,
what is running, and what is waiting.

- **Building**: link less (./rust-patterns.md §Testing has the Rust side),
  keep what a rerun rebuilds incremental, and leave out debug information
  nothing reads.
- **Waiting**: tests that each take a round minute are blocked on a timeout,
  not slow.
- **Running**: ask the narrowest question that settles it. A full fault pass
  runs every suite to learn which tests kill a fault; whether the recorded
  one still does takes one file.

Never by dropping a case: what a cut stops checking is named, and something
else holds it.

## Choosing an oracle

A test compares the code with something. Name what, and ask what mistake the
two could share.

| Judged against | Fits | Blind to |
| --- | --- | --- |
| Stated cases, as rows of data | a rule a person can read off and approve | the case nobody wrote |
| A second implementation (a differential) | twins on one contract, or a replaced library function against the original | a mistake both share, and any text both copy |
| A model in the tests | a decision small enough to state in a page | a mistake read from the same statement, so the stated cases stay |
| An outside witness held to the rule's statement | a kernel or a database that answers for itself | what the statement leaves out |
| Properties over a product of instances | bounds that must hold across many layouts | an instance the product lacks |

- **Before building an oracle between two copies of a rule, ask whether one
  copy can go.** fuz_app's cell rule ships as SQL alone, and its in-memory
  form is the tests' model. Two copies need a check between them for as long
  as both ship.
- **Match the method to what the code does.** Bytes that are read: enumerate
  short inputs. A decision over facts: a model, compared over every small
  case. State that changes: short walks of named steps, with the invariants
  checked after each.
- **Where two implementations read one input, enumerate the input**, the
  refused inputs included. gro's command-line walks found differences in
  lines one side refused, which no hand-written case had.
- **A model imports nothing from the code it checks**, and a test holds its
  imports to that (fuz_app's \`cell_model.imports.test.ts\`). It has one rule
  per row of the statement it models. Once it needs a condition no row has,
  or grows past a page or two, it is another implementation with the same
  blind spots: stop and rethink.
- **An oracle is never read against itself.** Compare an outcome with a
  control taken outside the thing under test (the same battery run outside
  every box), or a self-consistent mistake hides.
- **Hold an outside witness to the statement, not to a form made from the
  code.** gro writes what each subject may do at each path from the instance
  alone, and holds both its plan and the kernel's answers to that list, so a
  mistake the plan and its model share still fails.
- **A property counts the instances that meet its hypothesis**, and fails on
  none: a property over nothing passes. A property that only bounds what is
  granted passes a plan that grants nothing, so hold the granted half too.
  State what the model can't see.
- **Keep a found walk as its list of steps.** A seed picks steps by position,
  so a new kind of step reshuffles every committed seed off what it found. A
  census holds that the committed walks reach every kind of step and every
  outcome. Run the step, then judge: a skip keyed on the state before a step
  can hide the bug.
- **Name what is promised from intent**, not from the code or its docs: a
  list taken from either repeats its mistakes. The owner's yes on each line
  is the independent input, and a test that shows a line false is a bug or a
  ruling to revisit, never a line to reword.
- **Plant one before trusting a scan.** A check that has never found anything
  proves nothing about what it would find.

The stack uses no coverage tool and no property-testing dependency. A
generator is written in the test tree, seeded, with what it found kept as
data.

## Proving a test can fail

- **Probe the unchanged system first** (./testing-patterns.md §Tests that pin
  a change): a regression test is seen failing before the fix.
- **A mutation check breaks the behavior a test claims to pin and watches
  that test fail.** Name the test expected to fail and run it; a survivor is
  reported with the exact test to add. A reviewer runs mutants the writer
  did not: the writer's target what was built, a reviewer's what a careless
  edit would break.
- **Plant a mutant in a copy, never in the checkout**, where it can be
  committed or leave a stale build behind.
- **It verifies the mutation tried, not the guarantee the test advertises.**
  Probe the direction that passed before the change. Make fixture values
  differ from each other and from real defaults, or a default stands in for
  the value under test. A mutant that doesn't compile is no evidence.
- **A mutant that weakens a safety boundary runs where a breach is
  harmless**: a scratch home, a throwaway repository, an input that can't
  write anywhere real (./rust-patterns.md §Testing has the path-guard form).
- **A mutant no test can kill on this machine is held by review, and the
  code says so.** A contrived test is worse than the statement.

## Kept faults

A mutation check is thrown away after its round. A kept fault list stays in
the repo and runs again when the code it plants into changes. gro keeps one
for its box (\`crates/gro_cli/tests/escape/faults.json\`, \`cargo xtask faults\`),
fuz_app for its cell rules (\`src/test/auth/cell_faults.ts\`,
\`npm run test:faults\`), and fuz_schema for its library (\`src/test/mutants.ts\`,
\`npm run mutate\`).

What these three do:

- **A fault is an anchored text edit to the source**, never a switch in
  it. The text it replaces occurs exactly once, and a test in the default
  gate holds every fault to the tree, so an edit to faulted code fails the
  gate until the fault is updated. A fault whose text moved is redone or
  deleted, never skipped.
- **The clean tree goes first.** The tests must run and pass unplanted.
- **It plants in a copy** of the repo, synced from the working tree as a run
  starts, a Rust one with its own target directory. A killed run leaves
  nothing to recover, and the checkout stays free.
- **The run is a gate**: non-zero on an unexplained survivor or an error.

**A new list's faults name what must catch them**, and a catch for another
reason fails the run. gro names one test and what a line of its failure begins
with; fuz_app names the direction of the wrong answer (too much, too little)
and, for some faults, the test files; fuz_schema's name nothing yet, so any
failing test counts. A failure for another reason is no catch: another check
failing first, a statement the edit broke, a throw in the planted code, a
named test that was ignored or filtered out. So the line named is one only
that check prints: a bare \`left: None\` needs a message on its assertion first.

What some do, and the others could:

- **A fault no test can kill is marked with the reason** (fuz_app,
  fuz_schema), and one that a test kills after all fails the run: the
  reasoning was wrong.
- **The outcome is committed** (fuz_app): which tests kill each fault. A full
  run diffs against it, retiring a test reads it, and a replay runs each
  fault against its cheapest recorded killer alone, cheap enough for every push.
- **The checks are faulted too** (gro's \`suite_\` faults, fuz_schema's of its
  differential): a census, a floor, or a read-back that is dropped must fail
  something.
- **Each promise has a fault, or says why not** (gro), held by a census.

A fault is one mistake. Where a rule is stated in more than one text, one
fault plants it in all of them at once, which is what a comparison between the
texts can't see.

## Retiring a test

Rework is fine; lost coverage is not. A test goes only when all three hold:

1. **Each thing it asserts has a named holder at the same layer**: decision,
   SQL, HTTP, concurrency, or constraint. A model row never replaces an HTTP
   assertion.
2. **The checks that replace it kill every fault it killed**, where the code
   has a fault list, run against the old test first.
3. **If it was the only killer of a fault, the new holder lands first.**

The mapping from each retired assertion to its holder goes in the commit
that retires them.
`,"/skills/fuz-stack/references/testing-patterns.md":"---\ndescription: Vitest patterns — file layout, assertions, DB tests, fixtures, test doubles\n---\n\n# Testing Patterns\n\nTests run on vitest through `gro test`. They live in `src/test/`, mirroring\n`src/lib/`, never beside the source. What a test is judged against, and\nwhether it can fail, is ./test-strategy.md.\n\n## Files\n\n| Pattern                            | Example                                       |\n| ---------------------------------- | --------------------------------------------- |\n| `{module}.test.ts`                 | `mdz.test.ts`                                 |\n| `{module}.{aspect}.test.ts`        | `csp.base.test.ts`, `csp.security.test.ts`    |\n| `{module}.svelte.{aspect}.test.ts` | `contextmenu_state.svelte.activation.test.ts` |\n| `{module}.fixtures.test.ts`        | `svelte_preprocess_mdz.fixtures.test.ts`      |\n| `{module}.db.test.ts`              | `account_queries.db.test.ts`                  |\n| `{module}.integration.db.test.ts`  | `invite_signup.integration.db.test.ts`        |\n| `{module}.cross.test.ts`           | a test against a spawned backend              |\n\nThe module name matches the source file, `.svelte.` included. Two suffixes\nselect a vitest project, `.db` and `.cross`, so they go last. The others only\ndescribe the file.\n\nWhat isn't a test file:\n\n```\nsrc/test/\n├── test_helpers.ts              # shared helpers\n├── domain_test_helpers.ts       # helpers for one domain\n├── domain_test_aspect.ts        # a shared suite factory\n└── fixtures/\n    └── feature_name/\n        ├── case_name/\n        │   ├── input.{ext}\n        │   └── expected.json    # generated, never hand-edited\n        ├── feature_name_test_helpers.ts\n        └── update.task.ts       # regenerates this feature's expected files\n```\n\n## Structure\n\n- `describe` blocks and `test()`, not `it()`.\n- **A repo's test setup turns the logger off**, since an unconfigured one\n  prints at `'debug'` in a vitest run. A module in each project's\n  `setupFiles` (`src/test/log_off.ts` in fuz_app and the apps on it) calls\n  `configure_log_level('off')` from `@fuzdev/fuz_util/log.ts`, the\n  process-wide default for every `Logger` with no `level` of its own.\n- **A test that asserts on log output passes its own logger**:\n  `new RecordingLogger()` from `@fuzdev/fuz_util/recording_logger.ts`, which\n  writes nowhere and whose `texts('error')` lists what was logged. A test\n  whose code configures the default itself sets `'off'` back after.\n- **An app on fuz_app also installs its logged-error gate** in `setupFiles`\n  (`install_logged_error_gate` from `testing/logged_errors.ts`): an error\n  logged at any level, `'off'` included, fails its test unless the test\n  declared it with `expect_logged_error` or `allow_logged_error`.\n- **Table tests use labeled tuples**, with `null` for a missing input. A case\n  with its own extra assertions stays a standalone test.\n\n  ```typescript\n  const cases: Array<[label: string, initial: string | null, key: string, expected: string]> = [\n  	['updates existing', 'KEY=\"old\"', 'KEY', 'KEY=\"new\"'],\n  	['creates if missing', null, 'KEY', 'KEY=\"new\"']\n  ];\n  test.each(cases)('%s', async (_label, initial, key, expected) => { ... });\n  ```\n\n- **A behavior shared by several implementations is a suite factory**: a\n  module exporting `create_shared_*_tests(Component, name, options)` that\n  wraps `describe`, with each test file a thin call. fuz_ui's contextmenu\n  suite runs the same factories over two root components.\n- **An app on fuz_app mounts fuz_app's suites for the auth surface and\n  writes tests only for its own.** They are library exports in `testing/`.\n  Over a spawned backend, it is one `describe_spine_cross_suites` call\n  (§Cross-backend tests). In process, for a TS server, the main ones are\n  `describe_standard_attack_surface_tests`,\n  `describe_standard_integration_tests`, and\n  `describe_standard_admin_integration_tests`. Others beside them cover\n  middleware gates, audit completeness, rate limiting, round trips, data\n  exposure, adversarial headers, and SSE. All but the attack surface,\n  adversarial, and SSE ones take what `default_in_process_suite_options`\n  (`testing/cross_backend/in_process_setup.ts`) returns for the app's\n  `session_cookie_name`, `create_route_specs`, and `rpc_endpoints`. fuz_app's\n  `docs/testing.md` § Overview lists them all, and the rest of it has their\n  wiring and what to do when a check fires.\n- **A gated suite never passes by skipping**, as in Rust\n  (./rust-patterns.md §Testing). When a suite needs a host tool, skip its\n  cases where the tool is absent and add one sentinel test that fails naming\n  each missing tool unless an explicit `*_ALLOW_NO_<NAME>=1` accepts it. A\n  database server or a sibling binary is a host tool too: a leg that drops\n  out when its variable is unset has a test that runs under `CI` alone and\n  fails on the variable's absence (fuz_app's `ci_legs.test.ts`). A\n  capability-gated cross-backend skip is declared in\n  `expected_capability_skips`, and the suite fails on one nobody listed\n  (§Cross-backend tests).\n\n## Assertions\n\n- **`assert` from vitest, not `expect`, because it narrows.**\n  `assert(x instanceof Error)` narrows `x`; `expect(x).toBeInstanceOf(Error)`\n  doesn't. `assert.ok(value)` is the guard for `T | undefined`, and\n  `assert.ok(result.ok)` narrows a `Result`. Where the value is known, say\n  so: `assert.strictEqual`, `assert.deepEqual`, `assert.include`.\n- **A spy's calls are asserted on `spy.mock.calls`**, with `assert.deepEqual`\n  or `assert.strictEqual`. gro's `expect(…).toHaveBeenCalledWith` is its\n  local style, not the model.\n- **Custom helpers are `assert_*`.**\n- **`assert.throws` takes a constructor, a string, or a RegExp, never a\n  predicate.** An arrow function fails with \"errorLike is not a constructor\".\n  To inspect a thrown error, catch it and put `assert.fail` after the block,\n  not inside the `try` where the catch would swallow it:\n\n  ```typescript\n  try {\n  	fn();\n  } catch (e) {\n  	assert(e instanceof Error);\n  	assert.include(e.message, 'expected substring');\n  	return;\n  }\n  assert.fail('Expected error');\n  ```\n\n- **For a rejection, `assert_rejects`** from `@fuzdev/fuz_util/testing.ts`\n  does that for you and returns the `Error`:\n\n  ```typescript\n  const err = await assert_rejects(() => load_config(path), /not valid JSON/);\n  assert.include(err.message, path);\n  ```\n\n  The same module has `assert_property(obj, key, value)`, which narrows a\n  discriminated union by any discriminator.\n\n## Database tests\n\n**Any test that opens a `Db` is named `.db.test.ts`.** Vitest `projects`\nsplit the suite: unit tests run in parallel, and the `db` project runs every\nDB file in one worker so they share a database instance.\n\n```typescript\n// vite.config.ts, the db project (fuz_forge)\n{\n	extends: true,\n	test: {\n		name: 'db',\n		include: ['src/test/**/*.db.test.ts'],\n		isolate: false,\n		fileParallelism: false,\n		sequence: { groupOrder: 2 }\n	}\n},\n```\n\nThe unit project excludes `*.db.test.ts` and `*.cross.test.ts`.\n\n- **fuz_app owns the fixtures**: the factories in\n  `@fuzdev/fuz_app/testing/db.ts` and `create_describe_db` in\n  `testing/describe_db.ts`. A consumer writes `src/test/db_fixture.ts`,\n  which builds `describe_db` from one or more factories and the tables to\n  empty before each test (fuz_app's `docs/testing.md` § DB Fixture Setup has\n  more):\n\n  ```typescript\n  // src/test/db_fixture.ts\n  const init_schema = async (db: Db): Promise<void> => {\n  	// from `db/migrate.ts` and `auth/migrations.ts`, with the app's own namespace\n  	await run_migrations(db, [AUTH_MIGRATION_NS, MY_APP_MIGRATION_NS]);\n  };\n  export const describe_db = create_describe_db(\n  	[\n  		create_default_db_factory(init_schema),\n  		create_pg_factory(init_schema, process.env[FUZ_TEST_POSTGRES_URL_ENV], { suite: 'my_app' })\n  	],\n  	[...auth_integration_truncate_tables, ...MY_APP_TABLES]\n  );\n  ```\n\n  A suite then calls it:\n\n  ```typescript\n  describe_db('account queries', (get_db) => {\n  	test('create returns an account with generated uuid', async () => {\n  		const account = await query_create_account({ db: get_db() }, { username: 'alice', password_hash: 'hash123' });\n  		assert.ok(account.id);\n  	});\n  });\n  ```\n\n- **Which engines is the consumer's choice.** The default factory is an\n  in-memory Postgres (install `@fuzdev/pglet-wasm` as a devDependency);\n  `create_pg_factory` runs the same suites on a real server when\n  `FUZ_TEST_POSTGRES_URL` is set, the variable the Rust spine's `fuz_testing`\n  reads too. It names a server and a role with `CREATEDB`: each `create()`\n  gets a `fuz_testing_<suite>_…` database of its own, dropped on `close()`,\n  and a killed run's leftovers are dropped by that prefix. fuz_app and\n  fuz_forge run both, CI setting the variable, since PostgreSQL is the\n  engine their production backends use.\n- **Don't write drop or teardown logic.** A factory hands each `create()` an\n  empty schema, so `init_schema` only migrates.\n- **`isolate: false` shares module state between DB files.** Don't `vi.mock`\n  in a `.db.test.ts`.\n- **A DB test with the wrong name fails instead of passing slowly.** A\n  `setupFiles` entry of the unit project calls fuz_app's `install_unit_db_guard()`\n  (`testing/db.ts`), after which opening the default database rejects, naming\n  the fix.\n- **`.integration.db.test.ts`** drives a whole app in process: fuz_app's\n  `create_test_app` builds the server with middleware, routes, and a\n  database, and returns the app with helpers that mint session and bearer\n  headers.\n\n## Cross-backend tests\n\n**`.cross.test.ts` runs against a spawned backend**, in its own vitest\nprojects behind `FUZ_TEST_CROSS_BACKEND=1` so the default run doesn't need\nthe binaries. Keep the suffix for that. The suites and their harness are\nfuz_app's (its `docs/testing.md` § Cross-Backend Integration, with a whole\nwire-up); how TS and Rust twins are held together is in ./twin-impl.md. Wire\nthem one way:\n\n- `src/test/cross_backend/<repo>_backend_config.ts`, the backend configs,\n  each on a port no other repo binds, and `global_setup.ts`, a\n  `create_cross_backend_global_setup` call (`cargo_binaries` for a Rust\n  backend);\n- in `vite.config.ts`, `make_cross_backend_project` per backend, behind\n  `cross_backend_enabled()`;\n- test files reading the backend with `inject_backend_handle`, and one\n  `spine_suites.cross.test.ts` calling `describe_spine_cross_suites` with\n  its `expected_skips` and `expected_capability_skips`;\n- an `npm run test:cross` script.\n\n## Tests that pin a change\n\n- **Probe the unchanged system first.** A regression test is seen failing,\n  or the race seen losing, against the code before the fix. A test written\n  after the fix may pass for the wrong reason.\n- **A negative case proves its credential live before killing it**: log in\n  and make one authorized call, then change the password or delete the\n  account, then assert the refusal. Otherwise a broken fixture reads as a\n  refusal.\n- **A lock is pinned by playing the other transaction.** Hold one at a gate\n  (a latched hasher, a held commit), run the other to completion or into\n  the wait, release, and assert the final state (rows, status). The order\n  comes from the gate, never from a sleep.\n- **An absence is asserted after a signal, never after a sleep alone.** \"It\n  wasn't handled\" checked after a fixed wait passes when the event is merely\n  late. Follow the thing that must not happen with one that must (a later\n  message the server answers, a marker the code writes when it is done),\n  wait for that, then assert the first left no trace. Suites that settle on\n  a timer are not the model.\n- **What only real Postgres can show is said so in the test's doc**: lock\n  waits, deadlocks and row order need a second connection, which the\n  in-memory drivers don't have. Those cases run under `create_pg_factory`\n  or the Rust suites' `postgres-only` tests, both under\n  `FUZ_TEST_POSTGRES_URL`, and the module doc names which half is which.\n\n## Fixture tests\n\nParsers, analyzers, and transformers test against a directory per case: an\ninput file and a generated `expected.json`. mdz is the exemplar\n(svelte-docinfo's copy has its own camelCase and kebab-case names).\n\n**Never write or edit `expected.json` by hand.** Add the input and run the\nfeature's update task, which regenerates every expected file and writes only\nwhat changed:\n\n```typescript\n// mdz src/test/fixtures/mdz/update.task.ts, the task's `run`\nrun: async ({ log }) => {\n	await run_update_task(\n		{\n			fixtures_dir: await fs.open_dir(import.meta.dirname),\n			input_extension: '.mdz',\n			process: (input) => mdz_parse(input)\n		},\n		log\n	);\n}\n```\n\n- **Run it with a write on that one directory**:\n  `gro task --allow-write=src/test/fixtures/mdz src/test/fixtures/mdz/update.task.ts`.\n  The task is listed in `gro.policy.json`, so gro runs it itself, writing\n  through the handle the task opens on its own directory\n  (./task-patterns.md §The policy file and grants).\n- **Review the diff of the expected files as you would review code**: it is\n  the assertion.\n- **The test loads every fixture and asserts each in one loop**, with the\n  fixture's name in the failure message.\n- `run_update_task` and the loader are the repo's own, in its\n  `test_helpers.ts`, and take the directory as a handle; helpers for one\n  fixture category live inside that fixture's directory.\n\n## Test doubles\n\n**Inject, don't module-mock.** Code takes its side effects as a `deps`\nparameter and a test passes plain objects. The interfaces and the shapes of\nfakes are in ./dependency-injection.md §Testing.\n\n`vi.mock` is what remains where code has no seam, and a new use is a signal\nto add one:\n\n- **gro's task and plugin tests mock gro's own host modules**\n  (`#lib/spawn.ts`, `#lib/fs.ts`), which the builtins that declare no grants\n  import directly. A new root avoids this by keeping its body in an exported\n  function that takes deps (./dependency-injection.md §Roots), as gro's\n  `check` does.\n- **fuz_app's bearer-auth test helpers mock the auth query modules**, which\n  the middleware calls by name. The `vi.mock` calls sit in the shipped\n  `testing/middleware.ts` and are hoisted, so a test file that imports it,\n  directly or through `testing/adversarial_headers.ts`, gets those modules\n  mocked for the whole file: keep such a suite in a file of its own.\n- Some UI tests mock `svelte`, `$app/state`, or `$app/navigation`, and a\n  test of a `DEV`-only branch mocks `esm-env`: a framework module and a\n  build-time flag have no parameter to pass.\n\n**A module mock is the better pattern as a tripwire**, for a module the test\nmust never reach: mocked to throw on load, it fails the test instead of\nrunning the real thing when a setup silently fails. gro's closure\ndifferential, which runs its CLI over every enumerated command line, mocks\nthe bodies of `publish` and `deploy` this way.\n\nHelpers local to a repo go in `src/test/test_helpers.ts`; a library whose\nconsumers need its fakes exports them from `src/lib` (fuz_app's `testing/`,\n`runtime/mock.ts`). A frontend state class gets fuz_app's `create_stub_api`,\nwhich throws naming any method the test didn't stub, and a stubbed refusal\nrejects with `rpc_error(reason)`; a client that opens sockets runs for real\nover `install_mock_websocket`.\n\n## DOM tests\n\n`// @vitest-environment jsdom` above the imports. Mounting needs Svelte's client\nbuild, so the test config resolves the `browser` condition\n(`resolve: { conditions: ['browser'] }`, in test mode only). jsdom has no\n`ResizeObserver` or `IntersectionObserver`, so stub them before the component\nmounts:\n\n```typescript\nclass ResizeObserverMock { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn(); }\nvi.stubGlobal('ResizeObserver', ResizeObserverMock);\n```\n\njsdom also normalizes CSS values: `setProperty('top', '0')` reads back\n`'0px'`.\n\n## Placeholder values\n\nA stand-in domain is a `*.fuz.dev` subdomain: `a.fuz.dev` and `b.fuz.dev` for\nany two domains, `cdn.fuz.dev` and `untrusted-cdn.fuz.dev` for a scenario,\n`source${i}.fuz.dev` for a generated set. A real third-party domain is fine\nwhen the test documents an integration with that vendor. This is the form for\nnew tests; many older ones use `example.com`.\n","/skills/fuz-stack/references/tsdoc-comments.md":`---
description: TSDoc — what earns a line, what to cut, where other text goes, keeping comments true, tag forms, links, components
---

# TSDoc Comments

A doc comment is for the caller. It is read on the API docs (extracted by
\`svelte-docinfo\`, rendered through mdz), in an editor hover, and by everyone
who opens the file, agents included.

To revise or review comments that exist, read ./tsdoc-review.md too.

## What earns a line

**The test for a line: what would a caller get wrong without it?** If
nothing, cut it.

**Say what the signature can't.** The name and the types are already read.
What they leave out:

- **Units, ranges, and formats**: milliseconds, an absolute path, a path
  relative to what.
- **Every outcome, and what brings it**: what a \`null\`, \`false\`, or empty result means,
  what it throws on and when (at creation, or on each call), and what it only logs. A
  short list when there are several.
- **The edges**: empty input, a missing file, a duplicate, an input it accepts and then
  ignores.
- **Order**: sorted by what, stable or not.
- **What it assumes or costs**: inside a transaction, called once, a query
  per row.
- **A mutation or side effect the name doesn't announce.**
- **The algorithm, by name**, so a reader can look it up ("Kahn's algorithm,
  with alphabetical order within a tier for determinism").
- **The one reason behind a constant's value.**

**Say which, not "some".** "Some entries are skipped" tells a caller there is a trap and
not where it is. Name the cases, or the rule they share.

Then the why that changes how it is called or edited: an ordering that
closes a race, a check that fails closed.

**An unexported symbol, or a tuned constant, is read by whoever edits it**, so
the test there is what an editor would get wrong: what else has to change with
it, what breaks if the value moves, and why it holds. A value in data, such as a
theme's, gets a comment when the result rests on it in a way an edit could break.

\`/** */\` or \`//\`: a top-level declaration, a member, and a named inner function, one
held in a \`const\` included, take \`/** */\`, exported or not, so a hover shows it. A local
value, a row of a constant table, a value in a component's instance script (\`let\`,
\`$state\`, and \`$derived\` too), and a note about a line or a group take \`//\`.

\`\`\`typescript
// before
/**
 * Lists the packages whose installed version differs between two snapshots,
 * formatted as the name, the version before, an arrow, and the version after,
 * sorted by name.
 *
 * @param before - the snapshot from before the install
 * @param after - the snapshot from after the install
 * @returns one line per changed package, empty when nothing changed
 */

// after
/**
 * The packages whose installed version changed between two snapshots, sorted by
 * name, a line for each with both versions. A missing version reads \`none\`.
 */
\`\`\`

A function with several outcomes lists them, each with what brings it:

\`\`\`typescript
/**
 * The first \`service\` value of the query: \`undefined\` without the key, \`''\` for an
 * empty value, and an error when the query doesn't decode.
 */
\`\`\`

## What to cut

A true line still costs a read, and has to be kept true. Cut:

- **A comment that only expands the name**: "Request headers." on \`headers\`, "Options
  for" and the function's name on its options type, \`@param id - the id\`. Leave the
  symbol bare, unless a test in the repo requires a comment. A bare export among
  commented ones is fine, and so is a \`@param\` for one parameter and none for the rest,
  unless one before it is destructured (./tsdoc-review.md §Lost without a warning).
- **A fact said twice**, such as a second paragraph that retells the summary, or a \`//\`
  in the body that retells a doc comment, the function's own or that of a symbol the
  line uses. A short label on a branch stays, and so does a \`//\` that marks a race or an
  order at its line. Each kind has one place:
  - the result, and what \`null\` or empty means: the summary, or \`@returns\` when
    it doesn't fit there
  - an error: \`@throws\`
  - a field's default: \`@default\`
  - a surprising mutation: \`@mutates\`. One that the name or the summary tells ("Delete
    every expired session") takes no tag, and a cascade or side column that neither
    tells does
  - a constraint on one argument: \`@param\`
- **A contract away from its owner.** What a type means goes on the type, not on each
  function that takes it, and a phrase several symbols share is defined once.
  \`@throws Error if the INSERT returns no row\` belongs on \`assert_row\`, not on each
  query that calls it, and an error any call could raise (the driver's syntax errors)
  belongs nowhere. A module comment doesn't describe its exports one by one, nor a class
  comment its methods, though it holds a rule they share. When a module has one main
  export, the contract goes on the export. An interface's method holds the contract, and
  an implementation says only what is its own.
- **A catalog of edge cases, or of refusals.** A rule with many exceptions is stated by
  the symbol that implements it: elsewhere give the case a caller needs and name that
  symbol. When each bad input throws a message naming the problem, one sentence says
  what is refused, that it throws, and when, even on the symbol that does the refusing.
  Spell out a failure that is silent, or that a caller has to handle. A function's own
  outcomes are no catalog, even when a page of the docs lists them.
- **A protocol told by each function in it.** A lock order, a handshake, or a state
  machine is explained once, on the function that enforces it or in the module comment.
  Each other function says its own step, what breaks if it moves, and names the owner:
  "Locks the scope before any offer. The other order can deadlock with a scope teardown
  (\`query_scope_lock_shared\`)." Copies of the reasoning drift apart.
- **A bug in this code told as its behavior.** Fix it, or tell the user. Until it's
  fixed, mention it only where a caller would hit it with no error or warning, or a
  misleading one, on the function they call: what happens today, and the workaround if
  there is one. On an internal helper, or a row of a table, it is a \`// TODO\`: at the
  line, or below the doc comment when it is about the whole symbol. One that starts in a
  helper and reaches a caller silently gets both. A sentence that the bug makes false is
  narrowed to what holds. A security hole goes in no comment: tell the maintainer
  privately, and don't claim the safety it breaks. A misconfiguration that fails closed
  is an ordinary bug. When you can't tell a bug from a design, ask.
- **One of a schema and its type of the same name.** They take one comment, on
  either: when both have one, the API docs drop the schema's.
- **A pointer from a public comment to a private name**, an unexported symbol or a
  \`#member\`: a consumer and the docs can't follow it. State the fact there, or only the
  case a caller needs when the private symbol holds a long rule.

Three things look like repeats and stay:

- **A clause where a hover would mislead.** It shows one symbol, without its type's
  comment or its sibling's. Where a caller would misuse this one for not knowing a fact
  told there, give the fact a clause and name the owner: "Not clamped to sRGB
  (\`RgbUnit\`)." This is the test for a rule or a parameter that siblings share: it is
  told once, in the module or class comment, and gets a clause on each symbol only where
  breaking it fails silently. Misuse that throws or doesn't type check needs no clause.
  What each one returns, or throws for its caller to handle, is its own outcome and
  stays on each.
- **An option's contract goes on the field**, since a hover there doesn't show the
  comment of the field's type. An alias one field uses is left bare. When its contract
  is too long for the field, the alias holds it and the field gets one line. One that
  several share holds the common part, and each field says what it does there and names
  it.
- **Paired implementations name each other**, on both sides ("the numeric twin of
  \`render_contrast_css\`"), which is what stops an edit to one alone. That is for the
  editor, so it goes last. A twin in another public repo is named by its crate or
  package and file, as text (\`fuz_auth/src/migrations.rs\`), and a module whose content
  mostly has one says so once: after that, only a symbol whose twin has another name, or
  that has none, says so.

## How to write it

- **The first sentence says what the thing is**, and makes sense in a hover or
  an index with nothing beside it: "The cache directory, relative to the project
  root", not "Relative to the project root". That holds for an option's field
  too. Only a plain data field, a \`@param\`, and a list item can lean on their name.
- **A long comment goes in order of need**: what it does, what the caller must do, the
  edges, then why. An obligation starts its own paragraph or tag. Past about fifteen
  lines, ask what belongs elsewhere: a design, a catalog, another function's
  contract. Its own outcomes don't.
- **"Must" is for what breaks, "should" for advice**, and an obligation is stated once.
- **An option that replaces a default says what the default does.**
- **One claim to a sentence.** Four facts chained with "so", "and", and a dash
  read slower than four sentences. Short is not the goal: a sentence that needs a
  second read is rewritten, even if it gets longer.
- **A comment that fits on one line is written on one line**, except a module
  comment, whose \`@module\` needs its own.

## Where other text goes

| Text | Home |
| --- | --- |
| What a caller needs to call it right | the doc comment |
| Why this line is written this way | a \`//\` comment at the line |
| What a reader needs before the first symbol | the module comment |
| A design: alternatives, a threat model | a page in the repo's docs, linked from the module comment; the module comment itself in a repo whose \`CLAUDE.md\` keeps designs there |
| A grammar, protocol, or schema documented elsewhere | a link to it |
| The derivation behind a figure | the test or the docs, or a \`//\` comment at the value when neither has it; the doc comment keeps the conclusion |
| How to fix a failure | the error's message |
| A rule the type can state | the type, and then no comment |
| Help and reference text that ships: a flag, a field, an action | the \`description\` of the schema or the action spec, and a task's \`summary\`, not repeated in a doc comment. A spec whose \`description\` says it all is left bare. Otherwise its comment names the action, then gives only what the \`description\` leaves out |
| Who calls it, which tests hold it | nowhere: both go stale. "Call the intent, not this" is a rule for the caller, and stays |
| Status, plans, history | a \`// TODO\`, a changeset, the commit |

- **Non-obvious semantics go on the symbol, not in a \`CLAUDE.md\`.** Wire
  shapes, invariants, and failure modes are visible during the edit there. A
  \`CLAUDE.md\` entry is a one-line pointer.
- **A module comment says what the module is for, how its pieces fit, and
  the invariant across them**, in a screen at most unless the repo keeps
  designs there. Its first sentence lets a reader decide whether to open the
  file. A module with nothing to say first has none.

### Exported test suites

The comment on a suite an app mounts (\`describe_*\`) is for the author mounting it: what
to supply, what the app or backend must have, which cases are skipped or never
registered and when, and in a sentence what a pass shows. The cases are not listed,
since the test names do that. A precondition or a gate goes on the function or the
option it belongs to, where a hover shows it, not in the module comment.

## Keeping it true

**A wrong doc comment is worse than a missing one**: readers trust it.

- **Read the body first**, run what reading doesn't settle, and compute a figure or a
  range. An old comment is no
  evidence that it is true.
- **"Every", "any", "only", "never", "safe", and "once" as a count are checked at the
  extremes.** When one fails there, cut the claim, or qualify it if a reader needs it.
- **A sentence about several cases or members is checked on each**, and an exception stays
  its own sentence.
- **A list claims to be whole**: after "unless", "except", "until", or "only when", in a
  \`@throws … when\`, and standing alone ("Reports a, b, and c"). Look in the body for a
  case it misses. If there is one, state the rule the cases share, or mark them as
  examples ("such as"). The words before "such as" are then the claim, checked on every
  case.
- **A dropped qualifier is a new claim** ("usually", "when bundled", "on this path"), and so
  is an added cause or superlative.
- **Say what this code guarantees, not what a library gets wrong**, which changes with
  its version. Cut a claim about a browser or an outside program that you can't check by
  a run or in its spec.
- **An example is a claim too**, in a fence or in prose. Paste its output from a run.
- **When a signature changes, reread the comment of every symbol touched**, starting with
  \`@throws\`: callers branch on a tag that says it throws where the body returns \`null\`.
- **A \`description\` and a \`//\` are held to all of this.** A \`description\` is often the only
  text a field or an action has.

## Tags

| Tag | Form |
| --- | --- |
| \`@param\` | \`@param name - description\`, only for what the name and type don't say; \`@param options.field - …\` for a property |
| \`@returns\` | not \`@return\`; only for what the type doesn't say |
| \`@throws\` | \`@throws ErrorType description\`, the type first even when it is \`Error\`, bare or backticked, in braces when it isn't one word: \`@throws {Failure<Reason>} when …\`. One tag for each type, its causes together. Prose instead when the type can be anything, such as what a callback threw |
| \`@mutates\` | \`@mutates target - description\`, for a mutation a reader wouldn't guess, naming the columns, the cascade, or the side channel (stack-specific) |
| \`@example\` | a fenced code block, the common case first, with \`// =>\` comments for results |
| \`@default\` | on an interface field or component prop, as a bare expression without backticks: \`@default 'repos'\`. A short phrase when no expression says it, naming the other field when the default depends on one |
| \`@see\` | the reference first, then prose (§Links) |
| \`@cssprop\` | \`@cssprop --name - description\`, in a component's doc comment |
| \`@internal\` | not stable API; stays documented. On a module comment it covers every export: don't repeat it on each |
| \`@nodocs\` | removed from docs and from the flat-namespace check (stack-specific) |
| \`@module\` | on its own line, required: a file header without it isn't a module comment. A module comment keeps prose, \`@example\`, \`@see\`, \`@deprecated\`, \`@since\`, and \`@internal\`, and no other tag |

- **\`@nodocs\` is for exports the docs shouldn't list**: plumbing exported only
  because modules import by path, and the \`task\`, \`Args\`, and \`gen\` exports. Never
  put it on a symbol consumers import (the skill's \`SKILL.md\` §Flat namespace). To
  leave a module out, use the analyzer's \`exclude\` patterns.
- **No \`@typeParam\`**, which is dropped, as is any unknown tag: describe a type
  parameter in the prose.
- **An \`@\` after a space starts a tag, even mid-sentence, in a code span, or in an
  \`@example\` fence**, and the text after it is lost. One right after a backtick,
  quote, or paren is safe. In a module or \`@component\` comment only a line-leading \`@\` does.
- **On an overloaded \`function\`, symbol-level tags go on the first overload signature**, and
  \`@param\` and \`@returns\` on each.
- **A \`const\` typed with call signatures, accessors, destructured parameters, and prop
  unions** each lose a
  comment in the wrong place without a warning: ./tsdoc-review.md §Lost without a
  warning.

After editing comments, run \`node_modules/.bin/svelte-docinfo -o /dev/null\` where
the repo installs it, and read the output, since it exits 0 with warnings.

## Links

**Backtick every identifier, module path, and type name.** On an API docs
page a backticked name that matches a declaration, a module, or a
declaration's field (\`Name.field\`, \`Name.method()\`) becomes a link, and
anything else stays code (see ./mdz.md). A miss is silent. A function is its bare
name: \`foo\`, not \`foo()\`.

- **A code span stays on one line.** One that runs onto the next shows as plain text
  on the docs, and so does one in double backticks. Name a backtick in words.
- **A module is its \`src/lib\`-relative path with the source extension**:
  \`actions/action_rpc.ts\`. A \`./\` prefix, a \`.js\` extension, a \`src/lib/\`
  prefix, or the bare filename of a nested module all miss.
- **No \`{@link}\`**: in prose its braces show as text. A URL is written bare, or as a
  markdown link when it needs text.
- **A \`@see\` opens with its reference**: a backticked name, a URL, or a
  markdown link, then prose.

  \`\`\`typescript
  /** @see \`actions/action_rpc.ts\` for the JSON-RPC dispatcher */
  \`\`\`
- **A page in the repo's docs is its backticked path from the repo root**,
  with the section outside the backticks: \`docs/security.md\` §Body size
  limiting.
- **Never point outside the repo**: credit outside work in prose or with a URL
  (see ./path-references.md §Other repos).

## Components

A component documents itself in an HTML comment that starts with
\`@component\`, with its \`@cssprop\` lines, and documents a prop inline in the
\`$props()\` type.

\`\`\`svelte
<!--
@component

A native \`<dialog>\` opened with \`showModal()\`.

@cssprop --backdrop_color - color of the overlay behind the content
-->
<script lang="ts">
	const {
		dismissable = true
	}: {
		/** Whether a press outside the content closes the dialog. Escape closes it regardless. */
		dismissable?: boolean;
	} = $props();
<\/script>
\`\`\`

Don't put a component's doc in the script: with \`@module\` it documents the module and
the component has none, and above the imports it is dropped. A \`/** */\` on a \`const\` or
\`let\` above \`$props()\` is read as the component's, one that holds a function included:
comment it with \`//\`, or move it below. In a repo whose components all use the script
form, a comment pass keeps it: converting them is a change of its own.

What a snippet has to provide, or a callback has to do, goes on its prop. The
component's comment says what the component is, and what it needs around it, such as a
context. It doesn't walk through the markup.
`,"/skills/fuz-stack/references/tsdoc-review.md":`---
description: Revising and reviewing doc comments — cutting before checking, how a rewrite adds a false claim, what a reviewer looks for, and comments the API docs lose without a warning
---

# Revising and Reviewing Doc Comments

What a comment should say is in ./tsdoc-comments.md. This page is for changing
comments that exist, and for checking a change to them.

## Revising

- **Cut first.** A line that fails the test (./tsdoc-comments.md §What earns a line) goes without
  being verified. Most of what can go is a fact told again. What a function returns, throws,
  and logs, and when, is usually told once and stays.
- **Then check every claim that is left, in the comments you won't touch too.** A pass
  leaves false claims by keeping them unchecked as well as by adding them.
- **Then look for what is missing**: an outcome no line explains, a step the caller must
  take. It is usually one clause, and it is a new claim.
- **What passed stays as it is.** No rewording for taste or for verb form: a reworded
  claim is a new claim. Edit the sentence, not the comment around it, and split one only
  when it needs a second read. A short true line that could go either way stays. Form
  alone is fixed where the words don't change: three lines to one, \`//\` to \`/** */\`,
  "Default \`x\`" to \`@default\` in a repo that uses the tag.
- **A sure bug is fixed before its comment is written**, where the fix is yours to make.
  Text that describes a bug has to be checked now and removed later.
- **Move before deleting.** A reason with no other copy goes to its home
  (./tsdoc-comments.md §Where other text goes), or stays. An edge case with no other
  copy stays only if it passes the test.
- **Before cutting an exception as a repeat, read what it leaves.** The general sentence
  can become false when read alone, and a list near it, or on another symbol, can start
  to read as whole.
- **Search for what points at the text you cut**, a rule others cite by number included,
  and for other copies of a claim that turned out false. Fix those pointers and copies, or
  report the ones that aren't yours to edit.
- **A comment found wrong twice is cut**, not reworded again: to the case a caller needs,
  and the name of the symbol that implements the rest.

The common way to add a false claim is to shorten a true one (./tsdoc-comments.md §Keeping
it true). "The same as the twin" is a claim about two bodies: read the other
one too, at the edges, and state a difference only if a reader needs it.

## Reviewing

The reviewer didn't write the text, and looks for four things. Without the second, a
review only ever makes comments longer or leaves them as they are.

1. **False**: a claim the code contradicts. Take each condition, "every", "only", "so",
   default, empty result, order, figure, and named symbol to the code that decides it,
   and run what reading doesn't settle.
2. **Excess**: a second telling of a fact, or a true line that fails the test. Cutting it
   is the default, and keeping it needs a reason: what the caller would get wrong. A short
   line that could go either way is no finding.
3. **Lost**: a fact in the old text that passes the test, with no other home in the
   caller's reach. Look first at outcomes: for each result the body can return in ordinary
   use, does the comment say what brings it?
4. **Unclear**: read the signature and the comment with the body hidden, and say how you
   would call it and what comes back. What you get wrong is a finding.

The fix for a false claim is often a cut. Before writing a longer true sentence, ask
whether the claim passes the test at all.

## Lost without a warning

\`svelte-docinfo\` reports a misplaced tag, an unknown \`@param\`, and a hidden
implementation comment. It says nothing about these:

- **\`@throws\` takes its first word as the type when it is capitalized or backticked and
  a space follows.** \`@throws When the file is missing\` records \`When\`, and
  \`@throws A or B when …\` only \`A\`. \`@throws TypeError: when …\` and a lone
  \`@throws Error\` record no type.
- **On a \`const\` typed with call signatures and set to a function literal, symbol-level tags
  go on the const's own comment** (\`@example\`, \`@throws\`, \`@see\`, and the rest), and \`@param\`
  and \`@returns\` on each signature. With a single signature everything goes on the const's
  own.
- **A setter's comment is dropped when its getter has one**, tags included. Say what
  setting does on the getter.
- **A destructured parameter takes the \`@param\` at its position**, whatever the tag's name,
  and a dotted tag counts as a position too unless its parent is typed \`{object}\`. So
  \`(a, {x}, c)\` tagged for \`a\` and \`c\` alone puts \`c\`'s text on both. Tag a later
  parameter only when every one before it is tagged, in order, with the dotted tags last.
- **A prop of a union takes its comment from the first branch that declares it**,
  \`button?: never\` included: put the comment there too.
- **A prop's destructuring default wins over \`@default\`** in the docs. The tag is then for
  readers of the source, and has to be kept matching.
- **\`@default\` is dropped on every top-level declaration but a variable**, and \`@nodocs\` on
  a member or a prop.
- **An \`@example\` in an HTML comment can't hold an HTML comment**, whose end would end both.
`,"/skills/fuz-stack/references/twin-impl.md":"---\ndescription: TS ↔ Rust twin implementations — naming parity, enforcement, wire shapes, digests\n---\n\n# Twin Implementations (TS ↔ Rust)\n\nThe same backend spine (auth, db, http, realtime, actions) ships as two\nimplementations, TypeScript in `fuz_app` and Rust in the spine crates\n(see ./rust-spine.md), held observably equivalent on the wire. Each is a\n_spine_: \"both spines\" means both implementations. A consumer picks either, and\none database serves either. Run one at a time in production: live-connection\ncloses, rate limiters, and the daemon token's keeper are per process.\n\n**Convergence is bidirectional.** Whichever implementation lands the better\nshape (security, correctness, abstraction, forensic detail) becomes canonical\nand the other ports to it. Before settling a Rust shape for a subsystem TS\nalready has, read the TS implementation: it often encodes a deliberate choice\nthe nearest Rust precedent doesn't.\n\nfuz_forge is the canonical twin consumer: its TS server and its Rust server\n(`fuzfd`) are co-maintained at wire parity.\n\n## Roles\n\n- **Where a consumer co-maintains both, the reference server is run, not\n  compiled.** fuz_forge's TS server never ships; it runs directly on Node as\n  the parity twin for tests, benches, and local dev, and the Rust binary is\n  the production deploy.\n- **A CLI is not a twin.** It's a client of the server, and two CLIs prove\n  nothing about the wire. A CLI is either shipping or deleted, with no\n  run-directly reference kept in between.\n- **A tool can ship as symmetric twins** when each serves a different\n  toolchain. fuz_template's ejector is `molt.ts` and the `molt` crate at\n  full behavior parity, so ejecting never requires the other toolchain.\n  Templates are single-sourced, each side embeds exact-content anchors and\n  verifies itself against the working tree, and each side's plan deletes\n  both implementations, so no parity surface survives the eject.\n\n## Naming parity\n\nShared spine concepts (types, fields, error-reason literals, the named steps\nof a shared algorithm) carry **parallel identifiers** modulo case\n(`post_commit_effects` ↔ `PostCommitEffects`). A mismatch for the same\nconcept is a convergence defect, closed like a bug; when one side renames,\nthe other follows. An agent learns a concept once and finds it in either\nspine.\n\n- **Distinct concepts keep distinct names on both sides.** If TS has an eager\n  `pending_effects` and a deferred `post_commit_effects`, a Rust side with\n  only the deferred one doesn't call it `PendingEffects`.\n- **Parity is per identifier, not per file.** Module names may differ where\n  scope differs, but module seams mirror where a byte-format contract lives\n  (fuz_forge's `git/read.ts` + `git/parse.ts` split is its Rust server's\n  split too), so format strings and framing are diffable module to module.\n- **Wire- and schema-visible names must match; internal names converge on\n  the cleaner idiom.**\n- **Utilities are twins too**, sometimes under names each language's idiom\n  picks: the `EnvStringbool` schema ↔ `parse_stringbool`, `start_periodic` ↔\n  `spawn_periodic`. When porting one, find its twin first. Diverging\n  semantics between twins is the same defect as a name mismatch; a\n  difference the platform forces is documented (a dropped Rust task abandons\n  its pass, where a promise can't be dropped and the TS `stop()` waits it\n  out).\n- **Migration identity is part of parity**: the same namespaces, migration\n  names, and per-namespace partitioning, so the `schema_version` trackers\n  match and one database serves either backend. Each entry's SQL is one text\n  on both sides, byte for byte, since its checksum is compared. The spine's\n  are `.sql` files in fuz_app, copied into fuz.\n\n## Enforcement\n\nThe harness is `fuz_app`'s testing library (`testing/cross_backend/`). A\nconsumer reuses it and adds its own fixtures and cross tests; the wiring is\nin ./testing-patterns.md.\n\n- **The same suite bodies run against each backend** over real HTTP,\n  WebSocket, and SSE: the TS spine on Node and on Bun, the Rust spine as\n  `testing_spine_stub` (a domain-free server, so spine parity is tested\n  without a consumer's business logic), and a consumer's own `testing_*`\n  binary. In-process is the fast path; cross-process is the source of truth\n  for the wire.\n- **Know which legs a green run ran.** `gro test` runs the in-process legs\n  only. `npm run test:cross` (the projects behind `FUZ_TEST_CROSS_BACKEND=1`)\n  spawns the backends, each Rust one on a `pglet_server` database unless\n  `FUZ_TEST_POSTGRES_URL` names a PostgreSQL server. fuz_app's parity\n  project (declaration parity, the TS-against-Rust differential, the lock\n  pins) runs on PostgreSQL only: with the variable unset the runner reports\n  it not run, and run by itself it fails naming the variable.\n- **Conformance cases are data**: a table pinning status, error reason, and\n  fields per request, with shared _conformance principals_ (credential type ×\n  context combinations) so a new upstream auth edge case tests every\n  consumer.\n- **The differential makes each implementation the other's oracle.** Both\n  answer the same case, the responses are normalized (volatile values become\n  positional placeholders, keys are sorted, header names are compared but\n  not their values) and diffed leaf by leaf, and on PostgreSQL so is the\n  database each case leaves. It catches what a status-only case and a loose\n  output schema both pass. The transcript differential does the same for the\n  imperative suites: every request a suite sends and every answer it reads,\n  asserted or not.\n- **A declared difference is recorded, never hand-skipped**, as one of:\n  - **A capability flag.** Each backend config carries a\n    `BackendCapabilities`, and a suite gates a case on it\n    (`test_if(requires(capabilities, ['X']), …)`) or picks how the case\n    reads its result. Flags for what a server mounts have no default, so\n    adding one fails compilation until every config states it; the rest are\n    required on the family defaults and inherited by a config that spreads\n    one. A mount flag a request can observe is probed, so a wrong `true`\n    fails and so does a wrong `false`. Every gated skip is held to a\n    declaration (`check_declared_skips`): an undeclared skip fails, and so\n    does a declared one whose test runs.\n  - **A known-divergence ledger row or an `xfail_until`**, each with a\n    tracking id. Both fail once the difference stops showing.\n  - **A suite `exclude`**, with a required reason.\n- **A difference the runtime forces is a capability flag that picks which\n  answer a row expects**, not a skip (Node and Bun resolve dot segments\n  before the app sees the request), so the declaration fails the day the\n  runtime changes. A backend that answers part of the surface its own way (a\n  static fallback) declares that and keeps the rest of the suite.\n- **Declaration parity**: the schema snapshot from DB introspection, the RPC\n  method manifest, and the migration tracker are compared across backends,\n  the manifest with no allowlisted difference.\n- **A read's success body is checked on each backend.** A round trip with\n  generated ids only ever reaches a referential read's error envelope, so a\n  fixture seeds the row (`rpc_success_fixtures`) and the result is parsed\n  with the method's output schema, which catches a missing or renamed field.\n  An extra field under a loose output schema is the differential's to catch.\n- **A table or SQL text both spines read is one file with a byte-identical\n  copy**: the conformance tables for a grammar (credential headers, request\n  headers, the request target) as JSON in fuz_app's `testing/cross_backend/`,\n  and SQL both spines run or render (the database invariants, the cell\n  access fragments). The copy sits in the Rust crate that reads it, fuz_app's\n  stub project compares the two byte for byte, and a census fails a table\n  with neither a twin nor a named exemption, so a row is edited in both.\n  The compare needs both checkouts, so it runs with the Rust-backed cross\n  projects and in neither repo's push CI: a copy edited on one side alone\n  passes that repo's push and fails the next run that has both.\n  Each spine runs a table as a unit leg over its own reader, and a\n  raw-socket wire leg sends the rows a client library would rewrite. A read\n  the unit legs already cover gets no `_testing_*` backdoor.\n- **Shared fixtures for hand-written logic**: a JSON case table in the\n  consumer's repo, read by its TS tests and by its Rust tests through\n  `include_str!` (grammars, validators, env handling, retired env names). A\n  census test fails on a fixture no Rust test reads.\n- **Where the harness can't reach**, a Rust unit test pins serialization\n  (`serde_json::to_value(dto) == json!(…)`).\n\n**Twins diverge on paths tested on one backend only**, especially auth and\nerror negatives (anti-enumeration 401s, malformed input, browser-context\nguards). Two hand-written stacks agree on the happy path and drift at the\nedges, so a single-backend test of an edge is ported to a cross test. A live\ndifference is either converged or recorded.\n\n**Keep the hand-written surface small.** Parity is self-policing where a\nconsumer bottoms out in shared upstream code. Its real parity surface is\nwhat it writes twice: handlers, domain parsing, auth glue, env loading,\nsubprocess use.\n\n## Request input\n\n- **The spine reads its own input, over the raw lines and the raw target.**\n  The headers the origin check, the host gate, the simple-request refusal\n  and the credential walk decide on (`Origin`, `Referer`, `Host`,\n  `Content-Type`, `Cookie`, `Authorization`, `X-Daemon-Token`) each have one\n  strict reader per spine (`http/request_headers.ts`,\n  `auth/credential_headers.ts` ↔ `fuz_http::request_headers`,\n  `fuz_auth::credential_headers`), and the query and path params have one\n  decoder (`http/request_target.ts` ↔ `fuz_http::request_target`). A\n  framework helper (`c.req.header`, `c.req.query`, axum's `Query` / `Path`,\n  `HeaderMap::get`) reads the first line or decodes leniently, and each\n  runtime does it differently.\n- **Refuse, don't repair.** A repeated gate header, an empty line, a value\n  off its grammar, or a comma is refused, never read as absent: a malformed\n  browser signal read as no signal fails open past the gate it feeds. A\n  percent escape that doesn't decode is refused, never kept as text and\n  never replaced with U+FFFD: either way a handler reads a value the client\n  never sent, and two inputs collapse into one.\n- **A TS route handler takes the route context alone** (`(route)`, reading\n  `route.input`, `route.params`, `route.query_pairs`) and returns a result\n  as data (`route_ok`, `route_fail`, `route_raw`, `route_sse`). It never\n  sees the Hono context or builds a `Response`; the spine answers after the\n  commit.\n- **An unmatched request has one answer on both spines**: a method a path\n  doesn't serve is `405 {\"error\":\"method_not_allowed\"}` with `Allow`, ahead\n  of authentication; an unmatched path is `404 {\"error\":\"route_not_found\"}`\n  under `/api/` and the plain-text `404 Not Found` elsewhere, decided on the\n  raw path. A server with its own fallback hands its `/api/` misses to the\n  spine's answer.\n\n## Wire shapes\n\nHand-written wire shapes that a Rust client and server both need (input\nvalidators, typed output DTOs) live in a dedicated `*_wire` crate\n(`fuz_forge_wire`): pure logic, no spine dependency.\n\n- **Nullable emits `null`; optional is omitted.** A field TS declares\n  `nullable` is an `Option` with no `skip_serializing_if`. Only a field TS\n  declares `optional` skips. A type that also crosses a postcard wire never\n  skips, since postcard can't carry an absent field.\n- **A timestamp is second-precision UTC, 20 characters**\n  (`2026-05-17T12:34:56Z`), projected in SQL by `iso8601_timestamp_column`\n  on both spines (./db-patterns.md). A millisecond spelling parses as the\n  same instant and is still a parity defect.\n- **Key order is not a contract.** JSON-RPC output passes through\n  `serde_json::Value`, whose map sorts keys. No consumer may depend on order.\n- **DTOs carry the full field set**, never a client's duck-typed subset.\n  Keyword fields rename (`#[serde(rename = \"type\")]`), unions are tagged\n  enums (see ./rust-patterns.md §Type modeling), booleans are `bool`.\n- **A client's reader tolerates unknown fields and keeps variant sets\n  closed**: no `deny_unknown_fields`, no `#[serde(other)]`.\n- **Numeric width follows the side that emits.** A `u64` or `i64` the server\n  holds serializes as is; any narrowing belongs to the reader.\n- **Stack-wide constants stay spine-canonical**: JSON-RPC error codes are\n  `fuz_http::JsonrpcErrorCode` variants (TS: `fuz_app`'s\n  `JSONRPC_ERROR_CODES`), never copied numbers.\n\n## Serde boundary conformance\n\nWhen a Rust crate owns a serde boundary (`#[serde(deny_unknown_fields)]`)\nthat hand-written TypeScript authors against (a typed config builder whose\noutput the Rust engine parses), keep the TS types **hand-written** and guard\nthem with a round trip, not `schemars` or `ts-rs`. Codegen is a second\nencoding of the boundary that can itself drift from serde's tagging and\nrenames; a round trip validates against the real parser.\n\nTwo layers (zap's config library):\n\n1. **Round trip.** One typed kitchen-sink fixture exercising every type,\n   field, and variant, written as pure literals since the evaluator refuses\n   the clock and randomness. `gro typecheck` catches types that are too\n   strict (a valid shape TS rejects); a Rust integration test evaluates the\n   fixture and parses the emitted JSON with the real config type, catching\n   types that are too loose.\n2. **Coverage.** Iterate the Rust variant list (`ResourceType::ALL`) and\n   assert the fixture exercises every variant, which catches a variant added\n   in Rust and absent from TS. Pair it with a loud floor\n   (`assert!(items.len() >= N)`) so a vanished fixture fails.\n\nA test that needs the evaluator follows the gated-suite rule\n(see ./rust-patterns.md §Testing): it never passes by skipping.\n\n## Digests\n\nHashes and secrets are the twin surface where a lenient side drifts\nsilently: both spines must refuse the same strings, not only accept the same\nones. Rust names are crates in the fuz repo.\n\n| Concept | Algorithm | Encoding | TS home | Rust home | Compare rule |\n| --- | --- | --- | --- | --- | --- |\n| Fact address | BLAKE3 | `blake3:` + 64 lowercase hex | fuz_util `hash_schemas.ts` (`FACT_HASH_EXACT`, `is_fact_hash`); fuz_app `FactHashSchema` | `ContentHash::parse_fact_hash`, the `fuz_crypto::fact_hash` serde adapter, `fuz_auth::is_valid_fact_hash` | exact grammar at every ingress; an off-form string is refused, or is not a fact reference where facts are found by scanning data; never normalized |\n| Fact disk location | BLAKE3 | `file:<2 hex>/<62 hex>`, lowercase | fuz_app `db/file_fact_url.ts` (`parse_file_fact_url`, `file_fact_url_addresses`) | `fuz_fact::parse_file_fact_url`, `ParsedFileFactUrl::addresses` | the URL must address the row's own hash before any read; a mismatch is refused as not found |\n| Other content digests | BLAKE3 | bare 64 lowercase hex | fuz_util `hash_blake3`; fuz_app `Blake3Hash` | the `fuz_crypto` `blake3_hex` adapters | the adapters read only 64 lowercase hex and refuse to write a non-BLAKE3 hash |\n| Session token at rest | BLAKE3, unkeyed, of 32 random bytes as base64url | 64 lowercase hex | fuz_app `auth/session_queries.ts` `hash_session_token` | `fuz_auth::hash_session_token` | hash, then look up |\n| API token at rest | BLAKE3 of the whole `secret_fuz_token_…` (the prefix, then 32 random bytes as 43 base64url characters) | 64 lowercase hex | fuz_app `auth/api_token.ts` `hash_api_token` | `fuz_auth::hash_api_token` | the shape check (`is_api_token_shaped` on both spines), then hash, then look up |\n| Password | Argon2id, m=19456 t=2 p=1 | PHC string | fuz_app `auth/password_argon2.ts` | `fuz_auth` `password_argon2.rs` | a stored hash off those parameters is refused before any Argon2 work; then the library verify; an unknown account verifies against the same precomputed dummy hash |\n| Session cookie | HMAC-SHA256; the first key signs, every key verifies | `<token>:<expires_at>.<sig>`; `expires_at` ASCII digits within `u64`; `sig` standard padded base64 of the 32-byte MAC; keys of 32+ characters | fuz_app `auth/keyring.ts`, `auth/session_cookie.ts` | `fuz_auth` `keyring.rs`, `session_cookie.rs` | strict decode (one spelling per MAC), then the library's MAC verify (`subtle.verify` ↔ `verify_slice`); written and read raw, never percent-encoded: the first `<name>=` pair of the `Cookie` lines, verbatim, nothing decoded or unquoted |\n| Daemon token | none (raw secret) | 43 base64url characters | fuz_app `auth/daemon_token.ts` | `fuz_auth` `daemon_token.rs` | the header's one line must be 43 base64url characters (`is_daemon_token_shaped` on both spines), or it is not a daemon token and the walk goes on; then constant time |\n| Bootstrap token | none (raw secret) | the file's bytes minus one optional trailing LF, 32 bytes or more | fuz_app `auth/bootstrap_account.ts` | `fuz_auth` `bootstrap.rs` | raw bytes in constant time; no other trimming |\n| Shell-checked download | SHA-512 | sidecar line `<128 lowercase hex>  <name>\\n` | build scripts (`gro.config.ts`) | `fuz_release` `parse_sidecar` | `sha512sum -c`; the Rust reader is strict on case, separator, and newline where the shell tool is lenient |\n\nRules:\n\n- **Wire hex is lowercase.** Check length and charset before any compare, and\n  refuse rather than fold case. Third-party input whose format allows either\n  case (a git `HEAD` file) is lowercased at that edge, once.\n- **BLAKE3 is the native content hash.** Facts spell it `blake3:<hex>`;\n  every other field is bare hex. A parser for an algorithm-tagged form\n  refuses every other algorithm and spelling (uppercase, `sha256:`, SRI).\n  `ContentHash`'s default `Deserialize` and `parse_prefixed` admit the other\n  algorithms it knows, so a Rust field that names a fact takes the\n  `fact_hash` adapter or `parse_fact_hash`.\n- **SHA-512 is the digest a person checks in a shell**, and the one an npm\n  integrity field must carry. Nothing carries a second digest beside BLAKE3\n  for convenience. SHA-256 appears where an external convention names it —\n  CSP hashes, git object ids in a SHA-256 repository, LFS oids, upstream\n  pins — and in local cache or staleness keys that nothing outside the\n  package reads, mostly where the BLAKE3 WASM isn't a guaranteed dependency\n  (fuz_css's extraction cache).\n- **Unkeyed BLAKE3 hash-then-lookup is for random tokens of 256 bits or\n  more.** Argon2id is for passwords only. Raw secrets compare in constant\n  time (`timingSafeEqual` over equal-length buffers ↔ `subtle`'s `ct_eq`),\n  never `===` or `==`, and nothing is trimmed beyond what its row states,\n  since a trim widens the set of accepted secrets. A stored verifier for a secret\n  (fuz_forge's hook secret) is its BLAKE3, compared in constant time with\n  the digest of what is presented; the plaintext lives only where it is\n  presented.\n- **Non-security hashes say so and state their width** — fuz_util's\n  `hash_insecure` is a 32-bit DJB2 for cache keys and change detection, never\n  a persisted id.\n- **Test the refusals across backends.** Each strict parse gets\n  cross-backend rows for its off-form inputs — uppercase, another\n  algorithm, SRI, non-canonical padding, CRLF — so both sides answer the same\n  status for the same string.\n","/skills/fuz-stack/references/wasm-patterns.md":"---\ndescription: Rust binding crates — WASM (wasm-bindgen, component model), N-API, C FFI, npm packaging\n---\n\n# WASM and Native Bindings\n\n**Applies to**: the Rust crates that deliver a library to another runtime:\n`blake3` (hashing), `tsv` (parser and formatter: WASM, N-API, C FFI),\n`pglet` (the embedded database), `fuz_schema` (JSON validation).\n**Publishing stance**: a tool with both a native and a WASM build ships both\nto npm and consumers choose by runtime (tsv); a library whose native side\nisn't an npm addon ships WASM alone (blake3).\n\nEach repo's `CLAUDE.md` owns its package list, build commands, and bench\nnumbers. This reference owns what the binding crates have in common.\n\n## Targets\n\n| Target | Tool | Reaches | Use for |\n| --- | --- | --- | --- |\n| WASM for JS | `wasm-pack` (wasm-bindgen) | browsers, Node, Deno, Bun | the portable npm package |\n| N-API addon | the napi-rs crates, built with cargo | Node, Bun | the fast native npm package |\n| C ABI `cdylib` | hand-written `extern \"C\"` | Deno FFI, Python | runtimes with a C FFI |\n| WASM component | `cargo-component` (wit-bindgen) | Wasmtime and other hosts | sandboxed embedding, cross-host benches |\n\n## Rules for any binding crate\n\n- **A binding crate is a thin wrapper over a core crate**, one crate per\n  technology. Where several bindings export the same operations, the export\n  bodies are defined once in a shared crate and each binding only adapts\n  types (tsv's `tsv_binding` macros behind `tsv_wasm`, `tsv_napi`, and\n  `tsv_ffi`), so the bindings can't disagree about what an export does.\n- **A failure the input causes is returned as a value; only misuse throws.**\n  tsv's exports return `{ok: false, error}` for a parse failure or refusal\n  and throw only for a bad argument, the size cap, or an internal failure.\n  A component export returns `result<T, E>` with a small typed error enum. A\n  bare wasm-bindgen `Result<T, JsError>` is fine for a library whose only\n  failure is misuse (blake3's wrong key length).\n- **Cross the boundary few times, with flat data.** An AST crosses as one\n  binary buffer (tsv's tape, written in the same walk as its JSON wire) that\n  a generated JS decoder turns into the tree; a JSON string through the\n  engine's `JSON.parse` measured slower, and building the object graph node\n  by node through `serde-wasm-bindgen` slower still. Bytes cross as views. A\n  hot validator lends a buffer in module memory that the caller writes into\n  (`fuz_schema_wasm`'s `input_ptr`), so nothing is copied. A stream helper\n  batches small chunks before each crossing (blake3's `hash_stream`).\n- **Reuse allocations across calls** with per-thread parked stores and\n  arenas (see ./rust-perf.md §Stores and arenas). Under WASM the\n  thread-local is a module static.\n- **An instance must stay callable after a failed call.** Take-and-park\n  state instead of holding a guard, so a trap or a caught panic leaves no\n  poisoned slot. Where the host can't recover (a stack overflow), give it a\n  way to reinstantiate.\n- **Panic strategy is part of the binding's contract.** `catch_unwind` at a\n  C entry point and `#[napi(catch_unwind)]` do nothing under\n  `panic = \"abort\"`. An N-API addon needs `panic = \"unwind\"`, since an abort\n  kills its host process, and `panic` can't be set per package, so the addon\n  builds on a named profile that inherits `release` (tsv's `napi`), and is\n  benched and tested on it. tsv's WASM and C FFI builds keep abort.\n- **Under abort a WASM panic is a bare trap with no message**, so a panic\n  hook forwards the message to `console.error` first\n  (`console_error_panic_hook`, or a direct `console.error` import).\n- **A C ABI passes buffers as pointer plus length**, and the caller frees\n  each exactly once through an exported free (`tsv_free(ptr, len)`), with\n  one free function per payload layout whatever the status. The verdict is\n  a status out-param: a failed call's payload is a JSON error object, but a\n  caller never sniffs the payload for it, since a success payload is\n  arbitrary text. State the contract in full: an input is readable for its\n  length and not mutated during the call (validate UTF-8 and report it,\n  don't demand it), and out-params are valid for writes, aligned, and don't\n  overlap the input.\n- **`unsafe` follows the boundary-crate rule** (see ./rust-patterns.md\n  §Lints): the full workspace lint table re-declared, `unsafe_code = \"deny\"`\n  with per-item lifts and `// SAFETY:` comments (tsv's `tsv_ffi` and\n  `tsv_napi`, held to the workspace table by a test). `\"allow\"` stays right\n  where a macro emits the unsafe (wit-bindgen). A binding that emits none\n  keeps `[lints] workspace = true`.\n- **The generated module is not the public API.** A hand-written entry wraps\n  it: it owns the options bag and its errors, bridges wasm-bindgen's\n  camelCase to snake_case (`initSync` exported as `init_sync`), and is shared\n  between a tool's WASM and native packages so they present one surface. The\n  generated declarations type only the raw module.\n- A class that owns WASM memory keeps wasm-bindgen's `free()` and\n  `Symbol.dispose`, so consumers write `using hasher = new Blake3Hasher();`.\n\n## wasm-bindgen builds\n\n- **An npm package builds with `wasm-pack --target web`**, the one JS target\n  that serves every runtime, and a patch step generates the published\n  entries beside it. Both export the same API, so code written for one runs\n  on the other (tsv's Node entry adds `wasm_module`). The Node entry\n  initializes at import (`readFileSync` plus `initSync`) and still exports\n  `init` and `init_sync`, which have nothing left to do. The browser entry\n  needs `await init()` and guards every export that reaches the module\n  against use before it, and overlapping `init()` calls share one promise:\n  wasm-bindgen's own init checks only for a finished module, so a second load\n  would replace the module under a live instance.\n- **The patch sets `sideEffects` to the Node entry.** wasm-pack's manifest\n  declares it side-effect-free, and its import-time init is the side effect:\n  a tree-shaking bundler would otherwise skip it.\n- **wasm-opt must be told every feature the module uses**, or it rejects the\n  instructions. Set them in `[package.metadata.wasm-pack.profile.release]`:\n  `--enable-bulk-memory` and `--enable-nontrapping-float-to-int` for what\n  the current toolchain emits by default, the target baseline's\n  `--enable-sign-ext` and `--enable-mutable-globals` where wasm-opt asks for\n  them, and one `--enable-*` per `-Ctarget-feature` the build sets\n  (`+simd128` → `--enable-simd`).\n- **A `RUSTFLAGS` or `CARGO_ENCODED_RUSTFLAGS` in the environment replaces\n  the `rustflags` in `.cargo/config.toml`**, even when it's empty, and a\n  target feature set there drops out with no error. So a build script settles\n  `RUSTFLAGS` itself: blake3 sets it whole, and tsv unsets it along with\n  `CARGO_ENCODED_RUSTFLAGS`, which cargo reads first.\n- **Two packages, not two profiles.** Builds that differ by a target\n  feature and the cargo feature it needs are two thin `cdylib` crates over\n  one core, each with its own `RUSTFLAGS` and package, and which one a\n  runtime should use is measured: blake3's SIMD build is faster on large\n  inputs in Deno and Node and slower in Bun, so its no-SIMD build is right\n  there and wherever bundle size matters. A feature subset of one crate is a\n  `--no-default-features --features …` build published under its own name\n  (tsv's format-only and parse-only packages).\n- **Gate the artifact's size** with a committed band or ceiling checked by\n  script. An unexplained jump means the build reached code it didn't before.\n  Raise a ceiling only for growth that is meant.\n- Browser-only machinery (OPFS bindings and the async glue they need) sits\n  behind a default-off feature, outside the artifact the package ships and\n  the size gate measures.\n- The `talc` allocator for a long-lived instance, and an exact\n  `wasm-bindgen` pin where one is needed: ./rust-dependencies.md.\n\n## Component model\n\nUsed for blake3's Wasmtime component, which exists for cross-host benches.\nIts `wit/`, `blake3_component` crate, and the `blake3_bench_wasmtime` host\nare the working setup.\n\n- Package under the `fuzdev` namespace (`fuzdev:blake3`).\n- One-shot functions for stateless operations, a **resource** for stateful\n  streaming. A resource's methods receive `&self`, so its state sits in a\n  `RefCell`.\n- Build with `cargo component build` for `wasm32-wasip1`, speed-optimized\n  (`opt-level=3`), since a host can spend bytes for speed where a browser\n  bundle can't.\n- On the host, the owner of a resource handle must call `resource_drop`, or\n  the guest instance leaks.\n\n## Package naming\n\nA WASM artifact carries a `wasm` suffix wherever it could be mistaken for a\nnative build; native stays bare. Each namespace spells it its own way:\n\n- crate: `<name>_wasm` (snake_case; the generated `*_bg.wasm` follows it)\n- npm: `@fuzdev/<name>-wasm` (kebab), with a feature subset between name and\n  suffix (`@fuzdev/tsv-format-wasm`) and a codegen variant after it\n  (`@fuzdev/blake3-wasm-small`)\n- N-API: a bare loader package (`@fuzdev/tsv`) over per-platform packages\n  `@fuzdev/<name>-<triple>`\n\nThe kebab spelling is a deliberate exception to the scope's snake_case\nlibrary names (`@fuzdev/fuz_util`): a per-runtime delivery of a tool is named\nas its peers in the wider ecosystem name theirs, and one tool's whole npm\nsurface spells one way. Every delivery of a CLI is invoked by the same bare\nname.\n\n## Testing\n\nA binding is tested where its bugs are, at the boundary: from the consumer\nlanguage, per runtime, against shared vectors, with the native and WASM\nbuilds held to the same expectations. A crate that is all boundary may keep\nno Rust unit tests at all (blake3), with `cargo test` as a compile gate.\n\nThe assembled npm package gets checks of its own, after the build and before a\npublish, and they fail when the package isn't built:\n\n- **The manifest against the disk**: every target in `exports` and every entry\n  of `files[]` exists, `name` is the npm name, and `sideEffects` names what\n  initializes at import.\n- **The declarations**: every `types` target ships, and a relative import\n  inside a `.d.ts` resolves for a consumer (tsv requires its `.js` extension,\n  pglet that the file it names ships).\n- **Every entry, loaded under Node.** What Node resolves is imported by bare\n  specifier through a `node_modules`, so `exports` is what finds it: a\n  temporary one that links the build, or an install of the packed tarball,\n  which alone shows a file missing from `files[]`. The browser entry is\n  imported by path: it throws before `init()` and works after.\n- **The artifact's size**, against its band.\n\nThe publish script is a dry run unless `--wetrun`, can be run again after a\npartial failure, and reads only npm's `E404` as \"not published\": any other\n`npm view` failure stops it.\n","/skills/fuz-stack/references/web-specs.md":"---\ndescription: The language and web specs the stack checks itself against (ECMAScript, test262, HTML, DOM, CSS drafts, webref, wpt), which one answers which question, how fresh to trust it, and the stable anchors to search each by\n---\n\n# Web Specs\n\ntsv and svelte-docinfo check their behavior against the specs, so a claim\nabout what JS, HTML, or CSS does cites the spec text, not memory.\nThis is the index: which spec answers which question, how far to trust a\ncopy, and how to find a definition by its anchors rather than line numbers.\n\nIn the fuz workspace each is a shallow clone beside the repos, listed in the\nworkspace's repo registry; elsewhere, clone the upstream. They're upstream\nclones, not forks: notes about a spec belong here, not in a commit on a copy\nof it.\n\n## Freshness\n\n- **Check a clone's age before resting a claim on it**:\n  `git -C ../<dir> log -1 --format=%cd`. A copy months behind can predate\n  the change that settles the question.\n- **Editor's drafts lead; published versions lag.** A CSS or Houdini\n  editor's draft can reverse what the published level says: css-text-decor-4\n  publishes `text-decoration-skip-self` as inherited, and its editor's draft\n  as not inherited, with other values. When the two disagree, say which one a\n  claim follows (webref's `tr/css/` and `ed/css/` extracts hold them side by\n  side). What browsers ship is a third answer no spec gives alone; wpt is the\n  nearest evidence, and an unverified claim says so.\n- **webref is a crawl**, as of its clone's last update: `ed/` from editor's\n  drafts, `tr/` from published versions. It's best for structured lookups\n  (every descriptor of an at-rule, every member of an interface) and weaker\n  than the spec's own prose, which holds the rules an extract drops: when a\n  descriptor is required, what makes a rule invalid.\n- **A pinned clone is a corpus**, frozen at the commit a gate measured (in\n  the fuz workspace, test262 and wpt for tsv). It answers what the gate\n  measured, not what the spec says today.\n\n## Index\n\n| Question | Clone | Upstream |\n| --- | --- | --- |\n| JS semantics, grammar, early errors | ecma262 | tc39/ecma262 |\n| Must a JS parser accept or reject this | test262 | tc39/test262 |\n| HTML elements, attributes, parsing, content models | html | whatwg/html |\n| DOM trees, nodes, events | dom | whatwg/dom |\n| CSS properties, at-rules, values, selectors | csswg-drafts | w3c/csswg-drafts |\n| `@property`, Typed OM, paint and layout worklets | css-houdini-drafts | w3c/css-houdini-drafts |\n| Structured extracts of the web specs (CSS, IDL, definitions) | webref | w3c/webref |\n| CSS as browsers test it, and a corpus of real CSS | wpt (its `css/` only) | web-platform-tests/wpt |\n\n## ECMAScript (ecma262)\n\n- The whole spec is one ecmarkup file, `spec.html`.\n- Sections are `<emu-clause id=\"sec-…\">`: search the id\n  (`sec-function-definitions`) or the heading text, not the whole tag,\n  which can carry more attributes (`oldids`). An abstract operation's clause\n  carries `type=\"abstract operation\"`\n  (`<emu-clause id=\"sec-stringindexof\" type=\"abstract operation\">`), and call\n  sites write its name.\n- Algorithms are `<emu-alg>` blocks and grammar is `<emu-grammar>`; a\n  construct's early errors sit in a clause titled\n  `Static Semantics: Early Errors`. Annex B, the web-compatibility additions,\n  is `sec-additional-ecmascript-features-for-web-browsers`.\n\n## test262\n\n- Tests live under `test/`: `language/` (syntax and semantics),\n  `built-ins/`, `annexB/`, `intl402/`, and `staging/` (not yet reviewed).\n- Each test's YAML frontmatter says how to run it: `flags` (`module`,\n  `onlyStrict`, `noStrict`, `raw`), `negative` (a `phase` and an error\n  `type`; `phase: parse` means the source must be rejected), `includes`\n  (helpers from `harness/`), and `features` (names from `features.txt`).\n  `INTERPRETING.md` is the authority on every key.\n- A parser oracle reads `negative` with `phase: parse` as must-reject and\n  everything else as must-accept, under the goal `flags` gives.\n\n## HTML (html)\n\n- One file, `source`, in the WHATWG's own markup.\n- An element's definition is a `<dfn element>` (`<dfn element><code>a</code></dfn>`);\n  attributes and concepts go by their `data-x` key (`data-x=\"attr-class\"`),\n  the same key every reference to them uses.\n- Search a section by its heading text: most headings carry no `id` in the\n  source, and a few write one out (`<h4 id=\"xml\">`).\n\n## DOM (dom)\n\n- One Bikeshed file, `dom.bs`. Sections by the heading's `id`\n  (`<h3 id=trees>`), definitions by `<dfn>`.\n\n## CSS (csswg-drafts, css-houdini-drafts)\n\n- One directory per spec and level, the spec in its `Overview.bs`\n  (Bikeshed): `css-values-5/Overview.bs`, `css-nesting-1/Overview.bs`.\n  Houdini's specs mostly name no level (`css-properties-values-api/Overview.bs`).\n- Both are editor's drafts. `git log` on a spec's `Overview.bs` dates a\n  change, and its message usually names the CSSWG issue. A shallow clone\n  holds only recent history: `git fetch --deepen=<n>` or `--unshallow` before\n  concluding a change isn't there.\n- A property's definition is a `propdef` table (Name, Value, Initial,\n  Applies to, …), an at-rule descriptor's a `descdef` (Name, Value, For,\n  Initial), and grammars are `prod` blocks, each a `<pre class=…>` whose\n  class is quoted or not by the spec's taste: search the class name, not the\n  whole tag. The prose around a table says what the table can't, like\n  whether a descriptor is optional.\n\n## webref\n\n- `ed/` (editor's drafts) and `tr/` (published versions) each hold one\n  directory per extract, with a file per spec shortname:\n  `ed/css/css-properties-values-api.json` gives that spec's `properties`,\n  `atrules` (with their `descriptors`), `selectors`, and `values`; `idl/`,\n  `dfns/`, `elements/`, `events/`, and `headings/` follow the same pattern.\n- `ed/index.json` lists every crawled spec, its URLs, and which extracts it\n  has.\n- The `@webref/*` npm packages are built from `packages/`; reading the clone\n  is the same data, unpackaged.\n\n## wpt\n\n- CSS tests by spec, `css/<spec>/` (`css/css-variables/`). A test links the\n  section it covers with `<link rel=\"help\">`, and a reftest names its\n  expected rendering with `<link rel=\"match\">`: a `-ref.html` sibling, or a\n  shared file under the spec's `support/` or `reference/` or under\n  `css/reference/`.\n- Browsers run against it, so it's the closest thing to \"what ships\" and a\n  large corpus of CSS for a parser to read.\n","/skills/grimoire/SKILL.md":`---
name: grimoire
description: Start, navigate, and maintain a grimoire — a private markdown meta-repo that coordinates work across sibling repos through lore (per-repo planning context), quests (tracked goals), and arcs (a quest's open job, run across many sessions). Use when setting up a grimoire, and in a workspace that has one when reading or updating lore and quests, choosing between a lore TODO and a quest, opening, picking up, handing off or closing an arc, running a tending pass over stale docs, or adding a check on what the docs claim.
license: 0BSD
metadata:
  author: ryanatkn
  version: 0.1.0
---

# Grimoire

A grimoire is a private, markdown-only meta-repo that sits beside the repos
it coordinates and holds what they cannot: what was decided and why, what is
next, and what connects to what. Nothing in it deploys. Its \`CLAUDE.md\` files
carry the context agents load, and the only code in it is its own tooling:
checks, surveys, and a memory sync.

**Why**: units of work cut across repos, and planning artifacts don't belong
in implementation repos. A grimoire gives that work a home, and gives
stateless agent sessions the context to orient across a whole set of repos.

**Patterns, not a spec**: these are patterns one person's grimoire, spanning
private and public repos, has proved out in practice. Adopt what fits, rename
or drop what doesn't, invent what's missing. Conventions sharpen through use:
practice exposes a gap, a mistake reveals it, the fix becomes guidance, and
existing docs converge on it. A team's grimoire is a design, not practice:
each participant would keep their own and negotiate vocabulary at the
boundary, since taste doesn't merge.

## Layout

\`\`\`
workspace/
├── CLAUDE.md          # the workspace file, loaded in every session
├── {repo}/            # each repo, with its own CLAUDE.md and docs
└── grimoire/
    ├── CLAUDE.md      # what this grimoire is, its own rules, where things are
    ├── lore/          # planning context, one entry per subject, and their index
    ├── quests/        # tracked goals, with their index and format
    ├── memory/        # agent memory, mirrored per repo to make it durable
    ├── tending/       # upkeep of the grimoire's own docs: backlog and history
    └── ...            # the repo registry, and the checks that read it
\`\`\`

Docs come in layers, and a fact lives in one of them:

- **The workspace file** is loaded in every session: a map of the projects
  with a line each, the rules that hold in every repo (when to ask, how work
  lands, what stays the operator's), and pointers into the grimoire. The
  **operator** is the person the sessions work for. Where the workspace
  directory is not itself a repo, the file is kept in one and linked or
  synced into place.
- **Each repo's own docs** hold implementation context: commands, structure,
  API. They are that repo's content, so in a public repo they never mention
  the grimoire (the membrane, under Key Concepts).
- **The grimoire** holds planning, design, and cross-repo strategy.

**Lifecycle**: raw agent memory distills into lore, lore feeds quests and
implementation, and settled understanding graduates into each repo's own
docs and published docs. **Graduation** moves content and does not copy it:
the text that graduated is deleted from the earlier stage, which keeps what
the later one doesn't carry.

**Starting one**: create the repo beside the others, write the workspace
file's project map, give the grimoire a \`CLAUDE.md\` that says what it is,
and add a lore entry for the project in hand. Everything below is added when
a need shows up and not before: a split-out lore file, a quest when a goal
will take more than one session, a check when a claim keeps drifting.

**Landing in one**: read the grimoire's \`CLAUDE.md\` first. It and the indexes
describe that grimoire, and they are the authority where they differ from
this skill. Then start from the Work Loop.

## Core

### Lore (\`lore/{subject}/\`)

The grimoire's planning context for one subject: usually a sibling repo, but
also an org, a skill, a concept with no repo yet, or a long-term vision. It
holds what doesn't belong in the implementation: the subject's role among
the others, decisions and their reasoning, cross-repo relationships, what's
next. The test is whether lore adds something the repo doesn't say. Restating
the repo verbatim is a liability, because the copy drifts; a distilled
summary that lore's own reasoning needs can stay.

\`lore/CLAUDE.md\` indexes every entry, a line each. A repo with little
planning context needs no entry, and a reference checkout (a spec fork, a
comparison codebase) never gets one.

**Lore and repo docs** work as a pair. A repo's own \`docs/\` is the settled
layer: short reference pages that say what is (the mechanism, the commands,
the rules, how to read the output). Lore has wider scope and more noise:
reasoning at length, dated decisions, explorations, open questions,
measurement logs. What settles graduates into the repo's docs, and lore
keeps the reasoning and history.

**Growth**: an entry for a repo usually starts as the pair, \`CLAUDE.md\` for
understanding and \`TODO.md\` for action; a seed with nothing decided can be a
\`TODO.md\` alone. Split out a \`TODO_{topic}.md\` when a topic outgrows its
section, and add the files below as the subject demands. Don't build
structure speculatively.

**Lore CLAUDE.md** has a predictable shape, every part optional: a title and
a one-line summary, a line with the repo's path and a freeform status
(active, design, dormant), and a paragraph on the subject's role among the
other projects. Then \`## Decisions\` (why, not what), \`## Lore Docs\` (a table
or list of every file and subdirectory in the entry with a one-line purpose;
an entry may keep that index in its \`TODO.md\` when \`CLAUDE.md\` says so), and
\`## See Also\` (related lore, quests, upstream and downstream projects).

It never holds build commands, file structure, or API surface (the repo's
\`CLAUDE.md\`), nor progress and metrics that go stale (\`TODO.md\`). A file
reference meant to be followed is a bare \`./\` or \`../\` path, which asserts
that it resolves, so a check can hold it; backtick a path that only
illustrates.

**TODO.md** is forward-looking: tasks and design exploration at any level of
progress or speculation. The \`TODO_\` prefix marks active thinking about the
future, not strictly a task list. Common sections, all optional: \`## Status\`
(where the work stands, for the next session), \`## Active\` / \`## Planned\`
(checkboxes), \`## Deferred\`, \`## Shipped\` (brief, dated). An item is
\`- [ ] **Title** — description\`, done as \`- [x]\` with a date and what was
done, and one that belongs to a quest links it.

**Splitting**: move a topic into \`TODO_{topic}.md\` (\`TODO_auth.md\`,
\`TODO_release.md\`) when it is a separate domain, has grown into a design
exploration with its own narrative, or serves a different reader (an
investigation, a release checklist). Split files are self-contained, each
shaped to its content.

**DECISIONS.md** is the entry's record of rulings: what was decided, why, and
who decided it, the operator's ruling or a session's own call. Create it once
an inline \`## Decisions\` section outgrows a few entries. An entry is dated
and states what holds now, naming the rejected option when it isn't obvious.
When a decision is reversed, fold the reversal into its entry with its date,
instead of stacking a new entry under it. An entry leaves when the code makes
its reason obvious, or when it has graduated into the repo's docs; until then
it stays, so the question isn't reopened blind.

**Other files an entry grows**, each when the need shows up: \`HISTORY.md\`
holds closed efforts, distilled, under dated headings. An archive file holds
text moved verbatim out of a live doc, its header naming that doc and saying
it is no resume point. An evidence directory holds the scripts and results
the entry's docs cite.

**No handoff files, session prompts, or session scratch in lore.** Lore keeps
the state a next session resumes from (a \`## Status\` section), not a prompt
to paste. A handoff message goes to the operator in the session. Subagent
briefs, reports, logs, and patches stay in a scratch directory outside the
grimoire, and lore gets the result: the number, the verdict, the command.
What a doc cites as evidence is the exception, kept in an evidence directory.

### Quests (\`quests/\`)

Tracked goals with a lifecycle. A quest is one goal with an end, worth
carrying across sessions, in one repo or many: a goal that takes more than
one session is a quest. A repo's standing list of work items is not one and
stays in its lore \`TODO.md\`, as do a topic's backlog and design notes. The
two link and never duplicate: a lore item links its quest, a quest links lore
for design context, and a TODO item that grows into a goal of its own becomes
a quest and leaves a link behind.

A quest is a markdown doc that opens with its fields:

\`\`\`md
- **Quest**: the quest's id, only on a quest that lives outside \`quests/\`
- **Status**: open | active | checkpoint | blocked | done, then an optional note
- **Arc**: the open job, \`repo @ branch\`, only while one is open
- **Repos**: which repos this touches
- **Depends**: quest IDs that must complete first
- **Blocks**: quest IDs waiting on this one
- **Urgency**: low | mid | high
- **Effort**: S | M | L
- **Uncertainty**: low | mid | high
- **Impact**: low | mid | high
\`\`\`

The \`Status\` field is required, and so is \`Quest\` on a quest outside
\`quests/\`. Declare the other fields when they say something: the four
estimates are optional, and a tool reports a missing one as missing, never as
a default. Where a check reads a field (a dependency graph over \`Depends\` and
\`Blocks\`), keep it to ids or links: prose in a parsed field is skipped
silently, which hides the intent, and a lone word can be read as an id.

The body has one shape. \`## Goal\` always: what success looks like, which is
what \`done\` is judged by. \`## Tasks\` (checkboxes), or in its place a
\`## Ladder\` of ordered rungs, each landing as one or more commits.
\`## Notes\` (decision log, observations, blockers) when there are any. Once
there is a state to resume, or something to say about what may start,
\`## Status\`, the resume state: with the docs it names, a fresh session needs
nothing else to continue. A quest with an arc adds \`## Gates\`, a \`## Ledger\`
of open and declined items, and a \`## Landed\` log.

**Where a quest lives**: a cross-repo quest is \`quests/{slug}.md\`; a group
gets a short prefix dir with a \`CLAUDE.md\` overview and numbered files
\`{prefix}/{prefix}-{n}_{slug}.md\`. A quest in one repo lives with that repo's
lore (\`lore/{project}/TODO_{topic}.md\`) and declares its id with the \`Quest\`
field. \`quests/CLAUDE.md\` holds the conventions and the index, which is the
only discovery mechanism: every quest is listed there, wherever its doc
lives, and a check can hold the index to the files. An index row is a
pointer. The quest's state stays in its fields.

**Status**: \`open\` is a quest with no job on it; its Status section, where it
has one, says whether it is parked, designed, or ready to start.
\`active\` carries an \`Arc\`, its open job (see Arcs).
\`checkpoint\` is a quest stopped on something only the operator can do (a
manual check, a deploy, a pick among options, a ruling), and the note says
what. \`blocked\` waits on a dependency or on something outside the work.

**Done**: synthesize what was learned into lore. Update how the lore models
the domain; don't just append a summary. Add a short \`quests/HISTORY.md\` entry
(repos, what was done, key choices), delete the quest file, and fix
cross-references and the index. A quest whose doc lives in lore closes the
same way: its doc is distilled into that entry's docs and deleted.
Repo-local leftovers stay in lore TODOs, since they were never copied into
the quest; git holds the rest.

## Supporting Layers

Each appears when a need does.

**Skills**: conventions an agent loads by task and not in every session, as
[Agent skills](https://agentskills.io/). A published skill lives in a public
repo, and can have a lore entry for its planning context.

**Writing** (\`writing/\`): philosophy, vision, and frameworks that span the
projects. "How the auth system works" is lore; "why autonomy matters for
software design" is writing. Lore doesn't depend on writing for
implementation context.

**Glossary** (\`GLOSSARY.md\`): shared definitions for the grimoire's named
patterns and domain terms. Start one only when a term keeps needing
re-explanation.

**Memory** (\`memory/\`): an agent harness keeps working memory (facts plus an
index) in a machine-local, unversioned store. Mirroring it into
\`memory/{repo}/\` makes it durable and lets it move between machines. Memory
is raw accumulation one step before lore: a lead, not authority. Keep it
flat, one fact per file under an index, and graduate finished work into lore
instead of archiving it in memory. Two rules hold for anyone working with a
mirror: **delete in the mirror**, since the harness's store is a cache and a
deletion made only there doesn't stick, and **every fact needs its index
line**, since a file the index doesn't point to is durable and unreachable.

**Self-observation**: lore and indexes make claims about the repos, so code
checks them against the repos. Two read verbs, split by what they do with a
finding:

- **Scrying** can gate: a failing gate-tier scry makes the combined run exit
  non-zero. A cross-repo policy check is a scry when a hit should block.
  Tiers help: _gate_ (must pass, so any red is actionable) and _watch_
  (informational, reported without blocking).
- **Surveying** never gates: read-only observation across repos, written out
  as structured findings (JSON plus a markdown view generated from it) to
  triage at discretion. Each run overwrites the last and the output isn't
  committed. Nothing blocks on a survey, so it can be broad and tolerate
  false positives, which makes its rows leads to check.

Both are **deterministic code, not model calls**: fast, offline, repeatable,
which is what lets a scry gate. Agents do the authoring that needs taste, and
an invariant a machine can check becomes a check: where a rule depends on an
agent remembering to keep two things in sync, a gate stays red until they
are.

Read ./references/tooling.md before building or changing a check, a survey,
or the memory sync. It has the repo registry they take their scope from,
what each has to get right, and which checks to write first.

Both of those read. The verb that writes is **tending**, which curates docs.
Changing a repo's code is other work.

**Tending** (\`tending/\`): curation passes over the grimoire's docs, plus a
standing upkeep backlog and a history file with a line per finished pass. A
grimoire-wide pass stays conservative: it makes only clearly correct changes
and queues the rest for the operator. A focused pass over one subject reads
the whole scope first. That full read earns deeper autonomous rewriting, and
the session that did it writes, with subagents researching read-only. Either
way:

- research read-only first, and verify each change against the live repo,
  once its checkout is known to be current
- distill aggressively, amputate never: collapse finished detail to its
  conclusions, keep every open item and the reasoning it references, and
  move durable reasoning to its home before deleting a doc
- the subject repo's own docs are in scope too, under that repo's rules; its
  changelog and version entries stay the operator's
- check inbound links and deep-linked headings before deleting or renaming,
  and keep the indexes in step
- watch for the most common staleness: "in progress" framing on work that has
  since landed

Open items go to the backlog as they're found. A pass summary is disposable;
the edited docs and a one-line history entry are what last.

## Work Loop

1. **Start**: read the repo's own \`CLAUDE.md\`. For substantial or cross-repo
   work, also read \`lore/{project}/\` (\`CLAUDE.md\` for context, \`TODO.md\` for
   active work) and the quest index for goals touching the project.
2. **Validate**: run the repo's gate until it is green, and read its exit
   code, not a filtered view of its output.
3. **Finish**: update what the change made stale. That is the repo's own
   docs, the lore \`TODO.md\` (and \`CLAUDE.md\` for new decisions or changed
   relationships), and the quest's tasks and status. Ask whether anything
   should graduate, into repo docs or out of lore.
4. **Land**: commit only after review; until then the work stays unstaged.
   Don't push by default: commit, stop, and say what is unpushed. Push when
   the operator asks, or when the work needs CI's result. Version bumps,
   publishing, and deploys stay the operator's.
5. **Review after landing**: review before the commit gates what lands, and
   landed commits are reviewed too, by agents when asked and by the
   operator. Findings come back as new work: a follow-up commit, or an item
   in lore.

**On a public repo a push publishes at once**, and a scan of the public
surface runs after the fact. So the membrane and keeping secrets out hold at
commit time: read the diff before committing.

**The grimoire commits differently.** Commit lore as it is written, with no
review; messy commits are fine. Sessions share its checkout and each leaves
its own lore uncommitted, so stage by path and never everything. Its history
is forward-only: a commit that captured the wrong thing gets a new commit,
not a rewrite.

**Asking**: ask the operator when the answer is theirs to give and would
change what you do: taste and priorities (names, public shapes, scope),
anything hard to reverse, a landed decision the work now argues against, and
a surprise (a premise fails, scope outgrows the brief: stop the affected
work and report). Don't ask what code, lore, or the machine can answer:
pick the conventional default for mechanics, and act on a call that is firm
or cheap to undo, saying so. Where a decision lacks context, name the
research that would settle it, and do it first if it is cheap. Start at the
right altitude (should this change at all?) and include the
real alternatives: the fuller fix, leaving it alone, a reframing. Give each
option its reason, its tradeoff, and how strongly you lean toward it,
instead of marking one as recommended. An answer that is standing context
goes into memory or lore, so it isn't asked again.

## Arcs

A quest is a goal; an **arc** is its open job: a long-running, gate-driven
implementation effort across many sessions. A quest has at most one arc,
written as its \`Arc\` field while the job is open, so an arc is never a second
source of truth. Opening one writes the field and sets the status to
\`active\`; closing it removes the field and sets the status to what is true.

- **One arc ↔ one checkout ↔ at most one live session.** The checkout is
  the repo's main checkout by default, and a worktree or branch only when
  the operator chooses one. Arcs that share a checkout share its one live
  session, unless the operator says otherwise. Single-threaded by
  convention, no locks; the operator owns isolation, so a session unsure
  whether another is live asks.
- **The checkout stays public-repo clean**: no grimoire references and no
  arc narration in the implementation repo. What only the arc needs
  (gates known to be red, deviations from the method) lives in the quest's doc.
- **Lore is the arc's memory.** The quest's doc holds the resume state (its
  Status section), the ladder, the ledger, and the landed log. Sessions
  update it as they go.
- **The board is derived.** The open arcs are the quests that carry an \`Arc\`
  field, so no list of them is kept by hand.

Worktrees are opt-in isolation, for an arc or for small parallel work
without the arc apparatus.

### The method

Read ./references/arc-method.md before opening, picking up, or closing an
arc, and when the operator asks for the method on a task that has no quest:
it also runs on nothing durable, with no quest and no doc, when a task wants
the loop and not the record. The reference has the steps and the rules in
full. In summary, where a **slice** is the unit of work that lands as one
commit, and a quest's **ladder** is its ordered **rungs**, each landing as
one or more slices:

- **The session orchestrates.** It delegates code edits to writer
  subagents, one writer alive at a time unless the work definitely cannot
  overlap, keeps lore current between them, and owns every question to the
  operator. Reviewers and researchers are read-only.
- **The review loop.** A review follows every writer pass until a round
  surfaces no real finding in the slice's scope, or only findings whose
  exact fixes change no behavior. A finding outside the scope is logged as
  tracked work, never dropped.
- **One reviewed commit per slice.** The work stays unstaged through its
  review rounds, each of which runs the arc's pinned gates, and the
  orchestrator commits it once review closes the slice.
- **Forks go to the operator early and in batches**: what is public or hard
  to reverse is asked before a slice waits on it.
- **Every stop ends on a question to the operator**, asked after the stop's
  bookkeeping, unless the operator has said to end the session or asked for
  an autonomous one. The question is how the operator learns that the arc
  stopped.
- **An autonomous session asks only at the start**, when the operator wants a
  long run without questions. It works in whatever order makes sense, saves
  what it can't answer for a later session, runs until nothing is left that
  it may do, and ends on a report.

## Health

Dense, quality information over volume: agents load a grimoire's context and
index docs constantly, and noise wastes context and degrades judgment.

- **Distill.** Lore grows, and a burst of exploration can live as a noisy
  TODO doc. The ongoing work is distilling what's learned and removing
  what's resolved or superseded. Process notes (dates, PR numbers, what
  changed when) belong in detail docs (lore, quests, history files), never
  in always-loaded or index docs, which carry current state plus pointers.
  A repo's own docs take none: they say what is, not how it got there.
- **No incidental numbers.** Counts and similar texture ("the 12 events",
  "340 tests passing") go stale the moment the thing counted changes, so
  describe it instead. Keep a number only when it's load-bearing (a version,
  a limit, a threshold, a measured result a decision rests on) or lives
  somewhere timestamped or regenerated (commits, history entries, survey
  output).
- **Revive or delete stalled content.** Content that never graduates is the
  quieter problem: references to docs never written, TODOs untouched for
  months, entries that stopped tracking their repo. It isn't wrong, it's
  inert, and it still costs context. An open item leaves by a decision
  (done, dropped, or moved), never by a pass's silence.
- **Living and approximate.** Maintained, not correct: a grimoire tries to
  capture more of a body of work than any doc set can represent faithfully.
  Treat it as context, and when current state matters, read the repo.
- **Mark what is built.** A doc says which of its statements describe what
  is built, which describe a design that is not built, and which are
  speculation. Where a part still needs design, it says so instead of
  guessing: an unbuilt design read as built is acted on as a fact. A
  recorded decision says who made it, the operator's ruling or a session's
  own call, so a later reader knows which decisions are settled.
- **Rewrite, don't just prune.** The hard staleness is conceptual: content
  written under an understanding that has since shifted, like a decision
  whose tradeoffs no longer apply or a TODO assuming yesterday's
  architecture. Age isn't staleness, and timestamps won't catch drift. Each
  time you read a lore doc, ask whether its model still holds; delete what's
  dead, rewrite what's drifted.
- **Leads, not facts.** Survey rows, review findings and their severity
  grades, ledger entries, memory, even your own briefs carry confident wrong
  claims that read exactly like the right ones. Re-derive a claim before
  acting on it, and ask agents to verify before complying: a writer who
  declines to restate a clause it cannot verify is doing the job. "Nothing
  uses this" is unverified until the callers are traced out into every
  consuming repo. False claims cluster, so fix the paragraph, not just the
  flagged sentence. A correction needs the same depth as the refutation:
  knowing X is false says nothing about the nearest plausible Y, so distrust
  every "all", "only", "never", and "exactly" in your own replacement text
  and search for what each forbids.
- **Indexes list everything.** The lore index, the quest index, and each
  entry's file index leave nothing out, so sprawl is visible and pressures
  the grimoire to stay lean. A dead-link check catches a row whose file is
  gone; a file no index lists needs a check of its own.

## Key Concepts

**Taste**: a grimoire records which patterns are valued, which tradeoffs are
preferred, and what good looks like, none of which can be read out of code.
It lets agents apply judgment where a rule doesn't reach.

**Membrane**: a grimoire spanning private and public work is one-way: it sees
every repo, and nothing public references its contents or its existence.
Deterministic checks scan the public surface and gate on a hit. The threat is
accident, not attack: an agent's helpful cross-reference, an autocompleted
path, a docs sweep too broad. The one sanctioned crossing is distillation:
content generalizes until the personal is gone (this skill is an example).
Keeping the grimoire inert (no runtime, no service, nothing listening) is
what lets it safely hold the union of a person's work.

**Agent-agnostic substrate**: the interface to lore and quests is "can you
read a filesystem": markdown plus git, no protocol. Names may be
tool-flavored (\`CLAUDE.md\`, with \`AGENTS.md\` linked to it for a harness that
reads the other name); the substrate isn't. Compose with filesystem and git
semantics (links, reference paths, sync scripts, sibling checkouts), not a
serving layer, so every link and path is a claim the checks can validate.

**What leans on the harness**: a context file loaded from a parent directory
(the workspace file), skills loaded by task, subagents (the arc method), a
memory store with hooks at a session's start and end (the memory mirror),
and a notice to the person when a session asks a question (an arc's closing
question). Without one of these, that part needs another route.
`,"/skills/grimoire/references/arc-method.md":`---
description: The arc method — opening, picking up and closing an arc, roles, the review loop and its stopping rule, commits, gates, control cases, forks, autonomous sessions, stopping and handing off, a session prompt
---

# The arc method

How a session runs an arc: a quest's open job, worked across many sessions in
one checkout. Read this before opening or picking up an arc, and when the
operator asks for the method on a task that has no quest. What an arc is, and
the invariants that hold around one, are in \`SKILL.md\` § Arcs.

These are defaults, and the quest's doc records an arc's deviations. A
**slice** is the unit of work that lands as one commit. The **ladder** is the
quest doc's ordered list of **rungs**, and a rung lands as one or more
slices. The **ledger** is the quest doc's list of open and declined items.
The **operator** is the person the sessions work for.

## Opening, picking up, closing

**Open** an arc:

1. Use the repo's main checkout, on its main branch. A worktree or a feature
   branch is the operator's choice, never a default.
2. Find the goal's quest, or create one. Its doc holds a Status section (the
   resume state), the ladder, the gates, the ledger, and a landed log. List
   it in the quest index. A quest whose doc lives in lore is also listed in
   that lore entry's file index.
3. Write the quest's \`Arc\` field and set its status to \`active\`.
4. Where the harness keeps memory, leave a pointer to the quest's doc there.

**Pick one up**:

1. Read the checkout's own docs and the conventions they name.
2. Read the quest's doc. Its Status section is the resume state; read the
   subdocs it names for the slice at hand.
3. Fill the session prompt at the end of this page from the doc, unless the
   operator gave one.
4. If another session may be live on the checkout, ask the operator before
   editing.

**Close** it by removing the \`Arc\` field and setting the status to what is
true: \`open\` when it is parked with a resume state, \`checkpoint\` when it
waits on the operator (the note says for what), \`done\` when the goal is met,
which starts the quest's own closing steps (\`SKILL.md\`, under Quests).

A task that wants the loop and not the record runs the method with no quest
and no doc. Nothing is opened or closed, and there is no state to resume
from.

## Roles

- **The session orchestrates.** It delegates code edits to writer subagents,
  keeps lore current between them, and owns every question to the operator.
  It edits code itself only when the edit is fully known and mechanical (a
  typo, a renamed import) and briefing a writer would cost more than making
  it, and it says so. Anything that needs judgment or exploration, or more
  than a couple of lines, goes to a writer.
- **One writer is alive at a time**, unless the work definitely cannot
  overlap: disjoint files, normally separate checkouts. A shared file or any
  doubt means one. A mechanical migration with a complete spec may run one
  writer per consuming repo, each confined to its checkout, when no other arc
  is live there (ask the operator when unsure) and each repo's gates pass
  before its commit. A judgment call a writer meets comes back to the
  orchestrator, not into the commit.
- **Reviewers and researchers are read-only**: they never edit the checkout,
  and a reviewer's mutants (see Control cases) run in a copy. Read-only research can fan out in
  parallel.
- **A brief carries what its subagent needs**: the docs to read, the slice's
  scope, the gates, and any limit on what may run on a shared machine. It
  asks the subagent to check the brief's own claims before acting on them.
- **The orchestrator may write instead.** When the slices are tightly
  coupled code the session already holds in context, where briefing a writer
  would rebuild most of that context, the operator may have the session
  write. A read-only reviewer then judges each slice from a saved
  diff while the tree moves on, and the review loop is unchanged. Slices on
  disjoint files may overlap, one in review while the next is written, each
  committed by its file list. If the quest's doc records no mode, ask the
  operator at the start.

## The review loop

A writer implements the slice, a read-only reviewer reports findings with
their tradeoffs, the orchestrator weighs them, one writer applies what it
accepts, and a review follows every writer pass. A reviewer looks at
correctness first and adversarially (inputs beyond the fixtures, malformed
input, input wrongly accepted), then the design, then whether the docs still
match. The quest's doc names any checklist of the arc's own.

The slice is not done until a round ends in one of these, or in a mix of the
last two:

- **An empty round**: a review round surfaces no real finding.
- **Every finding declined**: each is out of the slice's scope, already
  tracked, owed to other work, or refuted by the source, and each is
  _logged_, as tracked work or with what refuted it, never dropped. A
  finding that is real and in scope is not declinable, whatever severity its
  reviewer gave it: it gets a writer, and the loop continues.
- **Exact fixes**: every finding comes with the exact change, confined to
  comments, docs, wording, or test-only code, with no change in behavior and
  nothing else depending on it. The orchestrator applies them verbatim,
  reruns the full gates, and records the slice as closed on exact fixes and
  not re-reviewed.

Around the loop:

- **Any other applied change resets it**, the orchestrator's own direct edit
  included: its output is reviewed before the slice can close. A change to
  control flow, concurrency, auth, or a schema resets it however exactly the
  reviewer specified it.
- **A reviewer's proposed patch is a lead**, like a writer's work. Ask
  reviewers to lint what they propose, and rerun the gates on it either way.
- **A fix round is reviewed as a delta.** The next round reviews what moved
  against the snapshot taken before the fix writer started, in the context
  of the whole.
- **Treat a clean first round with suspicion.** A review usually finds
  something real.

## Commits

- **One reviewed commit per slice.** The work stays unstaged through its
  review rounds, and the orchestrator commits it once review closes the
  slice. Writers never stage or commit.
- **Unstaged work keeps a snapshot outside the checkout**, taken before
  every dispatch: a patch that includes untracked files, and the tree's
  hash. A wiped tree can then be
  rebuilt and proven identical, and a writer lost mid-round can be diffed
  against it.
- **A writer may take several related slices in one pass** when each still
  lands as its own commit, since agent rounds are the scarce resource. It
  keeps each part's edits in files the others don't touch where it can, and
  leaves a patch per part: applied in order the patches reproduce the working
  tree, and each prefix builds on its own. The orchestrator commits from the
  patches through the index, so an intermediate commit is never a guess, and
  one reviewer covers the batch.
- **Review continues after the commit**, as it does for any landed work.

## Gates

- **Every slice and every review round runs the arc's pinned gates.** A
  **baseline** is a gate's recorded result that later runs are held to, and
  it only moves forward. The quest's doc lists the gates, their baselines,
  and any gate known to be red, with why.
- **A gate measures the tip of the tree.** An intermediate commit is checked
  only by building its tree in isolation.
- **A skip that reports success is a gate that has stopped gating.** A capped
  or partial run fails or says so.
- **A test of one part says nothing about the layers the app puts around
  it.** One case through the assembled app pins the composition.

## Control cases

Before trusting a test, a harness, or a gate, show that it can give the other
answer: break the behavior on purpose (a mutant) and watch the named test
fail for the expected reason.

- **Run the mutant in a copy.** In the shared checkout it can be committed,
  or leave a stale build behind. A copy of a git worktree keeps its \`.git\`
  file, which points at the real repo: leave it out, or a commit made in the
  copy lands on the real branch.
- **A mutant that didn't build, a run that died at startup, and a failure for
  some other reason are no evidence.**
- **A control case checks the break that was tried**, not the guarantee the
  test claims. The reviewer tries breaks the writer did not.
- **A switch that can't be read stops the run.** Where mutants are built
  once and turned on at run time by a flag or a file, a run that cannot read
  the switch fails instead of running the original, or every survivor is a
  mutant that never ran.

## Observables

For a cleanup or refactor slice the reviewer's first question is whether it
moved an observable (a status code, a wire body, a stored shape, an exit
code, a printed string) and whether anyone noticed. A change that moves one
is a fix or a feature, with its own test shown to fail without the change,
never a refactor. If a test pins the current shape, someone chose it: read
why first.

## Discipline

- **Probe the reference first.** Where a reference implementation or a spec
  exists, probe it before implementing, and treat a disagreement with it as a
  bug, never a tolerance.
- **Write the fixtures first.**
- **Refuse, don't guess.** Where the reference, the spec, or the brief
  doesn't settle a question, stop and surface it.
- **A slice's scope is a fence.** When the work reaches past it, stop and
  surface it.
- **The checkout stays public-repo clean.** No arc narration and no
  reference to the grimoire goes into the implementation repo; what only the
  arc needs lives in the quest's doc.
- **A brief, a finding, and a ledger entry are leads.** Re-derive a claim
  before dispatching on it; the rule is in \`SKILL.md\` § Health, under
  "Leads, not facts".

## Reports and ledgers

- **The orchestrator saves each subagent's report** where the next reviewer
  can read it: a scratch directory outside the checkout and the grimoire.
  Ask for the report as the subagent's final message, since a harness may
  refuse a subagent's write of a report file.
- **A declined finding goes in the ledger**, logged by where the work lands
  (a later slice, another project's lore with a one-line pointer), not by
  the round that found it.
- **The quest's doc is the arc's memory**, updated as the session goes: the
  Status section, the landed log, the ledger.

## Forks

Forks go to the operator early and in batches. Check the ladder's leads first
(read-only research can run while the first writer works), then ask every
decision the checking turned up in one batch, so the operator answers while
agents work and no slice waits on a question.

- **A fork is what is public or hard to reverse**: a public name or a new
  module, a printed text when first proposed, a flag or an environment
  variable, a protocol or version constant, a dependency, a vendor patch, a
  CI change, a design's shape, a release.
- **An internal call is the session's.** When it moves no public or printed
  surface and the session leans firmly one way, the session makes it and
  lists it in its report as its own call, apart from the operator's rulings.
  When the lean is weaker, it acts if the call is cheap to undo, and notes
  it.
- **Each option carries its reason, its tradeoff, and how strongly the
  session leans toward it**; none is marked as recommended.

## Autonomous sessions

An operator may ask for a session that runs long without questions. The
method is the same, with the questions moved to the start.

- **Orient, then ask at the start.** Read the resume state, the specs of what
  may be built, and the state of each checkout. Then ask what shapes the run,
  in a batch or two: the ladder and how far it goes, which checkouts are free,
  who writes, what the session may decide alone, and the public names the
  ladder is known to need. After the answers it asks nothing.
- **The order is the session's.** Design docs, fixes, refactors, rewrites and
  features are taken in whatever order makes sense, within any order the
  operator ruled. The order may change as the work teaches.
- **A question it can't answer is saved, not asked.** Research comes first:
  the code, the recorded rulings, a probe. What is still the operator's goes
  where the next session looks for questions, written to be answered cold: the
  case, the options with their reasons and leans, what was learned, and what
  waits on it.
- **Where the method says to stop or ask, only the work that rests on the
  answer stops**, and the rest goes on. A scope fence, a gate failure review
  can't close, or a checkout another session may be using becomes a saved
  question. A slice set aside takes its own unstaged edits out of the tree,
  as a patch kept outside the checkout, which the question names.
- **What the session decides alone is marked as its own**, in one list the
  operator can confirm or reverse, and is never cited later as a ruling.
- **Not asking is not permission.** What needs the operator still needs them
  (a push, a release, a dependency, a deploy, a change to live data): it is
  saved like any other question.
- **The Status section is brought current as each slice closes**, not at the
  end, since the session may outlive its own context.
- **It runs until nothing is left that it may do**, or until its context runs
  out and the harness can't carry it on. Then it stops with no question: the
  bookkeeping, and a plain report of what landed, what it decided alone, and
  where the saved questions are.

## Stopping and handing off

- **Every stop ends on a question**, except in an autonomous session. When
  the session would otherwise go idle (the target reached, the ladder
  exhausted, a handoff, context running out), its last act is a question to
  the operator. The question is how the operator learns that the arc stopped.
- **Bookkeeping comes before the question**: the quest doc's Status section
  current, lore and any memory mirror committed, reviewed commits landed.
  Answering "stop" then costs nothing.
- **Stopping here is the first option**, and at a handoff it names what the
  operator must decide or do. After it come the continuations that fit the
  state, each naming its work (the next slice, a cleanup of what landed, a
  tracked declined finding, a check the session skipped) and each with its
  lean. A continuation can outrank stopping.
- **The question is asked once, at the stop.** It doesn't replace the forks
  asked early, and a question mid-session is not a stop. An answer that picks
  a continuation reopens the loop.
- **When the operator has said to end the session**, or answers the closing
  question with "stop", do the bookkeeping and close plainly, with no
  question: the operator is present and has already decided.
- **Hand off through the quest's doc.** On a scope-fence hit, a gate failure
  the review rounds can't close, or context running out: bring its Status
  section current with the precise state, the findings verbatim, the next
  action, and what sits unstaged, commit the lore, and stop on the question.
  Keep the question short, since the doc carries the detail.
  Unreviewed work stays unstaged for the next session. An autonomous session
  hands off only when its context runs out, and on its report.

## A session prompt

Fill the slots from the quest's doc and drop what doesn't apply. The prompt is
filled fresh each time and is not kept in lore, which holds the state it is
filled from.

\`\`\`
Pick up the {arc} arc: work through {target} in {checkout}.
You orchestrate: delegate code edits, keep lore current, own every question.

SETUP: read the checkout's docs, {quest doc} (its Status is the resume state)
  and the subdocs for the first slice. Follow the arc method.
LADDER: {the rungs in order, each with its scope and any decided design points}
GATES (every slice and review round): {commands, pinned baselines, gates known to be red}
CHECKPOINTS: ask only at {named forks} and at every stop. Hand off on a
  scope-fence hit, a gate failure review can't close, or context running out.
  (Autonomous: ask nothing after the start; save questions in {place}; on a
  fence or a gate failure, set the slice aside and go on.)
CLOSE: full gates, lore updated (Status, landed log, ledger), a summary
  of what moved against {baseline}, then the closing question
  (autonomous: a plain report, no question).
\`\`\`
`,"/skills/grimoire/references/tooling.md":`---
description: Tooling — the repo registry, what a memory sync has to get right, designing checks and which to write first, adding a repo
---

# Tooling

What a grimoire's own tools have to get right: the repo registry they take
their scope from, the memory sync, and the checks. Read this before building
or changing one. What the layers are, and the two kinds of check, are in
\`SKILL.md\` § Supporting Layers.

These are rules a working set of tools arrived at, not a design to build
whole.

## The repo registry

- **Scope comes from a declarative repo registry**: one file that lists the
  owned repos and the reference checkouts the work consults (spec forks,
  comparison codebases). The checks, the surveys, and the memory sync read
  it in place of lists of their own, and a check's opt-in or opt-out is a
  flag on the repo's entry, not a list inside the check.
- **The registry is itself a claim the checks validate**: its entries resolve
  on disk, and each checkout's remote matches.
- **Link it at the workspace root**, so a tool in a public repo reads it
  without naming the grimoire.
- **Adding a repo touches several files together**: the registry, the lore
  index, the workspace file's map. Keep a checklist, and let the checks
  catch a missed step.

## The memory sync

What a sync between the harness's store and the mirror has to get right:

- **It runs on its own**: capture when a session ends, restore when one
  starts. It never commits, so committing the mirror stays a deliberate
  act.
- **The mirrored set comes from the repo registry**, so no list is kept by
  hand, and memory found outside the set (a renamed repo, a worktree) is
  reported, not skipped.
- **Content decides direction**: each side's hash against the hash the two
  last shared, not timestamps. Both sides changed is a conflict the sync
  leaves untouched.
- **Delete in the mirror.** The mirror is the durable copy and the
  harness's store is a cache: a memory deleted only from the store comes
  back on the next sync, or, when its index line went with it, is reported
  as an orphan and stays in the mirror. Either way the deletion doesn't
  stick.
- **Every fact needs its index line.** A file the index doesn't point to is
  durable and unreachable, so the sync names it.
- **Memory stays out of the checks**, beyond checking each index against its
  files. It names private work freely and isn't prose to lint.

## Checks

- **Write these first**, each for a claim that otherwise drifts unseen:
  links and paths in the grimoire resolve, the public repos name nothing
  private (the membrane), the quest index and dependency fields agree with
  the files, and what lore says of a repo (paths, dependencies) matches the
  repo.
- **A check that can't read its subject fails.** A tool that didn't answer,
  output cut short, a repo that wouldn't list: none of these reads as clean
  or as empty.
- **Generate before you check.** Drift between a doc's list and its source is
  better removed by generating the doc from the source than detected by a
  check that breaks on every reword.
`}),M=e=>j[`/${e}`],N=`## The list`,P=/^\*\*Not for /m,F=/`((?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*)`/g,I=e=>{let t=e.indexOf(`\n${N}\n`);if(t===-1)return new Set;let n=e.slice(t+11+2),r=n.search(/^## /m);r!==-1&&(n=n.slice(0,r));let i=n.search(P);return i!==-1&&(n=n.slice(0,i)),new Set(Array.from(n.matchAll(F),e=>e[1]))},L=e=>{let t=M(e);if(t===void 0)throw Error(`no skill file at ${e}`);let n=I(t);if(n.size===0)throw Error(`${e} has no "${N}" section with names in it`);return n},R={cargo:{route:`/skills/fuz-stack/references/rust-dependencies`,complete:!0,names:L(`skills/fuz-stack/references/rust-dependencies.md`)},npm:{route:`/skills/fuz-stack/references/npm-dependencies`,complete:!1,names:L(`skills/fuz-stack/references/npm-dependencies.md`)}},z={zervo:`a native window host, a workspace the list leaves to a list of its own`},B=({name:e,manifest:t})=>R[t].names.has(e),V=()=>O.repos.flatMap(e=>e.third_party.filter(e=>!B(e)).map(({name:t,manifest:n})=>{let r=z[e.repo];return r===void 0?{repo:e.repo,name:t,manifest:n}:{repo:e.repo,name:t,manifest:n,exempt:r}})),H=(e,t=l)=>{var n=U(),r=b(n,!0);c(e=>{d(n,`href`,e),_(r,t().repo)},[()=>C(`/projects/[name]`,{name:t().project})]),i(e,n)},U=n(`<a> </a>`),ee=n(`<li><small><strong> </strong> <span class="text_70"> </span></small></li>`),te=n(`<!><code> </code>`,1),ne=n(`<!> <!> <span class="text_70"> <!>)</span>`,1),re=n(`: <!>`,1),W=n(`<!><!>`,1),ie=n(`<div><small class="text_70"> </small> <!></div>`),ae=n(`<small class="text_70">named</small>`),oe=n(`<small><strong>not named</strong></small>`),se=n(`<tr><th scope="row" class="text-align:left svelte-uulere"><code> </code></th><td class="svelte-uulere"><small> </small></td><td class="svelte-uulere"></td><td class="svelte-uulere"><!></td></tr>`),ce=n(`<p class="width_atmost_md"><span class="text_70">Declaring nothing from outside the stack, outside the dev tables:</span> <!>.</p>`),le=n(`<div><small class="text_70"> </small> <small> </small></div>`),ue=n(`<dt><!></dt> <dd></dd>`,1),de=n(`<header><h1>What the stack declares from outside itself</h1> <p class="width_atmost_md">Every package and crate that a stack repo's manifests declare outside their dev tables and
			that is no stack project's, read on <time> </time>. This page is computed
			and makes no claim of its own.</p> <p class="width_atmost_md"> </p> <p class="width_atmost_md"><small> </small></p> <ul class="unstyled row_wrap gap_md"></ul></header> <section><h2 id="packages"> </h2> <p class="width_atmost_md">The most declared first. The last column says whether the fuz-stack skill names the package or
			crate in its list of approved dependencies, for <a>Rust</a> or for <a>npm</a> <!>.</p> <p class="width_atmost_md"><small class="text_70">Named means the list's section gives the name in backticks, which catches a dependency the
				list has never heard of and not one it argues against. The Rust list says it mirrors the
				manifests, so a test of this site fails on a crate it does not name; the npm list says it
				leaves out what only one repo's domain needs.</small></p> <div class="overflow-x:auto"><table><thead><tr><th scope="col" class="svelte-uulere">Name</th><th scope="col" class="svelte-uulere">From</th><th scope="col" class="svelte-uulere">Declared by</th><th scope="col" class="svelte-uulere">In the skill's list</th></tr></thead><tbody></tbody></table></div></section> <section><h2 id="repos"> </h2> <!> <dl class="record-fields"></dl></section>`,1);function G(n,l){p(l,!0);let j=A(`third-party`),M=T(),N=O.repos.filter(e=>e.third_party.length===0),P=O.repos.filter(e=>e.third_party.length>0),F=V(),I=new Set(F.map(e=>`${e.manifest}|${e.name}`)),L=[...new Set(F.map(e=>e.repo))].map(e=>{let t=F.filter(t=>t.repo===e);return{repo:e,names:t.map(e=>e.name),exempt:t[0]?.exempt}});m(`uulere`,t=>{r(()=>{e.title=`third-party code - projects - docs.fuz.dev`})}),w(n,{get sections(){return j.sections},children:(e,n)=>{var r=de(),l=y(r),f=g(x(l),2),p=g(x(f)),m=b(p,!0);v(),h(f);var w=g(f,2),T=b(w,!0),A=g(w,2),F=x(A),z=b(F);h(A);var V=g(A,2);S(V,20,()=>E.filter(e=>e!==`dev`),e=>e,(e,t)=>{var n=ee(),r=x(n),a=x(r),o=b(a,!0),s=g(a,2),l=b(s,!0);h(r),h(n),c(()=>{_(o,D[t].label),_(l,D[t].meaning)}),i(e,n)}),h(V),h(l);var U=g(l,2),G=x(U),fe=b(G,!0),K=g(G,2),q=g(x(K)),J=g(q,2),Y=g(J),pe=g(Y),me=e=>{var n=re(),r=g(y(n));S(r,19,()=>L,e=>e.repo,(e,n,r)=>{var a=ne(),l=y(a),u=e=>{var t=o();t.nodeValue=`; `,i(e,t)};t(l,e=>{s(r)>0&&e(u)});var d=g(l,2);S(d,18,()=>s(n).names,e=>e,(e,n,r)=>{var a=te(),l=y(a),u=e=>{var t=o();t.nodeValue=`, `,i(e,t)};t(l,e=>{s(r)>0&&e(u)});var d=g(l),f=b(d,!0);c(()=>_(f,n)),i(e,a)});var f=g(d,2),p=x(f),m=g(p),C=e=>{var t=o();c(()=>_(t,`, ${s(n).exempt??``}`)),i(e,t)};t(m,e=>{s(n).exempt&&e(C)}),v(),h(f),c(()=>_(p,`(${s(n).repo??``}`)),i(e,a)}),i(e,n)};t(pe,e=>{L.length>0&&e(me)}),v(),h(K);var X=g(K,4),Z=x(X),Q=g(x(Z));S(Q,21,()=>M,e=>`${e.manifest}|${e.name}`,(e,n)=>{var r=se(),l=x(r),d=x(l),f=b(d,!0);h(l);var p=g(l),m=x(p),v=b(m,!0);h(p);var C=g(p);S(C,20,()=>E,e=>e,(e,r)=>{let l=u(()=>s(n).repos.filter(e=>e.kind===r));var d=a(),f=y(d),p=e=>{var n=ie(),a=x(n),u=b(a),d=g(a,2);S(d,19,()=>s(l),({repo:e})=>e.repo,(e,n,r)=>{let a=()=>s(n).repo;var c=W(),l=y(c),u=e=>{var t=o();t.nodeValue=`, `,i(e,t)};t(l,e=>{s(r)>0&&e(u)}),H(g(l),a),i(e,c)}),h(n),c(()=>_(u,`${D[r].label??``}:`)),i(e,n)};t(f,e=>{s(l).length>0&&e(p)}),i(e,d)}),h(C);var w=g(C),T=x(w),O=e=>{var t=ae();i(e,t)},k=u(()=>B(s(n))),A=e=>{var t=oe();i(e,t)};t(T,e=>{s(k)?e(O):e(A,-1)}),h(w),h(r),c(()=>{_(f,s(n).name),_(v,s(n).manifest===`npm`?`npm`:`crates`)}),i(e,r)}),h(Q),h(Z),h(X),h(U);var $=g(U,2),he=x($),ge=b(he,!0),_e=g(he,2),ve=e=>{var n=ce(),r=g(x(n),2);S(r,19,()=>N,e=>e.repo,(e,n,r)=>{var a=W(),c=y(a),l=e=>{var t=o();t.nodeValue=`, `,i(e,t)};t(c,e=>{s(r)>0&&e(l)}),H(g(c),()=>s(n)),i(e,a)}),v(),h(n),i(e,n)};t(_e,e=>{N.length>0&&e(ve)});var ye=g(_e,2);S(ye,21,()=>P,e=>e.repo,(e,n)=>{var r=ue(),o=y(r);H(x(o),()=>s(n)),h(o);var l=g(o,2);S(l,20,()=>E,e=>e,(e,r)=>{let o=u(()=>s(n).third_party.filter(e=>e.kind===r));var l=a(),d=y(l),f=e=>{var t=le(),n=x(t),a=b(n),l=g(n,2),u=b(l,!0);h(t),c(e=>{_(a,`${D[r].label??``}:`),_(u,e)},[()=>s(o).map(e=>e.name).join(`, `)]),i(e,t)};t(d,e=>{s(o).length>0&&e(f)}),i(e,l)}),h(l),i(e,r)}),h(ye),h($),c((e,t)=>{d(p,`datetime`,O.checked),_(m,O.checked),_(T,k.third_party),_(z,`${k.tables??``} ${k.main??``}`),_(fe,j.sections.packages),d(q,`href`,e),d(J,`href`,t),_(Y,`: of ${M.length??``} names,
			${I.size??``} ${I.size===1?`is`:`are`} not
			named`),_(ge,j.sections.repos)},[()=>C(R.cargo.route),()=>C(R.npm.route)]),i(e,r)},$$slots:{default:!0}}),f()}export{G as component};