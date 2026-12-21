---
description: Vitest patterns — file layout, assertions, DB tests, fixtures, test doubles
---

# Testing Patterns

Tests run on vitest through `gro test`. They live in `src/test/`, mirroring
`src/lib/`, never beside the source. What a test is judged against, and
whether it can fail, is ./test-strategy.md.

## Files

| Pattern                            | Example                                       |
| ---------------------------------- | --------------------------------------------- |
| `{module}.test.ts`                 | `mdz.test.ts`                                 |
| `{module}.{aspect}.test.ts`        | `csp.base.test.ts`, `csp.security.test.ts`    |
| `{module}.svelte.{aspect}.test.ts` | `contextmenu_state.svelte.activation.test.ts` |
| `{module}.fixtures.test.ts`        | `svelte_preprocess_mdz.fixtures.test.ts`      |
| `{module}.db.test.ts`              | `account_queries.db.test.ts`                  |
| `{module}.integration.db.test.ts`  | `invite_signup.integration.db.test.ts`        |
| `{module}.cross.test.ts`           | a test against a spawned backend              |

The module name matches the source file, `.svelte.` included. Two suffixes
select a vitest project, `.db` and `.cross`, so they go last. The others only
describe the file.

What isn't a test file:

```
src/test/
├── test_helpers.ts              # shared helpers
├── domain_test_helpers.ts       # helpers for one domain
├── domain_test_aspect.ts        # a shared suite factory
└── fixtures/
    └── feature_name/
        ├── case_name/
        │   ├── input.{ext}
        │   └── expected.json    # generated, never hand-edited
        ├── feature_name_test_helpers.ts
        └── update.task.ts       # regenerates this feature's expected files
```

## Structure

- `describe` blocks and `test()`, not `it()`.
- **A repo's test setup turns the logger off, so a run's output is the
  tests'.** fuz_util's `log.ts` reads no environment, so a logger nothing
  configured prints at `'debug'` in dev, which a vitest run is. A setup
  module calls `configure_log_level('off')` from `@fuzdev/fuz_util/log.ts`
  at its top level (`src/test/log_off.ts` in fuz_app and fuz_forge), and
  `vite.config.ts` lists it in `setupFiles`: the `unit` and `db` projects'
  where the config has projects. The call sets the process-wide default,
  which every `Logger` with no `level` of its own or an ancestor's follows,
  one made before the call included.
- **A test that asserts on log output passes its own logger and leaves the
  default off**: a `Logger` built with a `level` and a recording `console`
  (`new Logger('x', {level: 'info', console})`), which the default doesn't
  reach, or `create_mock_logger()` (§Assertions). A test whose code
  configures the default itself, as a root's `configure_log_from_env` does,
  sets `'off'` back after. Off hides nothing from fuz_app's logged-error
  gate (`testing/logged_errors.ts`) where a repo installs it: an error
  logged at any level fails its test unless the test declared it with
  `expect_logged_error` or `allow_logged_error`.
- **Table tests use labeled tuples**, with `null` for a missing input. A case
  with its own extra assertions stays a standalone test.

  ```typescript
  const cases: Array<[label: string, initial: string | null, key: string, expected: string]> = [
  	['updates existing', 'KEY="old"', 'KEY', 'KEY="new"'],
  	['creates if missing', null, 'KEY', 'KEY="new"']
  ];
  test.each(cases)('%s', async (_label, initial, key, expected) => { ... });
  ```

- **A behavior shared by several implementations is a suite factory**: a
  module exporting `create_shared_*_tests(Component, name, options)` that
  wraps `describe`, with each test file a thin call. fuz_ui's contextmenu
  suite runs the same factories over two root components. fuz_app ships its
  factories as library exports (`describe_*` in `testing/`), so a consumer
  inherits whole categories of coverage by passing its route specs.
