---
description: Servers on the Rust spine — run_app shape, the server toolkit, env, actions, realtime, check-release
---

# Rust Spine and Consumer Servers

**Applies to**: the spine crates in the fuz workspace and the servers built
on them (`zzz_server`, `fuz_forge_server`, app servers). The spine is the Rust
twin of `fuz_app`'s TS backend (see ./twin-impl.md). Consumers take it as **path
deps to a sibling checkout of the fuz repo**, with a `pglet` checkout beside
it, which `fuz_testing` path-depends on; nothing is published.

Shape and idiom conventions are in ./rust-patterns.md. This reference is the
exception to conventions-not-inventory: a server author needs the names they
call in one place. Behavior, gate orders, and error cases are each crate's
rustdoc, the source to read before changing a call. A spine signature change
sweeps every consumer and its test targets.

## What a server names

- `fuz_actions` — `ActionSpec`, dispatch, the RPC and WebSocket routers, and
  `server`, the toolkit `run_app` composes
- `fuz_http` — `compose_stack` (the one composition root), `BaseServerEnv`,
  the JSON-RPC envelope, the origin and host gates, the strict request
  readers, shutdown
- `fuz_auth` — credentials, sessions, roles, rate limits, audit
- `fuz_db` — pool, migrations, query helpers, `status`
- `fuz_realtime` — WebSocket and SSE registries
- `fuz_cell` / `fuz_cell_actions`, `fuz_fact` / `fuz_fact_serving` — cells
  and content-addressed bytes, for servers that store them
- `fuz_sys` — logging init, `cli::report_failure`, the OS primitives
- `fuz_testing` (the `testing_*` binary and dev-deps only), `fuz_audit` (the
  xtask only)

## A server's shape

`main` is logging init, swap-point selection, and one call. `run_app` owns the
lifecycle. `build_router` owns composition. Every piece that isn't the
consumer's own domain comes from the toolkit. This is a deployed server
behind a reverse proxy, with `fuz_forge_server` the exemplar; a loopback
daemon differs at the edges (below).

```rust
// main.rs
let invocation = match server_invocation("appd", StartCommand::Implicit) {
    Ok(invocation) => invocation,
    Err(exit) => return exit, // --help → stdout, 0; anything unknown → usage, 2
};
let _log_guard = fuz_sys::logging::init_non_blocking_stdout("info");
if invocation == ServerInvocation::DbStatus {
    return fuz_db::status::run_db_status_cli(&app_migration_namespaces()).await;
}
match run_app(RunAppOptions {
    spine: SpineRunOptions::production(
        Arc::new(Argon2idHasher::new()),
        // a parameter with no implicit default: every server names its schedule
        AuthCleanupSchedule::DEFAULT,
        DEFAULT_ADDR,
    ),
    extra_action_specs_factory: None,
    final_action_specs_factory: None,
}).await {
    Ok(()) => ExitCode::SUCCESS,
    Err(e) => fuz_sys::cli::report_failure(&e, e.hint(), e.exit_code()),
}

// runtime.rs
pub async fn run_app(options: RunAppOptions) -> Result<(), StartupError> {
    let RunAppOptions { spine, extra_action_specs_factory, final_action_specs_factory } = options;
    let SpineRunOptions { backend, default_addr, drain_timeout } = spine;
    let env = BaseServerEnv::from_process()?;
    let addr = env.bind_addr(default_addr)?;
    let shutdown = fuz_http::shutdown_token();
    let router = match build_router(&env, backend, extra_action_specs_factory, final_action_specs_factory).await? {
        BuiltRouter::BootOnly(router) => router,
        // the backend's auth cleanup rides on the router (its serve duties)
        BuiltRouter::Live { router, .. } => router,
    };
    let extra_upkeep = Vec::new(); // the server's own sweeps, if any
    let options = ServeOptions { server_name: SERVER_NAME, addr, drain_timeout, shutdown, extra_upkeep };
    serve_until_shutdown(router, options).await
}

// router.rs, the body of
// build_router(env, backend_options, extra_action_specs_factory, final_action_specs_factory)
if env.database_url.is_none() {
    return Ok(BuiltRouter::BootOnly(boot_only(env, &APP_BACKEND_SPEC, SERVER_NAME)?));
}
let BootedAppBackend { backend, ready } = create_app_backend(env, &APP_BACKEND_SPEC, backend_options).await?;
let app = App::new(backend); // the consumer's domain state, holding the backend
let backend = &app.backend;
let gate = backend.auth_gate(); // one gate, cloned into every route state
let limits = ActionRateLimits::defaults(backend.rate_limiters); // one budget across RPC, WS, auth
let mut specs = protocol_action_specs();
specs.extend(backend.auth_spec_set(authorize, role_registry));
specs.extend(app_action_specs(&app));
// then the testing binary's seams (its extra specs, then the manifest over the
// whole list), then the compile; a failed compile refuses the boot
let registry = assemble_action_registry(
    specs, backend, || Arc::new(app.clone()),
    extra_action_specs_factory, final_action_specs_factory,
)?;
// refuses a per-method budget the registry can't charge
let dispatch = backend.action_dispatch(gate.clone(), registry, &limits)?;
let group = RouteGroup::new(
    "api",
    probe_router(SERVER_NAME) // `/health` and `/`; `health_router()` when `/` is the app's
        .merge(ready.unwrap_or_default())
        .nest("/api/account", backend.auth_rest_routes(gate.clone()).into_router())
        .nest("/api", rpc_router(dispatch.clone())
            .merge(register_action_ws(backend.ws_route_state(dispatch, WsRoleGate::AnyAccount))))
        .merge(backend.audit_stream_router(gate)?),
    BodyCap::Bytes(DEFAULT_BODY_LIMIT_BYTES),
);
let router = compose_stack([group], fallback_group(), &backend.stack_options());
Ok(BuiltRouter::Live { router, app })
```

