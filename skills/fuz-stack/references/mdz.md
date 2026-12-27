---
description: mdz dialect — what parses, authoring traps, the rendering seam, autolinks, preprocessor
---

# mdz — Small and Strict Markdown Dialect

`mdz` (`@fuzdev/mdz`) is a small, unambiguous markdown grammar. It renders
**TSDoc prose** on docs sites, **`<Mdz>` content** with embedded Svelte
components, and **text that streams in**, such as LLM output.

**It is a dialect, not a CommonMark or GFM superset.** Ambiguous input stays
literal text. Don't assume a feature because GFM has it.

## What parses

| Feature                | Syntax                                                                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Inline code            | a span between single backticks, on one line                                                                                           |
| Bold / italic / strike | `**bold**`, `_italic_`, `~~strike~~`                                                                                                   |
| Links                  | URLs, `./relative` and `../relative` (autolinked after whitespace or `(`), `[text](url)`                                               |
| Headings               | `#` to `######` at column 0, with a slugified `id`                                                                                     |
| Lists                  | `- item` and `1. item` at column 0; indent nests; block children go on indented lines                                                  |
| Blockquotes            | `> ` on every line; nest with `>>`; a bare `>` is the paragraph break inside a quote                                                   |
| Code blocks            | fenced, optional language; an unclosed fence runs to the end                                                                           |
| Horizontal rule        | `---` alone on a line                                                                                                                  |
| Tables                 | rows with a leading and a trailing pipe, and a `---` delimiter row whose colons set alignment; cells are inline-only                   |
| Components / elements  | `<Alert status="error">…</Alert>`, `<aside class="box">…</aside>`, when registered                                                    |
| Paragraphs             | a blank line separates; a single newline is a soft break                                                                               |

