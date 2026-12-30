---
description: Query modules, named-column projections, the schema drift guard, and lock order — TS + Rust
---

# Database Query Patterns

**Applies to**: any module reading or writing Postgres rows: `fuz_app`'s
`*_queries.ts`, the spine crates' `*_queries.rs`, and a consumer's own tables
on either spine. SQL is hand-written by design, with no query builder and no
ORM: strings stay planner-visible, pglet-compatible, and readable across the
TS ↔ Rust twin (see ./twin-impl.md).

## Query module shape

One module per table, or per parent and the table that hangs off it. A new
function is `query_<table>_<verb>` and takes its database handle first
(`deps: QueryDeps` in TS, a client in Rust). A mutation returns the row
where the caller needs it (`null` / `None` for not found), otherwise a
`boolean` or nothing. Some older names are verb-first
(`query_create_invite`); they match across the twins, and a rename moves
both sides.

```ts
const cell_grant_expr = iso8601_timestamp_expr(CELL_GRANT_COLUMNS, ['created_at']);

export const query_cell_grant_get = async (
	deps: QueryDeps,
	grant_id: Uuid
): Promise<CellGrantRow | null> => {
	const row = await deps.db.query_one<CellGrantRow>(
		`SELECT ${columns_sql(CELL_GRANT_COLUMNS, cell_grant_expr(''))}
		 FROM cell_grant WHERE id = $1`,
		[grant_id]
	);
	return row ?? null;
};
```

- **Values are parameterized, never interpolated.** Only column references,
  `$N::type` placeholders, and projection consts are spliced into the text.
  A dynamic identifier (a table name in DDL or `TRUNCATE`, a computed alias)
  passes through `assert_valid_sql_identifier` first.
- **Transactions are the caller's.** A query takes whatever handle it's given
  (pool or transaction) and never opens its own. A query that locks says so
  in its doc: on the pool its lock ends with its statement and orders
  nothing.
- **`INSERT … RETURNING` rows pass through `assert_row(row, context)`** in
  TS: a missing row on an insert is a bug, not a not-found.
- **A unique violation surfaces as Postgres `23505`**
  (`is_pg_unique_violation`). A query a consumer may call maps it to a typed
  error (`InviteDuplicateError`, `InviteCreateError::Duplicate`), and the
  handler maps that to a wire error. The violation has already aborted the
  caller's transaction, so a write that must go on after a repeat is an
  `ON CONFLICT` upsert, not a caught error. A rule, by contrast, belongs in
  the query (§Locks and order).
- **A bulk delete whose rows have a post-commit effect returns their ids**,
  not a count (`query_session_cleanup_expired`): the caller commits, then
  closes the connections of exactly what it deleted. Effects that leave the
  database run after the commit is answered, never inside the transaction.
- **A timestamp leaves SQL already in its wire shape**: every timestamp
  column that reaches the wire projects through `iso8601_timestamp_column`
  (second-precision UTC, the same format literal on both spines), so the two
  serialize one instant to the same bytes with no conversion after the read.
- **A new growing list pages by keyset**, through the spine's `find_page`
  helpers (`db/find_page.ts` ↔ `fuz_db::find_page`) and a server-minted
  cursor, in the find's own order: a timestamp with the id breaking ties, or
  a natural key such as an item's position. An offset shifts when a row lands
  between fetches and costs its depth. The auth finds build the page in the
  query; the cell finds return rows, and their handler asks for one past the
  limit and builds the page. Each spine keeps a census in which every
  `*_find` method names its paging shape, with a reason for any shape but
  the cursor.
- **The SQL runs on PostgreSQL and on pglet**, which the DB tests use by
  default. Spell a construct pglet lacks in the common subset (the find
  cursor's row-value comparison is written out as a bound on the sort key
  and the ties), or give the case a Postgres-only test
  (./testing-patterns.md, ./rust-patterns.md §Testing).

## Named-column projections

Every read, `SELECT` and `RETURNING` alike, projects through the table's
exported column const. Never `SELECT *` or `RETURNING *` in a statement's
final projection; a `*` inside a CTE whose outer select projects through
the const is fine. A census in each spine holds it (`sql_star_census`).

```ts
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
```