**The consumer declares**:

- `AppBackendSpec`, a `const` (or built once at startup and leaked, for a
  server whose cookie name or chain follows its command line or what it
  mounts): session cookie name (`__Host-` prefixed, or the boot refuses),
  `migration_namespaces`,
  `expected_schema_json` (the committed fixture `/ready` compares against,
  regenerated and drift-guarded by a test over
  `fuz_testing::assert_expected_schema_fixture`; a namespace run only when
  mounted commits a fragment instead, guarded by
  `fuz_testing::assert_expected_schema_fragment` and merged at startup with
  `fuz_db::merge_expected_schemas`), `audit_sse`, `browser_gates`
- any env of its own, read beside `BaseServerEnv`
- one function returning its migration chain (a `const fn` when the chain
  is fixed; one taking what's mounted when it isn't), shared by the boot,
  `db-status`, and the schema fixture test so they can't drift. Auth first:
  the other chains reference `actor`.
- `RunAppOptions`, embedding `SpineRunOptions` as `spine` and adding only its
  own seams
- its `App`, its action specs, and its `BuiltRouter` (an enum: the boot-only
  router alone, or the full router with its app)

**The toolkit owns, and a consumer never re-implements**: the boot
(`create_app_backend`; its rustdoc has the order), every route state
(`AppBackend`'s builders), serving and shutdown (`serve_until_shutdown`;
its order is below, under Upkeep), the standard command line (`start`,
`db-status`, `--help`; a server with commands of its own extends it over
`parse_server_invocation`), and the error policy (`StartupError`, whose
`exit_code()` is `2` for what the operator must fix locally and `1`
otherwise).

The server's workspace sets `panic = "unwind"` in its release profile, so
the stack can answer a request panic with a 500 (see ./rust-patterns.md
§Release profile).
`fuz_http::server_env`'s module doc lists the shared env vars and their
rules.

A per-route-state difference is struct-update syntax over a builder's result
(`AccountRouteState { login_fail_floor_ms: 0, ..backend.account_route_state(gate) }`).
A bound the core builds is a `SpineBackendOptions` field set before boot,
never patched onto the built core. A server with no signup passes
`signup: None` in its `AuthRestRoutes`.

**A loopback daemon launched with flags** (zzz) makes the same toolkit calls
and differs around them: it parses its own strict command line, builds its
`AppBackendSpec` and `BaseServerEnv` at runtime from that line (a per-port
cookie name), requires a database (no boot-only mode), and trusts no proxy.

### Two binaries over one `run_app`

The production binary and a `testing_<name>` sibling call the same `run_app`
and differ only in injected options. The sibling is what the TS cross-backend
suite launches.

