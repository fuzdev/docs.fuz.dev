---
description: Docs sites — the pipeline, tomes, project setup, code examples in docs
---

# Documentation System

A `@fuzdev` docs site is **tomes** (hand-written pages) plus API docs
generated from the source's TSDoc. fuz_ui provides the components; a project
supplies its tomes, its branding, and the wiring below. Writing the TSDoc
itself is in ./tsdoc-comments.md.

## Pipeline

```
source files → svelte-docinfo plugin → virtual:svelte-docinfo (modules) ┐
                                                                         ├→ library_json_from_modules() → Library → tomes + API routes
package.json → vite_plugin_pkg_json  → virtual:pkg.json (pkg_json)       ┘
```

- **`svelte-docinfo`** analyzes the project's TS and Svelte in the
  _consumer's_ build and exposes the result as a virtual module, so a project
  commits only the glue module in §Setup.
- **`vite_plugin_pkg_json`** (fuz_ui) exposes a publish-safe subset of
  `package.json`, keeping scripts and private config out of the client
  bundle.
- **`Library`** (fuz_ui, `library.svelte.ts`) wraps the two into `Module` and
  `Declaration` objects with lookups by path and by name.

## Traps

- **`library_context.get()` throws when no ancestor set it, and only a
  render finds out.** Typecheck and tests pass; the page fails when it
  renders, which for a prerendered page is `gro build`: run it after moving a
  provider. Every reader needs one above it: the link components
  (`DocsLink`, `DeclarationLink`, `ModuleLink`, `TypeLink`), `Docs`, and an
  `Mdz` with `DocsLink` injected. A page outside `/docs` that renders API
  links provides its own from the same `library.ts`.
- **Don't build the `Library` in the root layout.** That puts every analyzed
  module in the root chunk. Build it in the layout of the subtree that reads
  it.
- **A component with a `library` prop provides it to its subtree**
  (`ApiIndex`, `ApiModule`), so an aggregator can render another package's
  library without touching the site's context.
- **Widening the exposed `package.json` fields takes the same `keys` in two
  places**: `vite_plugin_pkg_json` and `library_json_from_modules`. A
  mismatch drops fields silently. Share one const between the call sites,
  and widen the `virtual:pkg.json` ambient type to match.
- **A library that one of its own dependencies imports needs a Vite
  alias.** fuz_ui's `dist` imports `@fuzdev/fuz_code/Code.svelte`, so on
  fuz_code's own docs site that name resolves through `node_modules`, to
  nothing or to a second, published copy with its own module state. Point it
  at the source:

  ```typescript
  // fuz_code vite.config.ts
  resolve: {
  	alias: [
  		{
  			find: /^@fuzdev\/fuz_code\//,
  			replacement: fileURLToPath(new URL('./src/lib/', import.meta.url))
  		}
  	]
  },
  ```

  Use a plain Vite alias, not SvelteKit's deprecated `alias`, and only for a
  package whose module state the site shares with the dependency (contexts,
  components).

## Setup

fuz_template is the working example. Config lives in `vite.config.ts`: there
is no `svelte.config.js`.

