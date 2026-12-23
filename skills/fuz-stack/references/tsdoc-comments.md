---
description: TSDoc — what earns a line, what to cut, where other text goes, keeping comments true, tag forms, links, components
---

# TSDoc Comments

A doc comment is for the caller. It is read on the API docs (extracted by
`svelte-docinfo`, rendered through mdz), in an editor hover, and by everyone
who opens the file, agents included.

To revise or review comments that exist, read ./tsdoc-review.md too.

## What earns a line

**The test for a line: what would a caller get wrong without it?** If
nothing, cut it.

**Say what the signature can't.** The name and the types are already read.
What they leave out:

- **Units, ranges, and formats**: milliseconds, an absolute path, a path
  relative to what.
- **Every outcome, and what brings it**: what a `null`, `false`, or empty result means,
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

`/** */` or `//`: a top-level declaration, a member, and a named inner function, one
held in a `const` included, take `/** */`, exported or not, so a hover shows it. A local
value, a row of a constant table, a value in a component's instance script (`let`,
`$state`, and `$derived` too), and a note about a line or a group take `//`.

```typescript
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
 * name, a line for each with both versions. A missing version reads `none`.
 */
```

A function with several outcomes lists them, each with what brings it:

```typescript
/**
 * The first `service` value of the query: `undefined` without the key, `''` for an
 * empty value, and an error when the query doesn't decode.
 */
```

## What to cut

A true line still costs a read, and has to be kept true. Cut:

- **A comment that only expands the name**: "Request headers." on `headers`, "Options
  for" and the function's name on its options type, `@param id - the id`. Leave the
  symbol bare, unless a test in the repo requires a comment. A bare export among
  commented ones is fine, and so is a `@param` for one parameter and none for the rest,
  unless one before it is destructured (./tsdoc-review.md §Lost without a warning).
