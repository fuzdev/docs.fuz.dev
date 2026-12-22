---
description: TSDoc — what earns a line, what to cut, where other text goes, keeping comments true, tag forms, links, the traps that fail silently
---

# TSDoc Comments

A doc comment is for the caller. It is read on the API docs (extracted by
`svelte-docinfo`, rendered through mdz), in an editor hover, and by everyone
who opens the file, agents included.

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
closes a race, a check that fails closed.

**An unexported symbol, or a tuned constant, is read by whoever edits it**, so
the test there is what an editor would get wrong: what else has to change with
it, what breaks if the value moves, and why it holds. A value in data, such as a
theme's, gets a comment when the result rests on it in a way an edit could break.

**`/** */` or `//`**: a top-level declaration, a member, and a named inner function
take `/** */`, exported or not, so a hover shows it. Convert a `//` one. A local, a row
of a constant table, a `const` in a component's script, and a note about a line or a
group take `//`.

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

## What to cut

A true line still costs a read, and has to be kept true. Cut:

- **A comment that only expands the name**: "Request headers." on `headers`,
  "Options for" and the function's name on its options type,
  `@param id - the id`. Leave the symbol bare, unless a test in the repo requires a
  comment.
- **A fact said twice**, such as a second paragraph that retells the summary, or a `//`
  in the body that retells the doc comment.
  Each kind has one place:
  - the result, and what `null` or empty means: the summary, or `@returns` when
    it doesn't fit there
  - an error the caller handles: `@throws`
  - a field's default: `@default`
  - a surprising mutation: `@mutates`
  - a constraint on one argument: `@param`