- **A gated suite never passes by skipping**, as in Rust
  (./rust-patterns.md §Testing). When a suite needs a host tool, skip its
  cases where the tool is absent and add one sentinel test that fails naming
  each missing tool unless an explicit `*_ALLOW_NO_<NAME>=1` accepts it. A
  database server or a sibling binary a leg needs is a host tool too: a leg
  that drops out when its variable is unset reads as green wherever the
  variable goes missing. A capability-gated cross-backend skip is declared
  in `expected_skips` instead, which fails on one nobody listed
  (§Cross-backend tests).

## Assertions

- **`assert` from vitest, not `expect`, because it narrows.**
  `assert(x instanceof Error)` narrows `x`; `expect(x).toBeInstanceOf(Error)`
  doesn't. `assert.ok(value)` is the guard for `T | undefined`, and
  `assert.ok(result.ok)` narrows a `Result`. Where the value is known, say
  so: `assert.strictEqual`, `assert.deepEqual`, `assert.include`.
- **A spy's calls are asserted on `spy.mock.calls`**, with `assert.deepEqual`
  or `assert.strictEqual`. Many of gro's tests use `expect` and its
  `toHaveBeenCalledWith`; that is gro's local style, not the model.
- **Custom helpers are `assert_*`.**
- **`assert.throws` takes a constructor, a string, or a RegExp, never a
  predicate.** An arrow function fails with "errorLike is not a constructor".
  To inspect a thrown error, catch it and put `assert.fail` after the block,
  not inside the `try` where the catch would swallow it:

  ```typescript
  try {
  	fn();
  } catch (e) {
  	assert(e instanceof Error);
  	assert.include(e.message, 'expected substring');
  	return;
  }
  assert.fail('Expected error');
  ```

- **For a rejection, `assert_rejects`** from `@fuzdev/fuz_util/testing.ts`
  does that for you and returns the `Error`:

  ```typescript
  const err = await assert_rejects(() => local_repos_load({ ... }), /Failed to pull/);
  assert.include(err.message, 'repo-a');
  ```

  The same module has `create_mock_logger()` and
  `assert_property(obj, key, value)`, which narrows a discriminated union by
  any discriminator.

## Database tests

**Any test that opens a `Db` is named `.db.test.ts`.** Vitest `projects`
split the suite: unit tests run in parallel, and the `db` project runs every
DB file in one worker so they share a database instance.

```typescript
// vite.config.ts, the db project (fuz_forge)
{
	extends: true,
	test: {
		name: 'db',
		include: ['src/test/**/*.db.test.ts'],
		isolate: false,
		fileParallelism: false,
		sequence: { groupOrder: 2 }
	}
},
```

The unit project excludes `*.db.test.ts` and `*.cross.test.ts`.

- **fuz_app owns the fixtures**: the factories in
  `@fuzdev/fuz_app/testing/db.ts` and `create_describe_db` in
  `testing/describe_db.ts`. A consumer writes `src/test/db_fixture.ts`,
  which builds `describe_db` from one or more factories and the tables to
  truncate between tests:

  ```typescript
  // the shape of a db_fixture.ts
  const init_schema = async (db: Db): Promise<void> => {
  	await run_migrations(db, [AUTH_MIGRATION_NS]);
  };
  const default_factory = create_default_db_factory(init_schema);
  const pg_factory = create_pg_factory(init_schema, process.env[FUZ_TEST_POSTGRES_URL_ENV], {
  	suite: 'my_app',
  });
  export const describe_db = create_describe_db(
  	[default_factory, pg_factory],
  	auth_integration_truncate_tables
  );
  ```

  ```typescript
  describe_db('account queries', (get_db) => {
  	test('create returns an account with generated uuid', async () => {
  		const account = await query_create_account({ db: get_db() }, { username: 'alice', password_hash: 'hash123' });
  		assert.ok(account.id);
  	});
  });
  ```