- Its `main` calls `fuz_testing::testing_server_start`, which answers
  `db-status` or mints the daemon token under the directory an env var
  names. A server that already resolves its own directory (zzz) calls
  `require_daemon_token` on that one instead, so there is one source for the
  path. It then boots on `fuz_testing::testing_spine_run_options` (a fast
  test hasher, limiters disabled, that token, the production cleanup
  schedule), setting what differs with struct-update syntax, and passes an
  `extra_action_specs_factory` that mounts its `_testing_*` actions:
  `testing_standard_specs(backend, reset_state)` first, the backdoors every
  testing server shares, then its own. The reset truncates the server's
  state with `truncate_reset_state` over the spine's exported table lists
  plus the server's own tables.
- `fuz_testing` never enters the production graph: the factory type is
  generic over the consumer's `App` and lives in `fuz_actions`, each consumer
  instantiating it with a one-line alias
  (`pub type ExtraActionSpecsFactory = fuz_actions::ExtraActionSpecsFactory<App>;`).
  The `testing_` prefix and `check-release` keep the binary unshippable.
- The factory returns `Result<Vec<ActionSpec>, StartupError>`, so a test seam
  can refuse the boot.
- `fuz_actions::FinalActionSpecsFactory` is optional, applied last by the
  toolkit's `assemble_action_registry` over the assembled spec list. The
  testing sibling passes `fuz_testing::testing_action_manifest_factory()`,
  which mounts `_testing_action_manifest` over every method mounted before
  it and feeds the rate census and the frontend action-manifest parity
  test.
- In-process router tests build the core with `fuz_testing::test_app_backend`
  (`inert_app_backend` without a database) and send through
  `GatedRouter::send_for_testing` from `fuz_http::TEST_PEER` (`fuz_http`'s
  `test_router_access` feature, dev-deps only). `fuz_testing`'s crate doc
  lists the rest: the censuses, the argv pin, the seeding.
- A `_testing_*` action declares `fuz_testing::TESTING_ACTION_AUTH` (the
  daemon-token credential only) and never re-declares it: that const is the
  one fence on the backdoor surface, whose actions write what the production
  wire never exposes.

## Rules

**Env**

- Read the shared vars through `BaseServerEnv::from_vars(get)`
  (`from_process()` in `run_app`), so tests inject a map. A consumer with
  vars of its own keeps them in its own struct beside the base, and its
  `from_process` is
  `fuz_http::EnvLookup::read_process(|get| Self::from_vars(&get))`, which
  refuses a non-UTF-8 value where `std::env::var(k).ok()` would read it as
  unset. No stray `std::env::var` in router code. Test that retired var
  names are no longer read.
- A hand-parsed command line reads `fuz_sys::cli::env_args_utf8()`, never
  `std::env::args`, which panics (exit `101`) on an argument that isn't
  UTF-8.
- **Fail loud, not just closed.** Misconfiguration with a security
  consequence refuses the boot instead of running degraded. Exit `2`: an
  empty origin allowlist, a wildcard origin without
  `FUZ_ALLOW_ORIGIN_WILDCARDS=true`, a malformed trusted-proxy list, missing
  or weak cookie keys, a database not at READ COMMITTED. Exit `1`, as a
  build defect: an action registry that doesn't compile (an empty one would
  answer `method_not_found` to everything).
- Secret-shaped names carry the `SECRET_` prefix on both spines. A
  consumer's booleans parse through `fuz_sys::env::parse_stringbool` (a
  closed set; unknown values error); the spine's wildcard opt-in takes
  exactly `true` or `false`.
- `FUZ_TRUSTED_PROXIES` is required on every spine server, like
  `FUZ_ALLOWED_ORIGINS`, because a default would be wrong silently: too few
  proxies and every client shares the proxy's address in the rate limits
  and the audit log, too many and a client picks its own. `127.0.0.1,::1`
  is a local reverse proxy, and `,` trusts none, the setting for a server
  with no reverse proxy.

**Browser gates**