The normative reference is mdz's
[grammar page](https://mdz.fuz.dev/docs/usage/grammar), which ends with a table
of what differs from CommonMark and GFM.

## Authoring traps

- **Emphasis sits at word boundaries, with no space inside.** `**`, `_`,
  and `~~` share one rule: an opener can't follow a letter or digit or
  precede whitespace, a closer can't follow whitespace or precede a letter
  or digit, and the first closer candidate decides. So intraword emphasis
  (`foo**bar**baz`, `**404**s`) and inner-spaced emphasis (`** x **`) stay
  literal, and so does `snake_case`. For the rare intraword case, use a
  registered `<strong>` or `<em>` element. Single `*` and `~` are always
  literal.
- **A boundary `_` can run across a code span** to the next boundary `_`:
  backtick identifiers that begin or end with an underscore.
- **A code span can't cross a line break**, and there are no double-backtick
  spans.
- **A fence's info string is one word, right after the backticks.** With a
  second word (`ts {3}`), or a space before the first, the line isn't a fence,
  and the closing fence opens a block that swallows what follows.
- **A wrapped line that starts with a block marker becomes a block.** When
  hard-wrapping prose, don't let a line begin with `- `, `1. `, `# `, `> `,
  or `---`.
- **A list item's wrapped line is indented.** An unindented line after an
  item ends the list and starts a paragraph.
- **A bare `./x` or `../x` is a link** at the start of a line, after
  whitespace, or directly after a `(`, whose parens stay text. Glued to a
  word, an `=`, or a quote it stays literal (`foo(./x)`, `x=./y`). When a
  path is written bare and when backticked: ./path-references.md.
- **A bare path or URL keeps a `'`, `*`, `_`, or `~` that follows it.**
  `./foo.md's` links to a file ending in `'s`, and a closing `**` or `_`
  directly after the path joins the link (`**see ./foo.md**` leaves the bold
  open). Reword so that another word comes between. Sentence punctuation after
  it is trimmed and is fine.
- **`*` and `+` are not bullets**, and there are no task lists, setext
  headings, reference links, images, or link titles.
- **A backslash escapes nothing** outside a table cell, and an HTML entity
  stays as written. A literal delimiter goes in a code span.
- **A blockquote has no lazy continuation.** A line without `>` ends it.
- **A table row needs both outer pipes.** A header and delimiter that
  disagree on column count stay a paragraph. Inside a cell, inline code
  protects a pipe, and backslash-pipe is the one escape.
- **A tag that fails to parse stays literal, whole.** Attribute values are
  quoted strings or absent (`<input disabled />`). An unquoted value,
  `a={5}`, spaces around `=`, a duplicate name, or a newline inside the open
  tag sends the entire tag to text.
- **An unregistered tag renders a visible placeholder**, not an error. mdz
  ships no default registry.

## Attributes are filtered

- **Elements** keep only `class`, `title`, `lang`, `dir`, `role`, and
  `aria-label`, `aria-hidden`, `aria-describedby`, `aria-labelledby`.
  Anything else is dropped, with a DEV warning naming it.
- **Components receive only the attributes named in their registered
  `props`.** A bare registry entry gets none, and `props: 'all'` passes every
  attribute, as an untyped `string | true`.

mdz does no HTML sanitization beyond this, and only registered tags render, so
registering is the trust decision. For untrusted content name only props the
component treats safely, and leave out `script` and `style`.

## Rendering: plain by default, inject richer

Core renders inline code as `<code>` and blocks as `<pre><code>`. A consumer
injects richer renderers through getter contexts in
`@fuzdev/mdz/mdz_contexts.ts`, set by `MdzRoot` props or by
`mdz_set_context_with_fallback(context, () => value)`:

- `mdz_code_context`: a component for inline code, taking `{reference}`.
  fuz_ui's `DocsLink` fits it.
- `mdz_codeblock_context`: a component taking `{lang, content}`. fuz_code's
  `Code` fits it.
- `mdz_components_context` and `mdz_elements_context`: the registries, each
  component entry a component or `{component, props}`.
- `mdz_base_context`: the base for `./relative` links, also the `base` prop
  on `Mdz`.

Newlines are kept in text nodes and collapse by default. The `whitespace`
prop on `Mdz`, `MdzStream`, and `MdzPrecompiled` sets `pre-line` (every
newline breaks, for chat input) or `pre-wrap`.

## Backticked identifiers become API links

mdz has no syntax for this. On an API docs page fuz_ui injects `DocsLink` as
the inline-code renderer, and `DocsLink` looks the span's text up in the
`Library` in context: a match renders a link (what matches is in
./tsdoc-comments.md §Links), and anything else stays `<code>`. So a
backticked identifier in TSDoc links on the API pages and is inert
everywhere else, a tome page included, unless the page injects `DocsLink`
as `mdz_code_context` itself.

## Static content compiles at build time

`svelte_preprocess_mdz` (`@fuzdev/mdz/svelte_preprocess_mdz.ts`), which every
site that uses mdz lists in its `sveltekit({preprocess})`, compiles an `<Mdz>`
whose `content` is static (a string, a top-level `const`, or a ternary of them)
into `<MdzPrecompiled>` markup. Dynamic content is left for the runtime. **It
doesn't see an enclosing `MdzRoot`**, so mirror its components, elements, and
code renderers in the options: a missing code renderer compiles to plain
`<code>` or `<pre><code>`, and a missing component or element leaves that `Mdz`
to the runtime. Put a relative link's `base` on the `Mdz` itself.

## Sync or streaming

Two parsers share the grammar, and tests hold them to each other.
`mdz_parse(content)` (`@fuzdev/mdz/mdz.ts`, returning `Array<MdzNode>`) and
`Mdz.svelte` take a whole string. `MdzStreamParser` and `MdzStream.svelte` take
append-only chunks, and the parser emits opcodes for a renderer to apply: they
never re-parse, and a correction to what was already emitted is a bounded,
local opcode. Stream only when rendering partial input as it arrives.
