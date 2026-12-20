---
description: Gro tasks — .task.ts modules, names vs paths, the policy file and grant flags on gro's binary, Args schemas, invoke_task, errors, the config and genfiles on gro's host modules
---

# Task Patterns

A gro task is a `*.task.ts` module exporting a `task` object. This page is the
conventions and traps; the full mechanics are gro's own `src/docs/task.md`.

```typescript
// src/lib/greet.task.ts, run as `gro task src/lib/greet.task.ts --name Claude`
import type { Task } from '@fuzdev/gro/task.ts';
import * as s from '@fuzdev/fuz_schema/schema.ts';
import { meta } from '@fuzdev/fuz_schema/meta.ts';

/** @nodocs */
export const Args = s.object({
	name: s.with_default(meta(s.string, { description: 'who to greet', aliases: ['n'] }), 'world')
});
export type Args = s.Infer<typeof Args>;

/** @nodocs */
export const task: Task<Args> = {
	summary: 'greet someone by name',
	Args,
	run: async ({ task_args, log }) => {
		log.info(`hello, ${task_args.name}!`);
	}
};
```

- **Imports**: `@fuzdev/gro/task.ts` has `Task`, `TaskContext`, and
  `InvokeTask`; `@fuzdev/gro/task_error.ts` has `TaskError`, `ReportedError`,
  and their guards. The bare `@fuzdev/gro` entry re-exports the `Task`,
  `TaskContext`, `Gen`, `GenContext`, `Plugin`, and config types and
  `TaskError`, and nothing else. Both spellings are in use: follow the files
  beside the one you are in.
- **A `@nodocs` doc comment on `Args` and `task`.** Every task module exports
  those two names, so in a library's `src/lib` they would collide under the
  flat-namespace check.

## Names and paths

**A name means a builtin. A project task runs by path.** `gro check` reaches
gro's `check`; `gro task src/lib/db/migrate.task.ts` runs yours, relative to
the project root, the `.task.ts` suffix required. Nothing is searched, and a
project task never shadows a builtin. `gro` alone lists the builtins,
`gro task` the project's tasks under `src/`. A task's own flags go after the
path.

- **To change what a builtin does, wrap it.** Write a task that invokes the
  builtin by name, reuse its `Args` so the pass-through type-checks, and
  point the `package.json` script at the wrapper's path:

  ```typescript
  // src/lib/test.task.ts, run as `gro task src/lib/test.task.ts`
  import type { Task } from '@fuzdev/gro/task.ts';
  import { Args } from '@fuzdev/gro/test.task.ts';

  /** @nodocs */
  export const task: Task<Args> = {
  	summary: 'run tests with custom setup',
  	Args,
  	run: async ({ invoke_task, task_args, implicit_rest_args }) => {
  		// setup
  		await invoke_task('test', task_args, { implicit_rest_args }); // always the builtin
  		// teardown
  	}
  };
  ```

  `gro check` still runs the builtin `test`, not the wrapper. An invoked
  task gets no `implicit_rest_args` unless its invoker passes them, so
  without that option the `--watch` of
  `gro task src/lib/test.task.ts -- --watch` is dropped silently.
- **To run a task a package ships, call its factory in a task file of your
  own.** Nothing looks in `node_modules`. fuz_repos exports
  `create_gitops_plan_task(get_deps)`, and the project's
  `src/tasks/gitops_plan.task.ts` passes the config and the handles it opens,
  so the project picks what each program may see (./dependency-injection.md
  §Roots).
- **To ship a task, export a `create_*_task` factory** from a module not named
  `*.task.ts`, with its schema named for the task (`GitopsPlanTaskArgs`), since
  a library's exports share one namespace.

## On gro's binary

Where gro's binary is installed, it is the `gro` on `PATH`. It runs a project
task itself, in a kernel box, only when the project's `gro.policy.json` lists
the task. An unlisted task goes to the Node gro the project installed, which
confines nothing.

```json
{
	"tasks": {
		"src/routes/post.task.ts": { "invokes": { "gen": {} } },
		"src/test/fixtures/mdz/update.task.ts": {}
	}
}
```

- **A key is the task's path from the project root, and `invokes` names the
  builtins it may invoke**, of `format`, `gen`, `lint`, `test`, and
  `typecheck`. Invoking one the entry doesn't name fails the run.
- **A listed task reads the project and nothing more until a grant says
  so.** Its run holds the grants of the builtins its entry names, so listing
  `gen` or `format` hands it their write on the project, and the grant flags
  of the command line: `--allow-read=`, `--allow-write=`, `--allow-env=`,
  `--allow-run=` and the rest, which gro's `src/docs/run.md` defines.