- `SameSite=Strict` keeps other sites out but not other ports on the same
  host, so a `POST` a browser would send cross-origin with no preflight is
  answered 415. A spine JSON handler (RPC, the auth REST routes) requires
  exactly one well-formed `application/json` `Content-Type` line: a missing
  header, any other type, a repeat, an empty line, or a comma is refused. A
  group whose `POST`s take other bodies sets
  `RouteGroup::refuse_simple_requests`, which refuses a missing, malformed,
  or preflight-free type (`text/plain` and the two form types); a route
  that takes a multipart upload stays outside it and carries its own CSRF
  defense. Both rest on the server answering no CORS preflight: a CORS
  layer that grants cross-origin requests reopens what they close.
- The host gate (DNS rebinding) is on by default: a server answers only to
  loopback names and the hosts its allowlist names, so a deploy lists the
  origin it's served from.
- A loopback daemon lists exact origins. A WebSocket upgrade is a `GET`,
  never preflighted and outside the content-type gate, so the origin
  allowlist is what keeps another local page off it, and
  `http://localhost:*` admits every local page.
- A hand-written route reads its query with `RawQuery` and
  `fuz_http::read_query_pairs` (then `query_first`), and its path params
  with `fuz_http::RouteParams<T>` as its first extractor that can refuse,
  never axum's `Query` or `Path`: those decode leniently and refuse in plain
  text. An undecodable query is `invalid_query_params`, a param
  `invalid_route_params` (./twin-impl.md §Request input). The fuz
  workspace enforces it with clippy's `disallowed-types` and
  `disallowed-methods` (axum's `Path`, `RawPathParams`, `Query` and `Form`,
  `form_urlencoded::parse`, `Url::query_pairs`); a consumer workspace copies
    those entries into its own `clippy.toml` and holds the copy and its
  suppressions with a `fuz_testing::request_reads_census!` test.
- A handler that reads a JSON body takes `fuz_http::InboundBody` as its last
  extractor, where it would take `Bytes`, and its state hands over the
  server's in-flight budget (`FromRef`). The body is charged to the budget
    as it arrives, and a refusal (the budget spent, or too many JSON tokens)
  is carried to the handler, which answers it after its own earlier checks:
  `fuz_http::parse_json_body` takes the body and answers a REST route's
  refusals, and `InboundBody::admit` gives a handler with a shape of its own
  the body or the refusal.


- Route each path in one `RouteGroup`: each group's method router carries
  the 405 fallback, and `compose_stack` panics at boot on a path split
  across two. A server with a static or SPA fallback of its own answers an
  unmatched `/api/` path with `fuz_actions::server::unmatched_route_response`.
- A server's own token verb mints through `fuz_auth::create_capped_api_token`
  and writes its own rows after it in the same transaction. One that mints a
  session takes the account lock first (./db-patterns.md §Locks and order).

**Rate limiters**

- **An attempt whose work awaits is reserved, then settled**: `try_reserve`
  (or `reserve`, which waits a bounded time for a slot held only by attempts
  in flight) before the work, then `record` or `release` by the outcome. A
  `check`, an await, then a `record` lets a concurrent burst past the cap.
  The dispatcher charges a spec's own rate class.
- Build every spine limiter through `RateLimiterMode`
  (`mode.limiter(fuz_auth::DEFAULT_LOGIN_IP_RATE_LIMIT)`), never
  `Some(Arc::new(RateLimiter::new(…)))` with a conditional null. Production
  passes `Enforced` and the testing binary `DisabledForTesting`, so a newly
  wired surface can't stay enforced while the rest are off, and a process
  that nulls a limiter says so at startup.
- A consumer-owned limiter that isn't a spine surface (an upload cap) stays
  live in both modes.

**Upkeep**

- The spine's auth cleanup rides on the router. `SpineBackendOptions`
  carries an `AuthCleanupSchedule` with no implicit default:
  `AuthCleanupSchedule::DEFAULT` in production, `Every` with its own
  `interval` and `audit_retention` for a server with a reason to differ,
  `Off` for a server held to a twin that sweeps nothing, or a test that
  must not sweep. The cleanup also deletes audit rows past
  `audit_retention` (`DEFAULT_AUDIT_RETENTION` unless there's a reason to
  differ), a number of days per outcome, each from 1 through
  `AUDIT_RETENTION_MAX_DAYS`, else the boot refuses.
