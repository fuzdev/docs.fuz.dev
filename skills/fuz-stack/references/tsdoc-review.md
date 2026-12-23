---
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
  alone is fixed where the words don't change: three lines to one, `//` to `/** */`,
  "Default `x`" to `@default` in a repo that uses the tag.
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

`svelte-docinfo` reports a misplaced tag, an unknown `@param`, and a hidden
implementation comment. It says nothing about these:

- **`@throws` takes its first word as the type when it is capitalized or backticked and
  a space follows.** `@throws When the file is missing` records `When`, and
  `@throws A or B when …` only `A`. `@throws TypeError: when …` and a lone
  `@throws Error` record no type.
- **On a `const` typed with call signatures and set to a function literal, symbol-level tags
  go on the const's own comment** (`@example`, `@throws`, `@see`, and the rest), and `@param`
  and `@returns` on each signature. With a single signature everything goes on the const's
  own.
- **A setter's comment is dropped when its getter has one**, tags included. Say what
  setting does on the getter.
- **A destructured parameter takes the `@param` at its position**, whatever the tag's name,
  and a dotted tag counts as a position too unless its parent is typed `{object}`. So
  `(a, {x}, c)` tagged for `a` and `c` alone puts `c`'s text on both. Tag a later
  parameter only when every one before it is tagged, in order, with the dotted tags last.
- **A prop of a union takes its comment from the first branch that declares it**,
  `button?: never` included: put the comment there too.
- **A prop's destructuring default wins over `@default`** in the docs. The tag is then for
  readers of the source, and has to be kept matching.
- **`@default` is dropped on every top-level declaration but a variable**, and `@nodocs` on
  a member or a prop.
- **An `@example` in an HTML comment can't hold an HTML comment**, whose end would end both.