- **Grant flags go right after `task`, before the path**:
  `gro task --allow-read=.. src/routes/evidence_check.task.ts`. After the
  path they are a usage error, and no flag of a task's own may start
  `--allow-`. `-A` is refused for a task in the box. Name the home directory
  `$HOME`, never `~`. The Node gro takes
  the same flags with a warning that they confine nothing, so one command
  line serves both, and a repo's `CLAUDE.md` records the line each task
  needs.
- **Write a directory a flag grants through a handle opened on it**,
  `await fs.open_dir(import.meta.dirname)`. `fs.project` and the handles
  made from it don't carry a narrower directory's grant: they write under a
  grant on the project's root, `--allow-write=.` or the write a listed `gen`
  or `format` brings.
- **A refusal fails the run even when the code catches it**: a read, write,
  environment variable, or program the run wasn't granted. A `try`/`catch`
  probe is not a fallback there.
- **What only the Node gro has also fails the run**: a `node:` import, a host
  module the binary doesn't have (`net.ts` and `watch.ts` among them; the
  table is in gro's `src/docs/host_modules.md`), and the context's
  `svelte_config` and `graph`. A task that needs one stays unlisted.
- **List a task once it runs green on the binary.** Code that tests
  `typeof process` or `typeof fetch` takes its other branch there without
  failing, so a task written for Node can do less and still exit `0`.

## Args

`Args` is a fuz_schema schema, exported with its inferred type under the same
name. `--help` is generated from it.

- **`s.object`**, so an unknown flag is refused.
- **`meta(entry, {description, aliases})`** gives the help text and the short
  flags (`-n`).
- **A flag that can be left out is `s.with_default`, `s.with_default_fn`, or
  `s.optional`.** An entry with none of them is required. Don't wrap a
  default in `s.optional`: a missing key then stays missing and the default
  never applies.
- **Positionals** are `_: s.with_default_fn(s.array(s.string), () => [])`:
  an array or object default is a `with_default_fn`, and an integer is
  `s.pipe(s.number, s.safe_integer)` (./fuz-schema.md has why).
- **An opt-out boolean is a `--no-*` pair**:
  `typecheck: s.with_default(s.boolean, true)` beside
  `'no-typecheck': s.with_default(s.boolean, false)`. Help shows only the
  `no-` entry.
- gro parses with `args_parse` from `@fuzdev/fuz_util/args.ts`, which expands
  aliases and syncs the `no-` pairs. A CLI outside gro uses the same call:
  `args_parse(argv_parse(argv), schema)`. `s.parse_or_throw(Args, value)`
  does neither, which is fine for a test passing canonical keys.

## Context

`run` receives `task_args`, `config`, `log`, `timings`, `invoke_task`, `gro`
(the running Gro's version and directory), the forwarded sections as
`implicit_rest_args` and `raw_rest_args` (§Forwarding args), and
`svelte_config` and `graph`, which load on first use and only on the Node
gro. A task reaches the filesystem and child processes by importing gro's
host modules itself (see ./dependency-injection.md §Roots for keeping that
testable). A host module's error says only `kind: target` in its `message`,
with the OS's detail in its `cause`: to show one to a person, print it with
`format_error_detail` from `@fuzdev/gro/error_detail.ts`, not
`to_error_message`.

**`invoke_task(name_or_path, args?, {config?, implicit_rest_args?})`**
follows the CLI's rule: an input with a `/` or a `.task.ts` suffix is a path
from the project root, anything else a builtin.

- **Invoke, don't import and call.** `other_task.run(ctx)` skips the logging,
  the forwarded args, and the error handling.
- **A failed invoked task has already logged its error.** It rejects with a
  `ReportedError` carrying the original as `cause`, so the invoker reports only
  that it failed.
- **An invoked task shares its invoker's `timings` and module graph**, so a
  `config` passed to it doesn't change what the graph watches; `log` is a
  child of the invoker's.
- **Literal names and args are type-checked** against gro's builtins out of
  the box. A project types its own tasks with a genfile whose output augments
  the registry, keyed by each task's root-relative path:

  ```typescript
  // src/gro_tasks.gen.ts
  import { gen_task_registry } from '@fuzdev/gro/task_registry.ts';
  import { fs } from '@fuzdev/gro/fs.ts';
  import { create_fs_paths } from '@fuzdev/gro/fs_paths.ts';

  export const gen = gen_task_registry(create_fs_paths(fs));
  ```

  A task without an exported `Args` accepts anything, so export the schema.
  `gro dev` regenerates the registry when a task is added or changed, not
  when one is deleted: run `gro gen` after removing a task.

## Forwarding args

A `--` section forwards to a tool that some task in the run calls, at any
depth. The first word after each `--` names the tool:
`gro check --lint -- vitest --run foo -- eslint --max-warnings -1`.

- **An outside tool gets its section verbatim**, and a forwarded flag
  replaces the same flag the task passes itself.
- **A gro task is `-- gro test --coverage`**, or by path
  `-- gro task src/lib/foo.task.ts --a`. Forwarded args beat the args passed
  to `invoke_task`.
- **`gro test -- --watch` is special to `gro test` invoked directly.** Any
  other builtin but `gro run` refuses a section starting with a flag, which
  it would drop:
  `gro check -- --watch` is refused, so write `gro check -- vitest --watch`,
  and `gro publish -- --dry` is refused, so write `gro publish --dry`. A
  project task's sections are never refused: it reads what it likes.
- **`gro run <path> …rest`** runs a TS file like `node` does. Everything after
  the path reaches the script, a `--` included, and gro exits with the
  script's code. A flag before the path is an error, other than `--help` and
  the grant flags, which on the binary are the script's grants as they are a
  listed task's (§On gro's binary).