- A server's own periodic work goes in `ServeOptions::extra_upkeep`: each a
  boxed closure taking the shutdown token and calling
  `fuz_http::spawn_periodic` or a spine sweeper
  (`fuz_fact::spawn_orphan_temp_sweeper` for a server with a disk fact
  store). All upkeep starts after the bind, so migrations have run, and must
  stop on the token: the shutdown joins it within its one bound and aborts
  it past that. `build_router` spawns nothing.
- The router carries what serving it owes: `AppBackend::stack_options`
  sets the backend's `ServeDuties` (the auth cleanup, the connection closer
  and the `BackgroundWrites` tracker), and `serve_until_shutdown` discharges
  them. It binds, spawns the upkeep and serves; then, within one drain
  timeout counted from the token, it closes live connections and drains the
  requests, joins the upkeep, and drains the detached writes. Compose a live
  router only over the backend's options: one over
  `StackOptions::without_backend` is served with no cleanup, no close and no
  drain.
- **The stack clears an invalid session cookie, not a handler**:
  `AppBackend::stack_options` also sets `StackOptions::cookie_clear` from
  the auth gate. Invalid is what the cookie alone shows (unreadable, badly
  signed, expired); one whose session row is gone is left.
- A shutdown that gives up on anything is a failed exit:
  `serve_until_shutdown` returns `StartupError::ShutdownGivenUp` with the
  counts (exit `1`), and prints no `shutdown complete` line.
- Consumer teardown (killing child processes) runs after
  `serve_until_shutdown` returns.

**Actions and the JSON-RPC envelope**

```rust
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct ThingGetParams { id: Uuid }

fn thing_get_spec() -> ActionSpec {
    // `action_handler` gives the unannotated closure its higher-ranked type
    let handler = fuz_actions::action_handler(|params, ctx| {
        Box::pin(async move {
            let ThingGetParams { id } = fuz_http::parse_strict_params(params)?;
            let thing = fuz_db::action_db_call!(ctx, query_thing_get(id))
                .map_err(|e| fuz_http::internal_error_with_source("thing_get", &e))?
                .ok_or_else(|| fuz_http::not_found("thing", None))?;
            fuz_http::serialize_result(thing)
        })
    });
    ActionSpec::read_only(
        "thing_get",
        AuthSpec::account_grain(CredentialGate::Any),
        InputShape::Object,
        handler,
    )
}
```

- Input is a typed `#[derive(Deserialize)]` struct with
  `#[serde(deny_unknown_fields)]`, read by `fuz_http::parse_strict_params`
  (an explicit `null` is refused as a strict schema refuses it;
  `parse_strict_params_allowing_null` names the keys that may be null). No
  `params.get(…).and_then(Value::as_str)` chains.
- Errors come from `fuz_http`'s constructors (`invalid_params`, `not_found`,
  `conflict`, `forbidden`, `validation_error`, `rate_limited`,
  `internal_error`), never a hand-built envelope. The cross-backend tests
  assert the envelope.
- Whenever there is an error value, use
  `internal_error_with_source(context, &e)` or `db_unavailable_with_source`
  (or their flat-REST `*_response_with_source` forms), which log its cause
  chain and SQLSTATE. The label is for the log and never reaches the client;
  a text meant for a person goes through
  `internal_error_with_public_message(message, &e)`. With no error value,
  `internal_error_with_logged_context(context)` logs the label and answers
  the same fixed text. Plain `internal_error(text)` logs nothing and sends
  `text` to the client.
- Codes are `JsonrpcErrorCode` variants, never magic numbers. A consumer's
  own code is one `const` declaring number and HTTP status together,
  `ConsumerErrorCode::new(-32020, StatusCode::BAD_GATEWAY)`, emitted with
  `consumer_error(code, message, data)`. `new` refuses a base-set number, a
  code outside `-32099..=-32000`, and a non-error status, at compile time.