- **A contract away from its owner.** What a type means goes on the type, not on
  each function that takes it, and a phrase several symbols share is defined once.
  `@throws Error if the INSERT returns no row` belongs on `assert_row`, not on each
  query that calls it, and an error any call could raise (the driver's syntax errors)
  belongs nowhere. A module comment doesn't describe its exports one by one, nor a
  class comment its methods.
- **A catalog of edge cases, or of refusals.** A rule with many exceptions is stated
  by the symbol that implements it: elsewhere give the case a caller needs and name
  that symbol. When each bad input throws a message naming the problem, one sentence
  says that they throw. Spell out a failure that is silent, or that a caller has to
  handle.
- **A protocol told by each function in it.** A lock order, a handshake, or a state
  machine is explained once, on the function that enforces it or in the module comment.
  Each other function says its own step, what breaks if it moves, and names the owner:
  "Locks the scope before any offer. The other order can deadlock with a scope teardown
  (`query_scope_lock_shared`)." Copies of the reasoning drift apart.
- **A bug in this code told as its behavior.** Fix it, or tell the user. Until it's
  fixed, mention it only where a caller would hit it with no error or warning, on the
  function they call: what happens today, and the workaround if there is one. On an
  internal helper it is a `// TODO`. A security hole goes in no comment: tell the
  maintainer privately, and don't claim the safety it breaks.
- **One of a schema and its type of the same name.** They take one comment, on
  either: when both have one, the API docs drop the schema's.

Two things look like repeats and stay:

- **An option's contract goes on the field**, since a hover there doesn't show the
  comment of the field's type. An alias one field uses is left bare. One that several
  share holds the common part, and each field says what it does there and names it.
- **Paired implementations name each other**, on both sides ("the numeric twin
  of `render_contrast_css`"), which is what stops an edit to one alone.

## How to write it

- **The first sentence says what the thing is**, and makes sense in a hover or
  an index with nothing beside it: "The cache directory, relative to the project
  root", not "Relative to the project root". That holds for an option's field
  too. Only a plain data field, a `@param`, and a list item can lean on their name.
- **A long comment goes in order of need**: what it does, what the caller must do, the
  edges, then why. An obligation starts its own paragraph or tag. Past about fifteen
  lines, ask what belongs elsewhere: a design, a catalog, another function's contract.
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
| Help and reference text that ships: a flag, a field, an action | the `description` of the schema or the action spec, and a task's `summary`, not repeated in a doc comment |
| Who calls it, which tests hold it | nowhere: both go stale |
| Status, plans, history | a `// TODO`, a changeset, the commit |

- **Non-obvious semantics go on the symbol, not in a `CLAUDE.md`.** Wire
  shapes, invariants, and failure modes are visible during the edit there. A
  `CLAUDE.md` entry is a one-line pointer.
- **A module comment says what the module is for, how its pieces fit, and
  the invariant across them**, in a screen at most unless the repo keeps
  designs there. Its first sentence lets
  a reader decide whether to open the file. A module with nothing to say
  first has none.

## Keeping it true

**A wrong doc comment is worse than a missing one**: readers trust it. When a
signature changes, reread the comment of every symbol touched. Start with
`@throws`: callers branch on a tag that says it throws where the body returns `null`.

A rewrite is a new set of claims, and the common way to add a false one is to
shorten a true one.

- **A `description` is held to all of this too.** It is often the only text a field or an
  action has.
- **Read the body first**, and check each claim that stays: an old comment is no
  evidence that it is true. Run what reading doesn't settle, and compute a figure
  or a range.
- **"Every", "any", "only", "never", "safe", and "once" as a count are checked at the
  extremes.**
  When one fails there, cut the claim, or qualify it if a reader needs it.
- **Merging cases is where it goes wrong.** Recheck every case the new sentence
  covers, and keep an exception as its own sentence.
- **A list of exceptions claims to be whole.** After "unless", "except", or "only
  when", look in the body for a case it misses. If there is one, state the rule the
  cases share, or mark them as examples ("such as").
- **An example's output is pasted from a run**, unless it varies by run. An example in
  the prose ("`keyof A` prints its keys", "pass `'1'` instead") is a claim too: run it, as
  the case that comes to mind is often the exception.
- **"The same as the twin" is a claim about two bodies.** Read the other one too, at the
  edges: an empty value, a length's unit, a malformed input, a failure. Name the twin,
  and state a difference only if a reader needs it.
- **Widening is a new claim**: a dropped "usually" or "when bundled", an added cause
  or consequence.
- **Move before deleting.** A reason with no other copy goes to its home in the
  table above, or stays. An edge case with no other copy stays only if a caller would
  get something wrong without it.
- **Search for what points at the text you cut**: another comment's "see
  `css_plugin_options.ts`" now leads nowhere.

## Tags

| Tag | Form |
| --- | --- |
| `@param` | `@param name - description`, only for what the name and type don't say; `@param options.field - …` for a property |
| `@returns` | not `@return`; only for what the type doesn't say |
| `@throws` | `@throws ErrorType description`, the type first even when it is `Error`, bare or backticked, in braces when it isn't one word: `@throws {Failure<Reason>} when …` |
| `@mutates` | `@mutates target - description`, for a mutation a reader wouldn't guess (stack-specific) |
| `@example` | a fenced code block, the common case first, with `// =>` comments for results |
| `@default` | on an interface field or component prop, as a bare expression: `@default 'repos'`. The docs print it as code, so backticks would show. A short phrase when no expression says it |
| `@see` | the reference first, then prose (§Links) |
| `@cssprop` | `@cssprop --name - description`, in a component's doc comment |
| `@internal` | not stable API; stays documented. On a module comment it covers every export: don't repeat it on each |
| `@nodocs` | removed from docs and from the flat-namespace check (stack-specific) |
| `@module` | on its own line, required: a file header without it isn't a module comment |

- **`@mutates` names the columns, the cascade, the side channel.**

  ```typescript
  /** @mutates `permit_offer` siblings - stamps `superseded_at` on the tuple's other pending offers */
  ```

  On a class, `add`, `remove`, and `set` mutate by design and need no tag.
- **`@nodocs` is for exports the docs shouldn't list**: plumbing exported
  only because modules import by path, and the `task`, `Args`, and `gen`
  exports. Never put it on a symbol consumers import (the skill's `SKILL.md`
  §Flat namespace). It works on top-level declarations and export statements
  only. To leave a module out, use the analyzer's `exclude` patterns.
- **On an overloaded `function`, symbol-level tags go on the first overload
  signature** (`@example`, `@throws`, `@see`, and the rest). `@param` and
  `@returns` are per signature, and a comment on the implementation is hidden.
  On a `const` typed with call signatures and set to a function literal, symbol-level
  tags go on the const's own comment. With a single signature everything does: what is
  inside the type is lost silently.
- **A module comment keeps prose, `@example`, `@see`, `@deprecated`,
  `@since`, and `@internal`**, and no other tag.

After editing comments, run `node_modules/.bin/svelte-docinfo -o /dev/null` where
the repo installs it, and read the output, since it exits 0 with warnings. **It says
nothing about these**:

- **An `@` after whitespace starts a tag, even mid-sentence, in a code span in the
  prose, or in an `@example` fence**, and the text after it is lost. One right after a
  backtick, quote, or paren is safe (`@returns`, `'@scope/x'`), and one after a space is
  not (`npm i @scope/x`, `// @ts-expect-error`). In a module or `@component` comment only
  a line-leading `@` does this.
- **A code span that runs onto the next line shows as plain text on the docs**, backticks
  included, and so does one in double backticks. Break the line before the span, and name
  a backtick in words.
- **A destructured parameter takes the `@param` at its position**, whatever the tag's
  name, and a dotted tag counts as a position too unless its parent is typed
  `{object}`. So `(a, {x}, c)` tagged for `a` and `c` alone puts `c`'s text on both. Tag a
  later parameter only when every one before it is tagged, in order, with the dotted
  tags last. Other parameters match by name.
- **`@throws` takes its first word as the type.** `@throws if the file is missing`
  records `if`, and a lone `@throws Error` records none.
- **A setter's comment is dropped when its getter has one**, tags included. Say what
  setting does on the getter, and leave the setter bare.
- **An unknown tag is dropped**, `@typeParam` among them: describe a type
  parameter in the prose.
- **`@default` is dropped on every top-level declaration but a variable**, and `@nodocs`
  on a member or a prop.

## Links

**Backtick every identifier, module path, and type name.** On an API docs
page a backticked name that matches a declaration, a module, or a
declaration's field (`Name.field`, `Name.method()`) becomes a link, and
anything else stays code (see ./mdz.md). A miss is silent. A function is its bare
name: `foo`, not `foo()`.

- **A module is its `src/lib`-relative path with the source extension**:
  `actions/action_rpc.ts`. A `./` prefix, a `.js` extension, a `src/lib/`
  prefix, or the bare filename of a nested module all miss.
- **No `{@link}`**: in prose its braces show as text. A URL is written bare, or as a
  markdown link when it needs text:
  `[svelte-docinfo](https://github.com/fuzdev/svelte-docinfo)`.
- **A `@see` opens with its reference**: a backticked name, a URL, or a
  markdown link, then prose. The renderer backticks the first word of any
  other `@see`.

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

Don't put a component's doc in the script instead: with `@module` it documents the module
and the component has none, and above the imports it is dropped. Neither warns. A JSDoc on
a `const` above `$props()` is read as the component's, so comment one with `//`. And an
`@example` in an HTML comment can't hold an HTML comment, whose end would end both.

An obvious prop needs no comment. When the props are a union, a prop takes its comment
from the first branch that declares it, `button?: never` included: put the comment there
too. For a prop with a destructuring default,
the generated docs show the code's default and ignore the tag, so a
`@default` beside it is for readers of the source and must be kept matching.