- **A fact said twice**, such as a second paragraph that retells the summary, or a `//`
  in the body that retells a doc comment, the function's own or that of a symbol the
  line uses. A short label on a branch stays, and so does a `//` that marks a race or an
  order at its line. Each kind has one place:
  - the result, and what `null` or empty means: the summary, or `@returns` when
    it doesn't fit there
  - an error: `@throws`
  - a field's default: `@default`
  - a surprising mutation: `@mutates`. One that the name or the summary tells ("Delete
    every expired session") takes no tag, and a cascade or side column that neither
    tells does
  - a constraint on one argument: `@param`
- **A contract away from its owner.** What a type means goes on the type, not on each
  function that takes it, and a phrase several symbols share is defined once.
  `@throws Error if the INSERT returns no row` belongs on `assert_row`, not on each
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
  (`query_scope_lock_shared`)." Copies of the reasoning drift apart.
- **A bug in this code told as its behavior.** Fix it, or tell the user. Until it's
  fixed, mention it only where a caller would hit it with no error or warning, or a
  misleading one, on the function they call: what happens today, and the workaround if
  there is one. On an internal helper, or a row of a table, it is a `// TODO`: at the
  line, or below the doc comment when it is about the whole symbol. One that starts in a
  helper and reaches a caller silently gets both. A sentence that the bug makes false is
  narrowed to what holds. A security hole goes in no comment: tell the maintainer
  privately, and don't claim the safety it breaks. A misconfiguration that fails closed
  is an ordinary bug. When you can't tell a bug from a design, ask.
- **One of a schema and its type of the same name.** They take one comment, on
  either: when both have one, the API docs drop the schema's.
- **A pointer from a public comment to a private name**, an unexported symbol or a
  `#member`: a consumer and the docs can't follow it. State the fact there, or only the
  case a caller needs when the private symbol holds a long rule.

Three things look like repeats and stay:

- **A clause where a hover would mislead.** It shows one symbol, without its type's
  comment or its sibling's. Where a caller would misuse this one for not knowing a fact
  told there, give the fact a clause and name the owner: "Not clamped to sRGB
  (`RgbUnit`)." This is the test for a rule or a parameter that siblings share: it is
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
  `render_contrast_css`"), which is what stops an edit to one alone. That is for the
  editor, so it goes last. A twin in another public repo is named by its crate or
  package and file, as text (`fuz_auth/src/migrations.rs`), and a module whose content
  mostly has one says so once: after that, only a symbol whose twin has another name, or
  that has none, says so.

## How to write it

- **The first sentence says what the thing is**, and makes sense in a hover or
  an index with nothing beside it: "The cache directory, relative to the project
  root", not "Relative to the project root". That holds for an option's field
  too. Only a plain data field, a `@param`, and a list item can lean on their name.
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
  comment, whose `@module` needs its own.

## Where other text goes

| Text | Home |
| --- | --- |
| What a caller needs to call it right | the doc comment |
| Why this line is written this way | a `//` comment at the line |
| What a reader needs before the first symbol | the module comment |
| A design: alternatives, a threat model | a page in the repo's docs, linked from the module comment; the module comment itself in a repo whose `CLAUDE.md` keeps designs there |
| A grammar, protocol, or schema documented elsewhere | a link to it |
| The derivation behind a figure | the test or the docs, or a `//` comment at the value when neither has it; the doc comment keeps the conclusion |
| How to fix a failure | the error's message |
| A rule the type can state | the type, and then no comment |
| Help and reference text that ships: a flag, a field, an action | the `description` of the schema or the action spec, and a task's `summary`, not repeated in a doc comment. A spec whose `description` says it all is left bare. Otherwise its comment names the action, then gives only what the `description` leaves out |
| Who calls it, which tests hold it | nowhere: both go stale. "Call the intent, not this" is a rule for the caller, and stays |
| Status, plans, history | a `// TODO`, a changeset, the commit |

- **Non-obvious semantics go on the symbol, not in a `CLAUDE.md`.** Wire
  shapes, invariants, and failure modes are visible during the edit there. A
  `CLAUDE.md` entry is a one-line pointer.
- **A module comment says what the module is for, how its pieces fit, and
  the invariant across them**, in a screen at most unless the repo keeps
  designs there. Its first sentence lets a reader decide whether to open the
  file. A module with nothing to say first has none.

### Exported test suites

The comment on a suite an app mounts (`describe_*`) is for the author mounting it: what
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
  `@throws … when`, and standing alone ("Reports a, b, and c"). Look in the body for a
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
  `@throws`: callers branch on a tag that says it throws where the body returns `null`.
- **A `description` and a `//` are held to all of this.** A `description` is often the only
  text a field or an action has.

## Tags

| Tag | Form |
| --- | --- |
| `@param` | `@param name - description`, only for what the name and type don't say; `@param options.field - …` for a property |
| `@returns` | not `@return`; only for what the type doesn't say |
| `@throws` | `@throws ErrorType description`, the type first even when it is `Error`, bare or backticked, in braces when it isn't one word: `@throws {Failure<Reason>} when …`. One tag for each type, its causes together. Prose instead when the type can be anything, such as what a callback threw |
| `@mutates` | `@mutates target - description`, for a mutation a reader wouldn't guess, naming the columns, the cascade, or the side channel (stack-specific) |
| `@example` | a fenced code block, the common case first, with `// =>` comments for results |
| `@default` | on an interface field or component prop, as a bare expression without backticks: `@default 'repos'`. A short phrase when no expression says it, naming the other field when the default depends on one |
| `@see` | the reference first, then prose (§Links) |
| `@cssprop` | `@cssprop --name - description`, in a component's doc comment |
| `@internal` | not stable API; stays documented. On a module comment it covers every export: don't repeat it on each |
| `@nodocs` | removed from docs and from the flat-namespace check (stack-specific) |
| `@module` | on its own line, required: a file header without it isn't a module comment. A module comment keeps prose, `@example`, `@see`, `@deprecated`, `@since`, and `@internal`, and no other tag |

- **`@nodocs` is for exports the docs shouldn't list**: plumbing exported only
  because modules import by path, and the `task`, `Args`, and `gen` exports. Never
  put it on a symbol consumers import (the skill's `SKILL.md` §Flat namespace). To
  leave a module out, use the analyzer's `exclude` patterns.
- **No `@typeParam`**, which is dropped, as is any unknown tag: describe a type
  parameter in the prose.
- **An `@` after a space starts a tag, even mid-sentence, in a code span, or in an
  `@example` fence**, and the text after it is lost. One right after a backtick,
  quote, or paren is safe. In a module or `@component` comment only a line-leading `@` does.
- **On an overloaded `function`, symbol-level tags go on the first overload signature**, and
  `@param` and `@returns` on each.
- **A `const` typed with call signatures, accessors, destructured parameters, and prop
  unions** each lose a
  comment in the wrong place without a warning: ./tsdoc-review.md §Lost without a
  warning.

After editing comments, run `node_modules/.bin/svelte-docinfo -o /dev/null` where
the repo installs it, and read the output, since it exits 0 with warnings.

## Links

**Backtick every identifier, module path, and type name.** On an API docs
page a backticked name that matches a declaration, a module, or a
declaration's field (`Name.field`, `Name.method()`) becomes a link, and
anything else stays code (see ./mdz.md). A miss is silent. A function is its bare
name: `foo`, not `foo()`.

- **A code span stays on one line.** One that runs onto the next shows as plain text
  on the docs, and so does one in double backticks. Name a backtick in words.
- **A module is its `src/lib`-relative path with the source extension**:
  `actions/action_rpc.ts`. A `./` prefix, a `.js` extension, a `src/lib/`
  prefix, or the bare filename of a nested module all miss.
- **No `{@link}`**: in prose its braces show as text. A URL is written bare, or as a
  markdown link when it needs text.
- **A `@see` opens with its reference**: a backticked name, a URL, or a
  markdown link, then prose.

  ```typescript
  /** @see `actions/action_rpc.ts` for the JSON-RPC dispatcher */
  ```
- **A page in the repo's docs is its backticked path from the repo root**,
  with the section outside the backticks: `docs/security.md` §Body size
  limiting.
- **Never point outside the repo**: credit outside work in prose or with a URL
  (see ./path-references.md §Other repos).

## Components

A component documents itself in an HTML comment that starts with
`@component`, with its `@cssprop` lines, and documents a prop inline in the
`$props()` type.

```svelte
<!--
@component

A native `<dialog>` opened with `showModal()`.

@cssprop --backdrop_color - color of the overlay behind the content
-->
<script lang="ts">
	const {
		dismissable = true
	}: {
		/** Whether a press outside the content closes the dialog. Escape closes it regardless. */
		dismissable?: boolean;
	} = $props();
</script>
```

Don't put a component's doc in the script: with `@module` it documents the module and
the component has none, and above the imports it is dropped. A `/** */` on a `const` or
`let` above `$props()` is read as the component's, one that holds a function included:
comment it with `//`, or move it below. In a repo whose components all use the script
form, a comment pass keeps it: converting them is a change of its own.

What a snippet has to provide, or a callback has to do, goes on its prop. The
component's comment says what the component is, and what it needs around it, such as a
context. It doesn't walk through the markup.