## Errors

| Throw           | Stack | Message logged | Use when                              |
| --------------- | ----- | -------------- | ------------------------------------- |
| an `Error`      | yes   | yes            | something unexpected                  |
| `TaskError`     | no    | yes            | a known failure the message explains  |
| `ReportedError` | no    | no             | already reported; just exit non-zero  |

The CLI exits `1`, or the `exit_code` of a `TaskError` thrown by the task it
invoked (`new TaskError(message, {exit_code})`, 1 to 255).

**Match a caught one with `is_task_error` and `is_reported_error`**, from
`@fuzdev/gro/task_error.ts`, never `instanceof`, which misses an error from
another copy of Gro, such as a project's install beside the binary's.

## The config and genfiles

`gro.config.ts` loads for every command of Gro's but `gro run` (and the bare
`gro` and `gro -v`, which the binary answers natively), and a genfile runs
under `gro gen` and `gro check`. On gro's binary both run inside the run's
box, under the same refusals as a listed task (§On gro's binary): a `node:`
import fails to load, so the whole command fails. A `.json` module loads
when imported `with { type: 'json' }`. Reach the filesystem and environment
through gro's host modules, which behave the same on the Node gro:

- **Files**: `import { fs } from '@fuzdev/gro/fs.ts'`. Paths in the project go
  through `fs.project`: `mkdir(path, {recursive: true})`, `copy`,
  `remove(path, {recursive: true, missing_ok: true})`, `read`,
  `read_text_if_exists`, `write`, and `read_text_sync` in a genfile that reads
  synchronously. Build paths with template strings or the `posix_*` helpers
  of `@fuzdev/fuz_util/path.ts`, not `node:path`.
- **A sibling checkout** (`../fuz`) is outside the project: test for it with
  `fs.real_path`, which follows a symlink anywhere, and treat `not_found` as
  absent:

  ```typescript
  import { is_fs_error } from '@fuzdev/gro/fs_error.ts';

  const sibling_exists = async (name: string): Promise<boolean> => {
  	try {
  		await fs.real_path(`${fs.project.path}/../${name}`);
  		return true;
  	} catch (error) {
  		if (is_fs_error(error, 'not_found')) return false;
  		throw error;
  	}
  };
  ```

- **Environment**: `env.get(name)` from `@fuzdev/gro/env.ts`, not
  `process.env`. On the binary only a granted name reads, where an unset one
  is `undefined`; any other name throws `not_granted`.
- **Read the environment, and anything outside the project, only inside a
  plugin hook or a `build_cache_config` function**, never in code that runs
  at load time: the config's top level (an object-form `build_cache_config`
  included) runs on every command, and the box refuses what it wasn't
  granted even when the code catches the error. Plugins run under `gro dev`
  and `gro build`, which the binary leaves to the Node gro, and a
  `build_cache_config` function runs only in a build, once per build.
- **Hashes**: `@fuzdev/gro/blake3.ts` for a new digest; `hash_sha512` from
  `@fuzdev/fuz_util/hash.ts` (Web Crypto) in a plugin hook for a format a
  consumer fixes, such as a `sha512sum` file.
- **Float output a check compares**: the binary's `Math.tan`, `log`, `exp`
  and the like are correctly rounded and Node's can differ in the last bit,
  so a genfile shouldn't round a computed value near a boundary
  (`Math.ceil(span * (1000 / span))` can give 1001): emit the exact value.