**1. Plugins and ambient types.** `onDuplicates: 'throw'` turns on the
flat-namespace check (the skill's `SKILL.md` §Flat namespace).

```typescript
// vite.config.ts
import svelte_docinfo from 'svelte-docinfo/vite.js';
import { vite_plugin_pkg_json } from '@fuzdev/fuz_ui/vite_plugin_pkg_json.ts';

export default defineConfig({
	plugins: [sveltekit({ /* … */ }), svelte_docinfo({ onDuplicates: 'throw' }), vite_plugin_pkg_json()]
});
```

```typescript
// src/app.d.ts
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference types="svelte-docinfo/virtual-svelte-docinfo.js" />
declare module 'virtual:pkg.json' {
	import type { PkgJson } from '@fuzdev/fuz_util/pkg_json.ts';
	const pkg_json: PkgJson;
	export default pkg_json;
}
```

A site that renders API docs installs `svelte-docinfo`, `@fuzdev/mdz`, and
`@fuzdev/fuz_code` as devDependencies. fuz_ui's docs components import all
three and declare none as a required dependency.

**2. The root layout sets site identity only**, around a `<ThemeRoot>`:
`site_context.set(new SiteState({ icon, pkg_json }))`, with `SiteState` and
`site_context` from `@fuzdev/fuz_ui/site.svelte.ts` and `pkg_json` from
`virtual:pkg.json`. The glyph and repo URL derive from `pkg_json`; `icon` is
an explicit logo import (`SvgData`, as `@fuzdev/fuz_ui/logos.ts` exports).
`Docs` throws without `site_context`.

**3. The library data is a shared module, provided per subtree.**

```typescript
// src/routes/library.ts
import { library_json_from_modules } from '@fuzdev/fuz_util/library_json.ts';
import { modules } from 'virtual:svelte-docinfo';
import pkg_json from 'virtual:pkg.json';

export const library_json = library_json_from_modules(pkg_json, modules);
```

```svelte
<!-- fuz_template src/routes/docs/+layout.svelte (the `children` prop omitted) -->
<script lang="ts">
	import Docs from '@fuzdev/fuz_ui/Docs.svelte';
	import { Library, library_context } from '@fuzdev/fuz_ui/library.svelte.ts';

	import { tomes } from './tomes.ts';
	import { library_json } from '#routes/library.ts';

	const library = new Library(library_json);
	library_context.set(() => library);
</script>

<Docs {tomes}>
	{@render children()}
</Docs>
```

**4. Tomes.** `src/routes/docs/tomes.ts` exports `tomes: Array<Tome>`. Each
entry has a `slug` (the URL-safe route segment and lookup key), an optional
`title` for the display label, a `category` for the sidebar, the page's
`Component`, and its `related_tomes`, `related_modules`, and
`related_declarations`, where an unknown name is skipped without a warning.
Each tome is `src/routes/docs/{slug}/+page.svelte`:

```svelte
<script lang="ts">
	import TomeContent from '@fuzdev/fuz_ui/TomeContent.svelte';
	import TomeSection from '@fuzdev/fuz_ui/TomeSection.svelte';
	import TomeSectionHeader from '@fuzdev/fuz_ui/TomeSectionHeader.svelte';
	import { tome_get_by_slug } from '@fuzdev/fuz_ui/tome.ts';

	const tome = tome_get_by_slug('MyComponent'); // throws for a slug not in `tomes`
</script>

<TomeContent {tome}>
	<section><!-- introduction --></section>
	<TomeSection>
		<TomeSectionHeader text="Usage" />
		<!-- ... -->
	</TomeSection>
</TomeContent>
```

`TomeSectionHeader` picks its heading level from nesting depth.

**5. API routes.** `docs/api/+page.svelte` renders
`<ApiIndex minimal={href_is_current_page(DOCS_PATH, page.url)} />`, because the
docs root renders every tome's page and wants only a link there.
`href_is_current_page` is from `@fuzdev/fuz_ui/page_helpers.ts`, `DOCS_PATH`
from `@fuzdev/fuz_ui/docs_helpers.svelte.ts`, and `page` from `$app/state`. A
plain `===` on the pathname misses `/docs/`.
`docs/api/[...module_path]/+page.svelte` renders
`<ApiModule {module_path} />` from `params.module_path ?? ''`. The index is
itself a tome (`slug: 'api'`, its `Component` the page), which is what lists
it in the docs menu.

## Code examples in docs

An example teaches by its structure: imports show the API and names show the
data flow, so a comment says only what the code can't.

- **A comment labels a section by concept** (`// streaming hasher`), not by
  restating the call (`// Call the hash function`).
- **A trailing comment carries a constraint or an alternative**, where the
  reader meets it: `const mac = keyed_hash(key, data); // key must be 32 bytes`.
- **Names and usage are realistic** (no `foo` and `bar`), and no comment
  sells ("blazing fast") or states what the reader can see
  (`// returns a Uint8Array`).