- **Which engines is the consumer's choice.** The default factory is an
  in-memory Postgres (install `@fuzdev/pglet-wasm` as a devDependency);
  `create_pg_factory` runs the same suites on a real server when
  `FUZ_TEST_POSTGRES_URL` is set, the variable the Rust spine's `fuz_testing`
  reads too. It names a server and a role with `CREATEDB`: each `create()`
  gets a `fuz_testing_<suite>_…` database of its own, dropped on `close()`,
  and a killed run's leftovers are dropped by that prefix. fuz_app and
  fuz_forge run both, CI setting the variable, since PostgreSQL is the
  engine their production backends use.
- **A factory hands each `create()` an empty schema**, so `init_schema` only
  migrates, and `describe_db` truncates the listed tables between tests.
  Don't write drop or teardown logic.
- **`isolate: false` shares module state between DB files.** Don't `vi.mock`
  in a `.db.test.ts`.
- **A DB test with the wrong name should fail, not pass slowly.** The unit
  project's `setupFiles` entry should call fuz_app's
  `install_unit_db_guard()`, whose default factory's `create()` rejects,
  naming the fix. It runs before any test module builds a factory.
- **`.integration.db.test.ts`** drives a whole app in process: fuz_app's
  `create_test_app` builds the server with middleware, routes, and a
  database, and returns the app with helpers that mint session and bearer
  headers.

## Cross-backend tests

**`.cross.test.ts` runs against a spawned backend**, in its own vitest
projects behind `FUZ_TEST_CROSS_BACKEND=1` so the default run doesn't need
the binaries. Keep the suffix for that: mdz has an in-process test under the
same name, which a project split would drop. The suites and their harness
are fuz_app's (its `src/lib/testing/CLAUDE.md`); how TS and Rust twins are
held together is in ./twin-impl.md. Wire them one way:

- `src/test/cross_backend/<repo>_backend_config.ts`, the backend configs,
  each on a port no other repo binds, and `global_setup.ts`, a
  `create_cross_backend_global_setup` call (`cargo_binaries` for a Rust
  backend);
- in `vite.config.ts`, `make_cross_backend_project` per backend, behind
  `cross_backend_enabled()`;
- test files reading the backend with `inject_backend_handle`, and one
  `spine_suites.cross.test.ts` calling `describe_spine_cross_suites` with
  its `expected_skips`;
- an `npm run test:cross` script.

## Tests that pin a change

- **Probe the unchanged system first.** A regression test is seen failing,
  or the race seen losing, against the code before the fix. A test written
  after the fix may pass for the wrong reason.
- **A negative case proves its credential live before killing it**: log in
  and make one authorized call, then change the password or delete the
  account, then assert the refusal. Otherwise a broken fixture reads as a
  refusal.
- **A lock is pinned by playing the other transaction.** Hold one at a gate
  (a latched hasher, a held commit), run the other to completion or into
  the wait, release, and assert the final state (rows, status). The order
  comes from the gate, never from a sleep.
- **An absence is asserted after a signal, never after a sleep alone.** "It
  wasn't handled" checked after a fixed wait passes when the event is merely
  late. Follow the thing that must not happen with one that must (a later
  message the server answers, a marker the code writes when it is done),
  wait for that, then assert the first left no trace. Older suites that
  settle on a timer are not the model.
- **What only real Postgres can show is said so in the test's doc**: lock
  waits, deadlocks and row order need a second connection, which the
  in-memory drivers don't have. Those cases run under `create_pg_factory`
  or the Rust suites' `postgres-only` tests, both under
  `FUZ_TEST_POSTGRES_URL`, and the module doc names which half is which.

## Fixture tests

Parsers, analyzers, and transformers test against a directory per case: an
input file and a generated `expected.json`. mdz is the exemplar.
svelte-docinfo uses the same mechanism under its own camelCase and
kebab-case names, which are not the shape to copy.

**Never write or edit `expected.json` by hand.** Add the input and run the
feature's update task, which regenerates every expected file and writes only
what changed:

```typescript
// mdz src/test/fixtures/mdz/update.task.ts, the task's `run`
run: async ({ log }) => {
	await run_update_task(
		{
			fixtures_dir: await fs.open_dir(import.meta.dirname),
			input_extension: '.mdz',
			process: (input) => mdz_parse(input)
		},
		log
	);
}
```