- **The dispatcher owns the transaction.** A spec declared with side effects
  (`ActionSpec::with_side_effects`; `read_only` otherwise) runs in one,
  committed after the handler returns, and a handler never commits. A handler
  reaches the database through `ctx.db`, which is a pooled client or that
  transaction: `fuz_db::action_db_call!(ctx, query_x(…))` runs
  `query_x(client, …)` over whichever it holds (`action_db_call_ctx!` passes
  `&ctx` after the client, for a mutation's audit), and
  `fuz_db::action_db_dispatch!(ctx.db, client => …)` is the general form.
  Effects that leave the database (closing a socket, a notification) queue
  on `post_commit_effects` and run after the commit.
- `ActionSpec::no_db` is for a handler that uses no database: its context
  carries no `db`, and no client is checked out while it runs. Pass `true`
  for its `side_effects` argument when the handler changes anything outside
  the request, which keeps the method off `GET /rpc`.
- **An action's audit row goes through `ctx.audit_emit(client, input)`**,
  which routes it by outcome: a success row is written in the transaction of
  its change, a failure row on the pool, so it survives the rollback.
- Code that opens its own transaction (a hand-written route, a task) commits
  with `fuz_db::commit_checked`, which refuses to commit a transaction a
  swallowed statement error already aborted. That commit also marks the
  request, so a client that drops it past the commit no longer cancels
  what follows (`fuz_db::CommitWatch`). An autocommit write on a pooled
  client, or a commit on a task the request spawns, marks nothing: a
  request write with a tail (a broadcast, a close, an effect, an audit
  row) goes in a transaction committed through `commit_checked`, or keeps
  its tail on the task that commits. Such a route that resolves an acting
  actor calls `fuz_auth::route_helpers::reconfirm_route_role_snapshot` last
  before that commit, as the dispatcher reconfirms an action: a refusal
  writes the `role_snapshot_refused` row on the pool and answers 403
  `role_revoked`.
- Gate reads by the action's `AuthSpec`, not by which transport it arrived
  on.

**Handler context**

- `ActionContext<'a>` is the borrowed per-request seam (its rustdoc lists
  the fields). Thread `signal`, the request's cancellation token, into long
  work. `connection_id` is set on WebSocket and `None` on HTTP.
- A handler whose spec requires an actor takes it with
  `ctx.auth.require_actor()?`: a missing one is a wiring bug, answered
  `internal_error`. Only a handler that admits anonymous or account-grain
  callers reads `ctx.auth.actor()` and branches.
- Handlers capture `Arc<App>`, so the compiled registry can't exist before
  the App. Where the App must hold its registry, the field is a
  `OnceLock<Arc<ActionRegistry>>` set after construction.
- Streaming past the request needs an owned sender, since the borrowed
  `notify` can't move into a `'static` closure: build a boxed
  `Fn(Value) + Send + Sync` that wraps chunks with `fuz_http::notification`
  and routes through `ConnectionRegistry::send_to`, only when the request
  carries a progress token and arrived over WebSocket. Over HTTP the action
  doesn't stream.

**Realtime**

- Admission, close-on-revoke, the per-account connection cap, outbound queue
  budgets, write deadlines, credential-expiry closes, and shutdown closes are
  spine-owned. A consumer mounts `register_action_ws` (or
  `register_action_ws_with_options` to set `ActionWsOptions`:
  `max_message_bytes`, `outbound_queue_bytes`, `receive_timeout`) and the
  audit stream, and writes none of it.
- `required_roles` on the WebSocket is a `WsRoleGate`: `AnyAccount`, or
  `WsRoleGate::only(&[..])`, which doesn't build from an empty list. The
  roles hold for the socket's life: revoking one closes the account's
  sockets on that endpoint.
- A consumer that writes its own WebSocket handler admits through
  `fuz_actions::admit_upgrade`, after every upgrade gate. It registers the
  connection pending, so a revocation can already close it, re-reads the
  credential, the acting actor, and the required roles on an autocommit pool
  client, so it sees every revocation committed before it, and only then
  admits, which is where the per-account cap evicts: a refused request never
  evicts a live socket. A stream of its own runs the same phases over
  `SseRegistry::subscribe_pending`, `fuz_auth::recheck_admission`, and
  `admit`. Admitting in one step leaves a connection on a credential revoked
  during the upgrade.
- Both registries bound what waits to be sent: a WebSocket's sender is built
  with a byte budget (`fuz_realtime::connection_channel`), and a connection
  that falls behind it is closed, never waited on. A long-lived response a
  consumer builds off the registries owes its own outbound bound; the serve
  loop's write-progress deadline still ends it once its client stops reading.
- Close codes are `fuz_realtime`'s `WS_CLOSE_*` constants, whose rustdoc
  says when each is sent; codes and reason strings match `fuz_app`'s. Its
  client schedules no reconnect after 4001 (the credential was revoked or
  expired), 4004 (a newer connection took the account's slot), or 4006 (a
  required role was revoked).

**Migrations and tables**

- Substrate DDL lives in the owning crate (`fuz_auth::AUTH_MIGRATIONS`,
  `fuz_cell::CELL_MIGRATIONS`, `fuz_fact::FACT_MIGRATIONS`). The consumer
  lists them with its own namespace in `AppBackendSpec`, and the boot runs
  them. Namespaces and migration names match the TS twin, so one database
  serves either backend.
- Migration names are descriptive (`full_<domain>_schema`, then named
  appends), never `_vN`.
- **An entry that has run doesn't change; append another.** The runner
  records each entry's checksum, over its raw SQL, comments included, and a
  text that no longer matches refuses the boot. A namespace whose entries are
  edited in place declares `.editable()` and gets a warning instead. The
  spine's own modes are fixed: `fuz_cell` is editable, `fuz_auth` and
  `fuz_facts` aren't.
- **A changed schema regenerates two committed files**: `expected_schema.json`,
  the column names `/ready` checks, and `schema_description.txt`, everything
  else (types, defaults, constraints, indexes, collations), written on
  PostgreSQL and compared by `fuz_testing::assert_schema_description`. A
  spine schema change does this to every consumer.
- Query modules and column projections: ./db-patterns.md.

**Internal routes**

- A loopback-gated internal route checks that the `ConnectInfo<SocketAddr>`
  peer is loopback and a per-resource secret. `X-Forwarded-For` can't fake
  the peer.

## Daemon lifecycle on the client side

A CLI that starts, stops, and probes its daemon models liveness as **one
state enum and one resolver** (`Running(info)`, `Unresponsive(info)`,
`Stopped`, `Stale(info)`), not scattered `pid_alive` and `healthy` booleans.

- The lifecycle splits by transport. `fuzd`'s Unix-socket lifecycle is
  `fuz_daemon`; an HTTP daemon's (a port in `daemon.json`, a `/health` probe)
  stays local to its own CLI and reuses only `fuz_sys` primitives. Don't
  build a transport-generic lifecycle crate for one consumer.
- A pid alone doesn't identify a process. Record what distinguishes this
  boot (start ticks, a boot id) and compare it before signalling.
- An HTTP daemon's lifecycle code never enters the `fuz` / `fuzd` graph.

## check-release

`cargo xtask check-release` audits the dependency graph of every shipped
binary. Each workspace with path deps on fuz crates wraps the shared audit
and never hand-rolls it:

- `fuz_audit::xtask_main()` — a complete single-command xtask in one line
- `run_check_release_cli()` — for an xtask with commands of its own
- `run_check_release_cli_with_rules(&AuditRules)` — extra forbidden crates
  and per-binary forbids, for a workspace with its own trust boundaries (fuz
  forbids `fuz_sign` everywhere and the installer crates in `fuz` / `fuzd`)

It refuses a forbidden crate (`fuz_testing`, `fuz_audit`) declared on a
normal or build edge of any local package outside `testing_*` and
`dev_only`, or reached by a shipped binary's runtime graph walked with every
feature on; a violation of the built-in library layering rules (which crates
a storage or OS leaf must never reach); a `test_*` feature enabled on a
release edge; a crate with no `[lints]`, or whose re-declared tables have
drifted from the workspace's (a dropped lint, a changed level, `unsafe_code`
below `deny`, or a crate-root lift of it); and a file in `tests/` that no
target runs, or a CI PostgreSQL leg whose package list isn't the crates with
DB tests (./rust-patterns.md §Testing). Exit `0` clean, `65` a policy
violation, `69` / `70` a tooling failure. The output lists the subjects it
checked, so a renamed crate shows up instead of passing silently.

- The xtask crate carries `[package.metadata.fuz_audit] dev_only = true`,
  the one setting that can't be inherited from the workspace.
- Grow the layering rules one per real invariant. A rule must account for
  what the subject's legitimate deps pull in, since the walk covers the
  whole runtime graph.
- Why a forbidden capability is a crate and not a feature:
  ./rust-dependencies.md §Isolate by crate.
