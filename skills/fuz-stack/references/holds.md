---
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
3. **Written**: a rule in a skill or a `CLAUDE.md`, with its reason.

A rule that can be a type is not left as a census, and one that can be a
census is not left as prose. When a doc states a rule, it says which of the
three holds it.

## The forms

### Type or structure

- **A required field with no default.** A capability flag every backend
  config must state has no default, so adding one fails compilation until
  each config answers (fuz_app's mount flags).
- **A table keyed by a closed set**: a `Record` over the union, a `match`
  with no wildcard. A new member with no entry doesn't compile.
- **An input that can't be forged.** A function takes the request context
  and builds the caller inside, so a caller with more reach than the request
  has can't be expressed (fuz_app's one cell read). A prepared statement
  takes `&'static str`, which a `format!` result can't be.
- **The safe operation is the only one.** A hash type whose `PartialEq`
  compares in constant time (`fuz_crypto`'s `ContentHash`) leaves no
  variable-time compare to reach for.
- **Isolate by crate.** A weakened implementation lives in a test-only
  crate, and an audit of the dependency graph proves it can't reach a shipped
  binary (./rust-patterns.md §Test injection).

How it fails: it reaches only what a type can state, and a cast goes around
it. An optional field whose absence means "any" is the opposite of this form:
write the open case out, so it can be searched for.

### Lint

- **Ban the lenient call** with clippy's `disallowed-methods` and
  `disallowed-types`, each with its reason (./rust-patterns.md §Lints).
- **Suppress with `#[expect(lint, reason = "…")]`**, which warns once its
  lint stops firing, where `#[allow]` stays forever.

How it fails:

- A disallowed path that is misspelled, or names a crate the workspace
  doesn't link, matches nothing and says nothing. Pin the entries with a
  test that has positive controls (fuz's request-reads census).
- A crate's own `clippy.toml` replaces the workspace's, and a crate's own
  `[lints]` table replaces the workspace's whole. A test or an audit holds
  each copy to the original.
- TypeScript lint runs in CI and at publish, not in the default `gro check`,
  so a TS lint rule reports after the commit unless the check is run with
  `--lint`.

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

Exemplars: each `*_COLUMNS` const against the live table (./db-patterns.md);
every module under `testing/` carrying the production guard; every
side-effecting method with a rate class; every suite module registered or
stated standalone; a CI job's package list against the crates that have such
tests (`fuz_audit`'s `test_targets.rs`); the import closure of gro's embedded
modules; each of gro's box promises with a test and a kept fault.

### Byte-equal copy

A table or SQL text that two repos read is one file and a byte-identical
copy, with a compare between them and a census that fails a table with
neither a twin nor a named exemption (./twin-impl.md §Enforcement).

How it fails: the compare needs both checkouts, so it runs where both are,
and that is not either repo's push CI. Each side's own test over its copy
runs on a push; the compare runs with the cross-backend projects. Edit both
copies in one change, and know which run will tell you.

### Generated-file drift

Generated files are committed, and `gro gen --check` fails when one differs
from what its genfile writes (./code-generation.md). It holds the file to the
generator, not the generator to the truth: read a regenerated diff for what
it now says.

### Doc-held test

A test reads a table, a list, or a sentence off a doc and holds the code to
it both ways: a code path with no row fails, and so does a row with no code
path. fuz_app reads its credential-gate list and its cell verb table from
`docs/security.md`; gro's escape suite quotes the sentence of its docs that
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
(`cargo xtask check-release`, ./rust-spine.md). It runs in the CI of each
workspace that ships a binary.

### Invariant after every test

A check the harness runs when each test finishes, for what no test thought
to assert: the database's invariants, an error logged and not declared, a
stub reached that should not have been (fuz_app's `testing/` library). A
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