- **Run it with a write on that one directory**:
  `gro task --allow-write=src/test/fixtures/mdz src/test/fixtures/mdz/update.task.ts`.
  The task is listed in `gro.policy.json`, so gro runs it itself, writing
  through the handle the task opens on its own directory
  (./task-patterns.md §The policy file and grants).
- **Review the diff of the expected files as you would review code**: it is
  the assertion.
- **The test loads every fixture and asserts each in one loop**, with the
  fixture's name in the failure message.
- `run_update_task` and the loader are the repo's own, in its
  `test_helpers.ts`, and take the directory as a handle; helpers for one
  fixture category live inside that fixture's directory.

## Test doubles

**Inject, don't module-mock.** Code takes its side effects as a `deps`
parameter and a test passes plain objects. The interfaces and the shapes of
fakes are in ./dependency-injection.md §Testing.

`vi.mock` is what remains where code has no seam, and a new use is a signal
to add one:

- **gro's task and plugin tests mock gro's own host modules**
  (`#lib/spawn.ts`, `#lib/fs.ts`) through shared mock modules, because the
  builtins that declare no grants (`build`, `deploy`, `publish`) import those
  modules directly, and many of gro's internal modules too. A new root avoids
  this by keeping its body in an exported function that takes deps (see
  ./dependency-injection.md §Roots), as gro's `check` does: its `run` is one
  call to `run_check` over deps picked from its `host`.
- **fuz_app's bearer-auth test helpers mock the auth query modules**, which
  the middleware calls by name. The `vi.mock` calls sit in the shipped
  `testing/middleware.ts` and are hoisted, so a test file that imports it,
  directly or through `testing/adversarial_headers.ts`, gets those modules
  mocked for the whole file: keep such a suite in a file of its own.
- Some UI tests mock `svelte`, `$app/state`, or `$app/navigation`, and a
  test of a `DEV`-only branch mocks `esm-env`: a framework module and a
  build-time flag have no parameter to pass.

**A module mock is the better pattern as a tripwire**, for a module the test
must never reach. A test that drives a root whose imports are its wiring by
design (a CLI's main loading its commands) mocks a module that must not load
to throw when it does, so a setup that silently fails fails the test instead
of running the real thing. gro's closure differential runs its CLI over every
enumerated command line with each command's body replaced by a recorder, and
mocks the bodies of the commands holding no grants (`publish`, `deploy`) to
throw on load, since for those the replacement is otherwise the only barrier.
A mock that supplies behavior the code under test relies on is still the
missing seam above.

Helpers local to a repo go in `src/test/test_helpers.ts`; a library whose
consumers need its fakes exports them from `src/lib` (fuz_app's `testing/`,
`runtime/mock.ts`). A frontend state class gets fuz_app's `create_stub_api`,
which throws naming any method the test didn't stub, and a stubbed refusal
rejects with `rpc_error(reason)`; a client that opens sockets runs for real
over `install_mock_websocket`.

## DOM tests

`// @vitest-environment jsdom` above the imports. jsdom has no
`ResizeObserver` or `IntersectionObserver`, so stub them before the component
mounts:

```typescript
class ResizeObserverMock { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn(); }
vi.stubGlobal('ResizeObserver', ResizeObserverMock);
```

jsdom also normalizes CSS values: `setProperty('top', '0')` reads back
`'0px'`.

## Placeholder values

A stand-in domain is a `*.fuz.dev` subdomain: `a.fuz.dev` and `b.fuz.dev` for
any two domains, `cdn.fuz.dev` and `untrusted-cdn.fuz.dev` for a scenario,
`source${i}.fuz.dev` for a generated set. A real third-party domain is fine
when the test documents an integration with that vendor. This is the form for
new tests. fuz_ui and fuz_repos follow it; most other suites use
`example.com`.