Why: with `SELECT *` a dropped column hydrates as `undefined`, and a
`deleted_at === null` filter then rejects every row, a silent outage. A named
projection turns the same drift into a loud `column "…" does not exist` at
first read, and keeps a leftover column off a strict wire schema. A mapper
that narrows the wire earns no exemption: it does nothing for the dropped
column.

The const is a column-name array, exactly the table's column set, in the
same order on both spines. It lives in the table's query module, or in the
table's `*_sql.ts` when two query modules project the table. SQL text is
rendered **at the read site** by the helpers in `db/sql_columns.ts`:

| Helper | Use |
| --- | --- |
| `columns_sql(COLS, expr?)` | single-table reads and `RETURNING` → `a, b, c` |
| `qualify_columns(COLS, 'i', expr?)` | reads that alias the table → `i.a, i.b, i.c` |
| `omit_columns(COLS, 'token_hash')` | a client-safe subset; an unknown name throws, so a typo can't keep the secret column on the wire |
| `iso8601_timestamp_expr(COLS, ['created_at'])` | builds the override that projects the named timestamps as ISO strings, curried by alias: pass `expr('')` to `columns_sql`, `expr('i')` to `qualify_columns`; an unknown name throws |

- **A derived column is appended as an expression** beside the rendered
  const (a correlated `COUNT(*) AS grant_count`), never added to it.
- **One list per table, and every other list derives from it or is checked
  against it.** No qualified copy, no column list typed at a call site. A
  narrowed row (the listing without `token_hash`) is `omit_columns` of the
  const, so the base const's guard covers it and the secret column stays
  off by construction.
- **A purpose row gets a private list.** A deliberately narrow read (the
  `id, username` pair a request context holds, the login lookup's
  `id, username, password_hash`) has its own `<SHAPE>_COLUMNS` beside the
  table const, named the same on both spines. TS types it against the row
  interface (`satisfies ReadonlyArray<keyof AccountRow>`); Rust unit-checks
  it as a subset of the table const (§Rust twin). Scalar reads
  (`RETURNING id`, `SELECT EXISTS(…)`) stay literal.
- **With an `expr` override, a TS read qualifies its `ORDER BY` column**
  (`ORDER BY i.created_at`). The override is aliased back to the column's
  name, and Postgres resolves a bare name against output names first, so it
  would sort on the formatted text, tie every row within a second, and skip
  the index. Rust emits no alias and needs no such rule.
- **A cascade's inner `RETURNING` stays raw** inside `WITH updated AS (…)`:
  the outer select formats the timestamps, and formatting already formatted
  text fails.

## The drift guard

The projection makes a dropped column fail loud. A column added to the DDL
but not to the const would silently vanish from every read, so each const is
asserted against the live schema, both directions, by one registry test:

```ts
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
```

That is fuz_app's own registry, in its test directory
(`src/test/db/column_projections.ts`); a consumer keeps one for its tables.
A registry beats a test per const, which can't see a table that has no
const, though a consumer with a table or two may assert each const with
`assert_columns_match_live`. A table with no row-shaped read is exempted
with its reason, and a table in neither list fails. A live database is the
only truth for a migration chain's end state once migrations append
`ALTER TABLE`s.

The `/ready` deploy gate checks the other side, the deployed database
against the columns the code expects: it answers 503 when a table or column
is missing and passes extra ones, so it catches a database behind its code
and not a const behind its DDL.

A failing drift test says the DDL and the const disagree. Decide which is
right; don't edit the projection to make it pass.

## Rust twin

The same discipline with the same table consts in the same order (the
`CELL_GRANT_COLUMNS` below is the one above), so column order can be diffed
by eye across the spines.

```rust
/// The `cell_grant` table's columns, in projection order.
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
```

- **Signature**:
  `query_<table>_<verb>(client: &(impl GenericClient + ?Sized), …)` returning
  `Result<Row, E>` or `Result<Option<Row>, E>`. `E` is the driver error, or
  the crate's `thiserror` type where the crate has one.
- **JSON text binds to a `jsonb` column as `$N::text::jsonb`.** Under a bare
  `$N::jsonb` Postgres infers a `jsonb` parameter, and the driver refuses
  the `String` at run time.
- **`fuz_db::qualify_columns(&COLS, alias, expr)` always qualifies**, so one
  const serves single-table reads and JOINs (pass the table name for a bare
  read or `RETURNING`). There is no `columns_sql`. `expr` overrides single
  columns for a `::text` cast or a timestamp.
