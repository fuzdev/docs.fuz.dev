---
description: TSDoc — what earns a line, what to cut, where other text goes, tag forms, links, the traps that fail silently
---

# TSDoc Comments

A doc comment is for the caller. It is read on the project's API docs
(extracted by `svelte-docinfo`, rendered through mdz), in an editor hover,
and by every person and agent that opens the file. Doc comments are a large
share of the source, so each line is paid for on every read, and each claim
in one has to be kept true.

## What earns a line

**The test for a line: what would a caller get wrong without it?** If
nothing, cut it.

**Say what the signature can't.** The name and the types are already read.
What they leave out:

- **Units, ranges, and formats**: milliseconds, an absolute path, a path
  relative to what.
- **What an empty, `null`, or `false` result means.**
- **The edges**: empty input, a missing file, a duplicate.
- **Order**: sorted by what, stable or not.
- **What it assumes or costs**: inside a transaction, called once, a query
  per row.
- **A mutation or side effect the name doesn't announce.**
- **The algorithm, by name**, so a reader can look it up ("Kahn's algorithm,
  with alphabetical order within a tier for determinism").
- **The one reason behind a constant's value.**

Then the why that changes how it is called or edited: an ordering that
closes a race, a check that fails closed. Length is earned by what a caller
can get wrong, not by how hard the code was to write.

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
 * The packages whose installed version changed between two snapshots, as
 * `name 5.1.0 → 5.2.0` lines sorted by name. A package absent from a
 * snapshot reads `none`.
 */
```

The tags repeated the names, a sample shows the format the sentence
described, and the one thing a caller had to learn was missing.

## What to cut

A true line still costs. Cut:

- **A comment that only expands the name**: "Request headers." on `headers`,
  "Options for" and the function's name on its options type,
  `@param id - the id`. Leave the symbol bare.
- **A fact said twice.** Prose or a tag, not both: a paragraph on what it
  refuses and a `@throws` that says so again, a second paragraph that retells
  the summary, a `@returns` that names the return type.
- **A contract away from its owner.** What a type means goes on the type,
  not on each function that takes it. `@throws Error if the INSERT returns
  no row` belongs on `assert_row`, not on each query that calls it, and an
  error any call could raise (the driver's syntax errors) belongs nowhere. A
  module comment doesn't describe its exports one by one.

**One claim to a sentence.** Short is not the goal: a sentence that chains
four facts with "so", "and", and a dash reads slower than four sentences. A
format is shown with a sample or an `@example`, not described. A comment that
fits on one line is written on one line.

## Where other text goes

| Text | Home |
| --- | --- |
| What a caller needs to call it right | the doc comment |
| Why this line is written this way | a `//` comment at the line |
| What a reader needs before the first symbol | the module comment |
| A design: alternatives, a threat model, a protocol | a page in the repo's docs, linked from the module comment |
| A grammar, protocol, or schema documented elsewhere | a link to it |
| The derivation behind a figure | the test or the docs; the comment keeps the conclusion |
| How to fix a failure | the error's message |
| Who calls it, which tests hold it | nowhere: both go stale |
| Status, plans, history | a `// TODO`, a changeset, the commit |

- **Non-obvious semantics go on the symbol, not in a `CLAUDE.md`.** Wire
  shapes, invariants, and failure modes are visible during the edit there. A
  `CLAUDE.md` entry is a one-line pointer.
- **A module comment says what the module is for, how its pieces fit, and
  the invariant across them**, in a screen at most. Its first sentence lets
  a reader decide whether to open the file. A module with nothing to say
  first has none.

## Tags

| Tag | Form |
| --- | --- |
| `@param` | `@param name - description`, only for what the name and type don't say; `@param options.field - …` for a property |
| `@returns` | not `@return`; only for what the type doesn't say |
| `@throws` | `@throws ErrorType description`, the type first even when it is `Error` |
| `@mutates` | `@mutates target - description`, for a mutation a reader wouldn't guess (stack-specific) |
| `@example` | a fenced code block, the common case first, with `// =>` comments for results |
| `@default` | on an interface field or component prop |
| `@see` | the reference first, then prose (§Links) |
| `@cssprop` | `@cssprop --name - description`, in a component's doc comment |
| `@internal` | not stable API; stays documented, and says who uses it |
| `@nodocs` | removed from docs and from the flat-namespace check (stack-specific) |
| `@module` | marks a module comment |

Each of these fails without an error:

- **`@param` tags match by position.** TS names a destructured parameter
  `__0`, so its tag takes its position and any name (`@param options - …`,
  then `@param options.field - …`). Dotted tags count as positions, so tags
  out of parameter order, or a dotted tag for an earlier parameter, give a
  parameter the wrong tag or none.
- **`@throws` reads its first word as the type**, bare or backticked, and
  needs a description after it. `@throws if the file is missing` records `if`
  as the type, and a lone `@throws Error` records none. A hyphen after the
  type is fine. A type that isn't one word takes braces:
  `@throws {Failure<Reason>} when …`.
- **An unknown tag is dropped**, `@typeParam` among them: describe a type
  parameter in the prose.
- **On an overloaded function, symbol-level tags go on the first overload
  signature.** `@example`, `@throws`, `@see`, and the rest are discarded on
  any other, and a comment on the implementation signature is hidden.
  `@param` and `@returns` are per signature.
- **A module comment keeps prose, `@example`, `@see`, `@deprecated`,
  `@since`, and `@internal`.** Declaration tags in it are dropped, `@nodocs`
  included: leave a module out with the analyzer's `exclude` patterns.
- **`@nodocs` works on top-level declarations and export statements**, not
  on a member or a prop, and **`@default` is dropped on a top-level
  function.**

The analyzer warns on a misplaced tag, a hidden implementation comment, a
`@param` that names no parameter, and a `@cssprop` the component never reads.
After editing comments, `npx svelte-docinfo -o /dev/null` prints each warning
with its file and line.

- **`@mutates` names the columns, the cascade, the side channel.**

  ```typescript
  /** @mutates `permit_offer` siblings - stamps `superseded_at` on every other pending offer for the tuple */
  ```

  On a class, `add`, `remove`, and `set` mutate by design and need no tag.
  Tag the surprising ones: a query-shaped method that reorders (`LruMap.get`),
  a setter that also invalidates caches, a `spawn` that also records the
  child.
- **`@nodocs` is for exports the docs shouldn't list**: plumbing exported
  only because modules import by path, and the `task`, `Args`, and `gen`
  exports every task and genfile shares. Never put it on a symbol consumers
  import, since it also leaves the flat-namespace check: rename one side of
  a collision.

## Links

**Backtick every identifier, module path, and type name.** On an API docs
page a backticked name that matches a declaration, a module, or a
declaration's field (`Name.field`, `Name.method()`) becomes a link, and
anything else stays code (see ./mdz.md). A miss is silent.

- **A module is its `src/lib`-relative path with the source extension**:
  `actions/action_rpc.ts`. A `./` prefix, a `.js` extension, a `src/lib/`
  prefix, or the bare filename of a nested module all miss. A top-level
  module is its filename.
- **No `{@link}`**: its braces show as text. A URL is written bare, or as a
  markdown link when it needs text:
  `[svelte-docinfo](https://github.com/fuzdev/svelte-docinfo)`.
- **A `@see` opens with its reference**: a backticked name, a URL, or a
  markdown link, then prose. The renderer backticks the first word of any
  other `@see`.

  ```typescript
  /** @see `actions/action_rpc.ts` for the JSON-RPC dispatcher */
  ```
- **An `@` after whitespace starts a tag, even mid-sentence**, in a
  declaration's comment (in a module comment only a line-leading `@` does).
  Backtick a tag name wherever it appears in prose or in link text.
- **A page in the repo's docs is its backticked path from the repo root**,
  with the section outside the backticks: `docs/security.md` §Body size
  limiting.
- **Never point outside the repo.** Published API docs stand alone, so a
  `../other-repo` path is dead: credit outside work in prose or with a URL
  (see ./path-references.md §Other repos).

## Components

A component documents itself in an HTML comment that starts with
`@component`, with its `@cssprop` lines, and documents a prop inline in the
`$props()` type:

```svelte
<script lang="ts">
	const {
		dismissable = true
	}: {
		/**
		 * Whether clicking outside the content (see `content_selector`) closes the
		 * dialog. `Escape` closes it regardless of this.
		 * @default true
		 */
		dismissable?: boolean;
	} = $props();
</script>
```

An obvious prop needs no comment. For a prop with a destructuring default,
the generated docs show the code's default and ignore the tag, so a
`@default` beside it is for readers of the source and must be kept matching.

## Drift

**A wrong doc comment is worse than a missing one**: readers trust it. Each
`@throws`, `@mutates`, field list, and named module is a claim to keep true,
which is the reason to write few. When a signature changes, reread the
comment of every symbol touched. What goes stale:

- **`@throws` against the return shape**: the tag says it throws and the body
  returns `null` on that path, or the reverse. Callers branch on this.
- **Parameters reordered**, which the analyzer can't see. A rename it warns
  on.
- **A field list**: a returned type that grew fields, a `@mutates` naming
  fields the body no longer writes.
- **A name that moved**: a thrown class that was replaced, a `@see` to a
  module that was renamed.
