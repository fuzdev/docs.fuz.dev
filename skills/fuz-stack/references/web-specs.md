---
description: The language and web specs the stack checks itself against (ECMAScript, test262, HTML, DOM, CSS drafts, webref, wpt), which one answers which question, how fresh to trust it, and the stable anchors to search each by
---

# Web Specs

tsv and svelte-docinfo check their behavior against the specs, so a claim
about what JS, HTML, or CSS does cites the spec text, not memory.
This is the index: which spec answers which question, how far to trust a
copy, and how to find a definition by its anchors rather than line numbers.

In the fuz workspace each is a shallow clone beside the repos, listed in the
workspace's repo registry; elsewhere, clone the upstream. They're upstream
clones, not forks: notes about a spec belong here, not in a commit on a copy
of it.

## Freshness

- **Check a clone's age before resting a claim on it**:
  `git -C ../<dir> log -1 --format=%cd`. A copy months behind can predate
  the change that settles the question.
- **Editor's drafts lead; published versions lag.** A CSS or Houdini
  editor's draft can reverse what the published level says: css-text-decor-4
  publishes `text-decoration-skip-self` as `none | objects`, inherited, and
  its editor's draft defines it as `auto | skip-all | … | no-skip`, not
  inherited (§`text-decoration-skip-self-property`; webref's `tr/css/` and
  `ed/css/` extracts hold the two side by side). When the two disagree, say
  which one a claim follows. What browsers ship is a third answer no spec
  gives alone; wpt is the nearest evidence, and an unverified claim says so.
- **webref is a crawl**, as of its clone's last update: `ed/` from editor's
  drafts, `tr/` from published versions. It's best for structured lookups
  (every descriptor of an at-rule, every member of an interface) and weaker
  than the spec's own prose, which holds the rules an extract drops: when a
  descriptor is required, what makes a rule invalid.
- **A pinned clone is a corpus**, frozen at the commit a gate measured (in
  the fuz workspace, test262 and wpt for tsv). It answers what the gate
  measured, not what the spec says today.

## Index

| Question | Clone | Upstream |
| --- | --- | --- |
| JS semantics, grammar, early errors | ecma262 | tc39/ecma262 |
| Must a JS parser accept or reject this | test262 | tc39/test262 |
| HTML elements, attributes, parsing, content models | html | whatwg/html |
| DOM trees, nodes, events | dom | whatwg/dom |
| CSS properties, at-rules, values, selectors | csswg-drafts | w3c/csswg-drafts |
| `@property`, Typed OM, paint and layout worklets | css-houdini-drafts | w3c/css-houdini-drafts |
| Structured extracts of the web specs (CSS, IDL, definitions) | webref | w3c/webref |
| CSS as browsers test it, and a corpus of real CSS | wpt (its `css/` only) | web-platform-tests/wpt |

## ECMAScript (ecma262)

- The whole spec is one ecmarkup file, `spec.html`.
- Sections are `<emu-clause id="sec-…">`: search the id
  (`sec-function-definitions`) or the heading text, not the whole tag,
  which can carry more attributes (`oldids`). An abstract operation's clause
  carries `type="abstract operation"`
  (`<emu-clause id="sec-stringindexof" type="abstract operation">`), and call
  sites write its name.
- Algorithms are `<emu-alg>` blocks and grammar is `<emu-grammar>`; a
  construct's early errors sit in a clause titled
  `Static Semantics: Early Errors`. Annex B, the web-compatibility additions,
  is `sec-additional-ecmascript-features-for-web-browsers`.

## test262

- Tests live under `test/`: `language/` (syntax and semantics),
  `built-ins/`, `annexB/`, `intl402/`, and `staging/` (not yet reviewed).
- Each test's YAML frontmatter says how to run it: `flags` (`module`,
  `onlyStrict`, `noStrict`, `raw`), `negative` (a `phase` and an error
  `type`; `phase: parse` means the source must be rejected), `includes`
  (helpers from `harness/`), and `features` (names from `features.txt`).
  `INTERPRETING.md` is the authority on every key.
- A parser oracle reads `negative` with `phase: parse` as must-reject and
  everything else as must-accept, under the goal `flags` gives.

## HTML (html)

- One file, `source`, in the WHATWG's own markup.
- An element's definition is a `<dfn element>` (`<dfn element><code>a</code></dfn>`);
  attributes and concepts go by their `data-x` key (`data-x="attr-class"`),
  the same key every reference to them uses.
- Search a section by its heading text: most headings carry no `id` in the
  source, and a few write one out (`<h4 id="xml">`).

## DOM (dom)

- One Bikeshed file, `dom.bs`. Sections by the heading's `id`
  (`<h3 id=trees>`), definitions by `<dfn>`.

## CSS (csswg-drafts, css-houdini-drafts)

- One directory per spec and level, the spec in its `Overview.bs`
  (Bikeshed): `css-values-5/Overview.bs`, `css-nesting-1/Overview.bs`.
  Houdini's specs mostly name no level (`css-properties-values-api/Overview.bs`).
- Both are editor's drafts. `git log` on a spec's `Overview.bs` dates a
  change, and its message usually names the CSSWG issue. A shallow clone
  holds only recent history: `git fetch --deepen=<n>` or `--unshallow` before
  concluding a change isn't there.
- A property's definition is a `propdef` table (Name, Value, Initial,
  Applies to, …), an at-rule descriptor's a `descdef` (Name, Value, For,
  Initial), and grammars are `prod` blocks, each a `<pre class=…>` whose
  class is quoted or not by the spec's taste: search the class name, not the
  whole tag. The prose around a table says what the table can't, like
  whether a descriptor is optional.

## webref

- `ed/` (editor's drafts) and `tr/` (published versions) each hold one
  directory per extract, with a file per spec shortname:
  `ed/css/css-properties-values-api.json` gives that spec's `properties`,
  `atrules` (with their `descriptors`), `selectors`, and `values`; `idl/`,
  `dfns/`, `elements/`, `events/`, and `headings/` follow the same pattern.
- `ed/index.json` lists every crawled spec, its URLs, and which extracts it
  has.
- The `@webref/*` npm packages are built from `packages/`; reading the clone
  is the same data, unpackaged.

## wpt

- CSS tests by spec, `css/<spec>/` (`css/css-variables/`). A test links the
  section it covers with `<link rel="help">`, and a reftest names its
  expected rendering with `<link rel="match">`: a `-ref.html` sibling, or a
  shared file under the spec's `support/` or `reference/` or under
  `css/reference/`.
- Browsers run against it, so it's the closest thing to "what ships" and a
  large corpus of CSS for a parser to read.