- **Timestamps project through
  `iso8601_timestamp_expr(&COLS, &["created_at"], alias)`**, which panics on
  a name outside `COLS` (a misspelled one would silently ship a raw Postgres
  timestamp). A projection that also overrides another column matches on it
  and falls through. Bind the timestamp closure to a local first: it borrows
  the slice literal, and a temporary built inside a `match` arm dies at the
  end of that arm.

  ```rust
  let timestamps = iso8601_timestamp_expr(&CELL_COLUMNS, &["created_at"], alias);
  qualify_columns(&CELL_COLUMNS, alias, |col| match col {
      "data" => Some(format!("{alias}.data::text")),
      _ => timestamps(col),
  })
  ```
- **Decode is positional on the wire and name-checked at compile time**,
  through one decoder per row shape. `fuz_db::col!(COLS, "level")` is a
  `const` lookup: zero runtime cost, an unknown name is a compile error, and
  the decoder follows the const through any insert or reorder. A read with
  extra expressions appends them after the const's columns and indexes from
  `COLS.len()`. Never write a bare integer index against a const-driven
  projection.
- **A narrowed projection is a literal const pinned to its derivation** by a
  unit test, so the decoder can `col!` into it and the base const's guard
  still covers it:
  `assert_eq!(API_TOKEN_CLIENT_COLUMNS.to_vec(), omit_columns(&API_TOKEN_COLUMNS, &["token_hash"]))`.
- **A purpose row's list is unit-checked as a subset** of the table const,
  `fuz_db::columns_not_in(&SHAPE, &TABLE)` returning nothing, so a typo
  fails at `cargo test` and not at the first live read. A single-site join
  whose projection sits beside its decoder stays literal.
- **The drift guard is a crate integration test** (`tests/columns.rs` in the
  spine crates) on a `fuz_testing::fresh_test_db` database like the other
  DB suites:
  `fuz_testing::assert_column_projections(&pool, &[…sets])`. Every live table
  in the migrated chains is a const or a reasoned exemption, and each const
  names exactly its live columns. Each spine crate exports a
  `fuz_db::ColumnProjections` set per migration chain
  (`AUTH_COLUMN_PROJECTIONS`, `CELL_COLUMN_PROJECTIONS`, …); a consumer
  composes `DB_COLUMN_PROJECTIONS` (always: it covers `schema_version`), the
  sets of the chains it migrates, and a set for its own tables. Never copy a
  spine chain's table list into a consumer, so a spine table addition
  reaches every registry through one edit.
- An action handler never commits; the dispatcher does. Code that opens its
  own transaction commits with `fuz_db::commit_checked` (see
  ./rust-spine.md).

## Locks and order

These rules assume READ COMMITTED, where a read after a lock sees what
committed during the wait. Both spines refuse to boot over a database whose
default isolation is anything else. A query named here has the same name on
both spines.

- **A row that carries a credential or authority is inserted under its
  principal's account-row lock, with the re-check.** Mint an API token for a
  signed-in user through `create_capped_api_token`: it takes the lock
  (`query_account_lock_live`), reads the session again, holds the cap, queues
  the evicted tokens' closes and writes the `token_create` row. Mint a session
  through `create_capped_session`, after the caller's own lock
  (`query_account_lock_verified` for a login). Both locks are
  `FOR NO KEY UPDATE`, so two mints of one account take turns and a cap
  never counts stale. Refuse when the account is gone or its hash changed.
  Creating an offer, an invite, or a cell grant to an actor, or assigning a
  role, locks the parties' accounts in one statement
  (`query_account_lock_live_parties`, `FOR SHARE`) and refuses when one it
  needs isn't live in what that returns. A password change and a delete write
  the account row before they revoke, so a mint either waits and is refused
  or commits first and is revoked. The insert's own foreign-key lock is a key
  share, which that write doesn't conflict with, so it orders nothing by
  itself.
- **One class order**: a scope lock, then accounts, then the rows
  that hang off them (credentials, offers, invites), then actors and
  grants, each class in id order. A new transaction that takes rows in
  another order is the next deadlock. Every writer of an account takes its
  row first, a purge too (`query_account_lock_for_purge`, `FOR UPDATE`,
  before it revokes the credentials its cascade would otherwise delete in
  plan order). The last-admin guard locks the admins' account rows and no
  actor or grant row, so a transaction that ends an actor or a grant takes
  the account row first, or the guard's count can miss it. Where the order
  can't exclude a cycle, Postgres ends a transaction (`40P01`), which rolls back
  whole, and both spines answer it 503 with no retry in the server.
- **The scope lock comes before every row.** A write that brings a grant or
  an offer into a scope takes the scope's advisory lock shared
  (`query_scope_lock_shared`) before it reads the scope or locks a row, and
  a teardown takes it exclusive (`query_scope_lock_exclusive`) before it
  touches the scope's row. A write that reads its scope after a teardown
  committed is refused, and a teardown after a write waits for it and then
  ends what it wrote. The teardown waits holding no row a writer needs, so
  the lock adds no cycle.
- **Gate on an unlocked read, lock, then read again in a statement of its
  own.** A caller the first read refuses takes no lock: waiting on a row
  only when it exists would tell a stranger a hidden row exists. The
  re-check under the lock is a second statement, never a subquery of the
  locking `SELECT`, which keeps the snapshot from before the wait and would
  admit a grant revoked during it (`lock_editable_cell`).
- **A member or holder is a live grant.** A read of who holds a role goes
  through `role_grant_live_sql` (in fuz_app's `auth/role_grant_sql.ts` and
  in `fuz_auth`: unrevoked, unexpired, on a live actor and account); a
  hand-rolled `revoked_at IS NULL` lets a tombstoned account's grant count.
  A grant's audit metadata comes from `role_grant_audit_metadata`, so every
  event names the grant the same way.
- **A race test races the spine's own lock order.** The Rust spine exports
  each removal's phases (`account_purge_lock` / `account_purge_cascade`,
  `account_delete_lock` / `_apply`, `role_grant_revoke_lock` / `_apply`), so
  a consumer's test holds a transaction open between them instead of
  copying their statements.
- **A request's role grants are locked last, at its commit.** The role
  snapshot a request was authorized on is read before its transaction, so
  the spine reconfirms it just before the commit
  (`query_role_grant_lock_active`): every grant in the snapshot, `FOR SHARE`,
  in one id-ordered statement, after every lock the handler took.
  `FOR KEY SHARE` wouldn't do, since it admits a revoke, whose write of the
  non-key `revoked_at` takes `FOR NO KEY UPDATE`. Taken at the transaction's
  start instead, the lock deadlocks a revoke, which locks its revokee's
  account row before the grant.
- **Lock several rows of one class in one statement, in id order**
  (`query_account_lock_live_many`). Two transactions that take two rows in
  opposite orders deadlock.
- **Count in a statement after the lock's.** A locking read that waited
  re-reads the rows it locks and joins the others as they were before the
  wait, so a count taken from it can include a grant revoked meanwhile. The
  last-admin guard locks, then counts.
- **A multi-row write locks its rows first, in one id-ordered statement**
  (`WHERE id IN (SELECT id … ORDER BY id FOR UPDATE)`), an `UPDATE` as much
  as a `DELETE`: a bare one walks whatever order the plan picks, a cached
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
- **A cascade's writes count.** A `DELETE` whose foreign keys cascade or
  `SET NULL` into other parents' rows writes those rows in heap order: lock
  their parents first, in the class order. A provenance stamp (who granted,
  who revoked, who updated) carries no foreign key for that reason, and
  keeps a purged actor's id as the audit log does.
- **Take the weakest lock that conflicts with every write the rule guards
  against.** A guard that must order removals takes `FOR NO KEY UPDATE`,
  not `FOR UPDATE`: the foreign-key key share of an insert naming the row
  only adds, and blocking it deadlocks inserts that already hold a lock the
  guard wants next.
- **A cascade's returned rows are ordered** when anything downstream is
  compared across spines (audit rows, notifications). A CTE over
  `UPDATE … RETURNING` with an ordered outer select does it; unordered, the
  spines' audit logs differ.
- **A rule a caller can reach by calling a query lives in the query**, as a
  typed error (`RoleGrantOfferError::RecipientNotActive`), not only in the
  spine's handler, so a consumer calling the query directly gets it.

Related: ./testing-patterns.md (`describe_db`, `.db.test.ts`, pinning a
lock), ./rust-spine.md, ./twin-impl.md.
