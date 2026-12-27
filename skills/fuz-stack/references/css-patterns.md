---
description: fuz_css styling — default-reliance, the styling ladder, tokens and contrast, class rules, extraction, component CSS, themes and sections
---

# CSS Patterns

fuz_css is three parts: **semantic styles** (classless element defaults),
**style variables** (design tokens as CSS custom properties), and **utility
classes** generated per project from the classes it uses. This page is how to
style with it and what goes wrong. The catalogs (every element default,
variable family, class, modifier, and plugin option) are on fuz_css's
[docs site](https://css.fuz.dev/docs).

## Default styling is the baseline

**The most common mistake is styling what fuz_css already styles.** Headings
are tiered, form controls share sizing and states, and **block elements space
themselves**: `p`, the lists, `table`, `form`, `pre`, `blockquote`, `aside`,
and the other flow blocks each get
`margin-bottom: var(--flow_margin, var(--space_lg))` unless `:last-child` or
`.unstyled`, and headings and `section` take multiples of it.

```svelte
<!-- BAD: headings and paragraphs already carry flow margin -->
<h2 class="mb_md">{title}</h2><p class="mb_md">{body}</p>
<!-- GOOD -->
<h2>{title}</h2><p>{body}</p>
```

Before adding a class or a `<style>` block, name the gap in the defaults it
closes. The usual gaps are layout (flex rows and columns, grids), a tone
(`intent_negative` on a destructive button), and behavior specific to the
component.

- **A vertical stack of flow elements needs no class**, and no flex column
  written in `<style>` either. `column` is layout: a gap stack of cards,
  controls, or fields, or a child that fills the rest. Around headings and
  prose it replaces their rhythm with the one gap.
- **`row`, `row_wrap`, and `column` zero their direct children's margins**,
  so a `gap_*` class is their whole spacing. A margin class on a child
  (`mb_lg`) still applies, and a `legend` keeps its margin.
- **`box` and `fieldset` are flex columns that keep flow margins.** A `gap_*`
  on either is added to each child's margin, and a heading's top margin
  doesn't collapse into the margin above it.
- **A list laid out as a stack takes `unstyled`**, which drops its markers,
  indent, and item margins: `<ul class="unstyled column gap_xs">`. Resetting
  the list's own `list-style`, `padding`, and `margin` leaves the item
  margins in place.
- **An `h2` to `h6` that is the first child of a padded box** (`.panel`,
  `.pane`, `aside`, `li`, `blockquote`, `fieldset`, `dialog`, a table cell)
  drops its top margin.
- **Density is one class.** `sized_xs` to `sized_xl` on a container rescale
  `--font_size`, `--input_height`, `--icon_size`, padding, and
  `--flow_margin` for the subtree, so a `sized_sm` panel gets tighter
  controls, icons, and rhythm together. Headings and prose keep their sizes.
  `sized_md` resets inside a sized parent.
- **Elements that replace a class someone would write**: `<aside>` is a
  bordered, tinted callout, `<small>` is at most `--font_size_sm` (in a
  heading, a step below the heading), a `.title` inside a `<label>` is the
  field's label, and a button or form control inside a `<p>` goes inline on
  its own.
- **Any class or unlayered style overrides a default**, whatever the import
  order: the defaults are low-specificity `:where()` selectors in the lowest
  cascade layer. Two `!important` declarations hold against a theme, a
  class, and an unlayered style, even one marked `!important`: `[hidden]`'s
  `display: none`, and the `prefers-reduced-motion` reset of the `duration_*`
  tokens on the root and on sections (an element that still needs motion sets
  the token on itself).

## The styling ladder

Stop at the first rung that suffices:

1. **Semantic HTML**: the right element, no class.
2. **Built-in conventions**: `.selected`, `.intent_negative`, `.unstyled`,
   and the ARIA states (§Built-in conventions).
3. **Composite classes**: `row`, `column`, `box`, `panel`, `chip`.
4. **Token and keyword classes**: `p_md`, `gap_lg`, `color_a_60`, `flex`.
5. **Literal classes**: `justify-content:space-between`, `width:100%`.
6. **A `<style>` block** with design tokens.

Rungs 3 to 5 are one tier and mix freely on an element.

- **Never hardcode a spacing or color value**, in a class or in `<style>`.
- **A composite only when one matches exactly** (`row` over
  `flex align-items:center`).
- **A token, keyword, or literal class beats a composite on the same
  property**, modified or not: composites render in a lower sublayer.
- **The ladder is for authoring, not for rewriting.** Moving styling up
  (`<div class="callout">` to `<aside>`) is good. Turning a working `<style>`
  block into a long class string is churn: hover, focus, and active state
  machines, animations, `@media` layout, parent-child and sibling selectors,
  and positioning stay in `<style>`. A value computed at runtime is a
  `style:` directive (§Components).

## Built-in conventions

The classes the semantic styles recognize:

| Class                      | Applies to                                       | Effect                                                         |
| -------------------------- | ------------------------------------------------ | -------------------------------------------------------------- |
| `.selected`                | `button`, `a`, `label`, `.menuitem`, `.selectable` | selected look, and `cursor: default` on all but a bare `a` |
| `.deselectable`            | a selected `button`, `.selectable`, `.menuitem`  | keeps the selected element interactive                         |
| `.disabled`                | `label`                                          | muted, default cursor                                          |
| `.intent_accent`, `_positive`, `_negative`, `_caution`, `_info` | `button`, `.chip`, any other element's text but a form field's | the color of a meaning, which follows the theme |
| `.palette_a` to `.palette_j` | `button`, `.chip`                              | a hue that carries no meaning                                  |
| `.inline`                  | `button`, `input`, `select`, `textarea`, `code`  | inline-block inside text                                       |
| `.unstyled`                | most elements                                    | drops the opinionated styling, keeps the normalization         |

**ARIA states are styled too, and are the accessible form**: `aria-pressed`
gives a button the selected look, `aria-current` marks the current link,
and `aria-disabled` and `aria-invalid` have their states. Prefer them where
the attribute is true of the element.

## Tokens

- **`text_*` and `shade_*` first.** They are the opaque, scheme-adaptive
  scales for text and surfaces. `ink_*` and `paper_*` are alpha overlays that
  accumulate when nested; they are variables only, reached through a literal
  (`background-color:var(--ink_10)`). `bg_*` classes are always opaque.
- **An intent when the color carries meaning, a palette letter when it is
  only a color.** As tokens: `positive_60`, `bg_caution_10`,
  `border_negative_50`. On a button or chip: `intent_negative`, not
  `palette_c`, so a theme that moves the negative hue moves the control too.
- **Scales run from the background outward**: stop `00` is nearest the
  ground, `50` the base, `100` the highest contrast, in both color schemes.
- **Muted text is `text_50`, the lowest stop that holds AA** (4.5:1), on the
  page and on one surface above it: a `.panel`, inline `code`, `shade_10`. On
  a surface inside a surface it takes `text_60`. `text_40` is for disabled
  text, and the stops below it are for marks nobody has to read.
- **Colored text takes stop 60; 50 is for marks.** A palette or intent color
  at 50 falls under AA against the page in light themes, and 60 passes, on a
  panel inside a panel too, so an error message is `negative_60` (the color
  `intent_negative` gives an element's text), not `color_c_50`. Icons, status
  dots, borders, and fills need only 3:1 and can stay at 50.
- **fuz_css solves both of those stops from the theme's ground**, so they hold
  with no setting in most themes. A theme can still miss: a text color, a
  stop, or `--panel_fill` it sets itself, a chroma scale above 1, a strong
  `--neutral_chroma`, or a ground near mid lightness. `gate_theme` measures
  it.
- **Many token classes also set a custom property that descendants read**:
  `font_size_lg` sets `--font_size`, `color_a_60` sets `--text_color`,
  `border_color_30` sets `--border_color`, `outline_a_50` sets
  `--outline_color` (focus rings follow it).
- **Never hand-write a `rem` font size.** fuz_css sets a 62.5% root, so
  `0.85rem` is 8.5px. Every `rem` in a rule scales that way (`16rem` is
  160px), but a `@media` query's `rem` is the browser's 16px, since units
  there resolve against initial values (mediaqueries-4 `#units`, editor's
  draft). Use tokens, and when a hand-written length is unavoidable pick the
  unit knowing which it gets.
- **A width cap is a distance class**: `width_atmost_md` is `width: 100%`
  with a `max-width` from the distance scale. Space-scale sizes and offsets
  are literals (`width:var(--space_md)`).

## Classes

**A class name exists only when it earns its place**: it is token-backed
(`p_md`, `color_a_60`), it completes a token family's steps (`gap_0`,
`mx_auto`), it bundles declarations (a composite: `row`, `ellipsis`), or it
is a CSS value keyword that reads as one property on its own (`flex`, `sticky`,
`italic`). A keyword with no single reading (`center`, `nowrap`, `none`)
is a literal (`align-items:center`), and so is any other single declaration:
`flex:1`, `width:100%`, `border-radius:50%`. Don't coin a name for one
declaration; `hidden` is the one exception fuz_css makes. A name fuz_css
doesn't define, a Tailwind name (`items-center`) included, generates
nothing, silently.

### Composites

- **Layout**: `row` (flex row, items centered), `row_wrap`, `column` (flex
  column), `box` (flex column, centered both ways). `flex` alone is only
  `display: flex`.
- **Surfaces and controls**: `panel` (tinted, embedded container), `pane`
  (opaque, floating container), `chip`, `plain` (a control with a
  transparent border whose fill and shadow show only on hover),
  `icon_button`, `ellipsis`, `sr_only`. The rest are in fuz_css's
  [classes docs](https://css.fuz.dev/docs/classes).
- **Composites with rulesets already include their states.** `hover:` on
  `clickable`, `selectable`, `menuitem`, or `plain` is redundant.

### `hidden`

`hidden` is `display: none` as a class, for the modifiers the attribute can't
take (`max-md:hidden`, `print:hidden`). Hiding by state is the `hidden`
attribute's job (`hidden={!open}`), and the attribute beats every class. The
class beats a display class beside it (`flex hidden` hides) and loses to a
`display` set in the component's `<style>`.

```svelte
<nav class="max-md:hidden row"> <!-- hidden below md, a row from md up -->
<nav class="hidden md:flex"> <!-- hidden until md, then flex -->
```

**Trap**: `hidden md:row` stays hidden at every width. `row` is a composite,
so even modified it loses to `hidden`. Put the modifier on the
single-purpose class: `max-md:hidden row`.

### Literals

`property:value` maps to the declaration. `~` stands for a space, and `calc`
needs `~` around `+` and `-`: without it the class still generates, with a
warning, as a declaration the browser drops.

```svelte
<div class="margin:0~auto padding:var(--space_sm)~var(--space_lg)">
<div class="width:calc(100%~-~20px)">
```

More than two or three `~` means a `<style>` block. A custom-property literal
(`--flow_margin:0`, `--button_shadow:none`) reaches any variable hook an
element reads.

### Modifiers

Any class takes prefixes for a breakpoint (`md:`, `max-md:`), a color scheme
(`dark:`), a state (`hover:`), or a pseudo-element (`before:`), in that
order, with several states in alphabetical order (`focus:hover:`). A class
with its prefixes out of order generates nothing, with a warning. Outside
fuz_css's own docs, the stack's code uses none: responsive layout is `@media`
in `<style>`, and states ride on the stateful composites. Reach for a
modifier for a one-off (`max-md:hidden`), not as a system.

## Extraction

The plugin reads classes from the AST: `class="…"`, `class={[…]}`,
`class={{…}}`, `class:name`, `clsx()` and `cn()` calls, and variables or
object keys whose names end in `class`, `classes`, `class_name(s)`, or
`class_list(s)`. CSS variables are also caught by a `var(--name)` scan, which
finds them in props such as `size="var(--icon_size_xs)"`.

A name built at runtime isn't found. Declare it:

```typescript
// @fuz-classes opacity:50% opacity:75% opacity:100%
// @fuz-elements button input textarea
// @fuz-variables shade_40 text_50
```

- **A `@fuz-*` entry that doesn't resolve is an error with suggestions. An
  auto-detected name that doesn't resolve is skipped silently** (it may be
  another framework's), with a warning only if it is shaped like a literal
  or a modifier, so nothing reports a typo in a plain class name.
- **A tag chosen at runtime isn't seen**: `{@html}` content and a
  `<svelte:element>`, which is how mdz renders headings, table cells, and
  registered elements, so those elements' base styles are left out. A site
  that renders such markup passes `additional_elements: 'all'` to the plugin
  (mdz's docs site does) or names the elements with `@fuz-elements`, and
  declares any classes the markup needs.

## Components

Most components need little or no `<style>`. Where one exists it is short
and specific to the component, with every value a token.

- **Local classes are `kebab-case`** (`site-header`); fuz_css's own names are
  `snake_case`.
- **A local class never takes a fuz_css class name.** Extraction finds
  classes by name, so a local `.row`, `.panel`, `.chip`, `.block`, `.grid`,
  `.fixed`, `.bold`, or `.hidden` in markup also gets fuz_css's rule, and
  `.title`, `.heading`, `.selected`, `.inline`, `.dark`, and `.light` meet
  the base styles. Kebab case doesn't save `inline-flex` or `line-through`,
  which are keyword classes.
- **Conditional classes**: `class:name={cond}` for one toggle, which the
  shared lint config prefers to a ternary in the class string; an array or
  object (`class={['card', size, {active}]}`) when composing several.
- **A component's theming API is its CSS variables.** Set one on an element
  with `style:--name={value}` and on a component with the shorthand
  `<PendingAnimation --font_size="var(--font_size_xl5)" />`, since `style:` is
  invalid on a component tag. The shorthand wraps the component in a
  `display: contents` element, so its root is that wrapper's only child: it
  reads as `:last-child` and loses its flow margin, and a parent's `>`
  selector (the `row` and `column` margin reset) no longer reaches it.
  Document the variables with `@cssprop`, as fuz_ui's
  `PendingAnimation.svelte` does.
- **A scoped selector doesn't reach a child component's root.** A parent's
  `.list > *` or `.list > .item` matches nothing a child component renders.
  The compiler warns only when nothing in the parent's own markup matches
  either, so a list that mixes elements and components fails silently. Pass
  a class or a variable, or write `.list > :global(*)`.
- **A parent-driven state crosses a component boundary as a variable the
  child reads, not `:global`**: fuz_ui's `TomeSectionHeader.svelte` reveals
  its hashlink with `.tome-section-header:hover { --hashlink_opacity: 1; }`.
- **A default a class should override goes in `@layer fuz.components`.**
  fuz_css's utility classes live in `fuz.utilities`, and an unlayered rule
  beats every layer whatever its specificity (css-cascade-5
  `#layer-ordering`, editor's draft), so a component's own unlayered
  `margin: 0` would still win over a caller's `margin:var(--space_xs)`.
  fuz_css orders `fuz.components` above the reset and below the preference
  mappings and utilities, and ships nothing in it.
  A layer's place is fixed where its name first appears, so start the
  `<style>` with fuz_css's full statement: loaded before fuz_css, a bare
  `fuz.components` block would land below the reset. Not `fuz.base`: there
  a default ties with the reset's zero-specificity rules, and sheet load
  order decides.

  ```css
  /* fuz_ui PopoverButton.svelte (abridged) */
  @layer fuz.base, fuz.components, fuz.preferences, fuz.theme, fuz.utilities;
  @layer fuz.components {
  	:where(.popover-content) {
  		margin: 0;
  		padding: 0;
  	}
  }
  ```

## Setup

fuz_template is the working example, `vite.config.ts` and `app.d.ts` included.

```typescript
// src/routes/+layout.svelte
import 'virtual:fuz.css'; // generated: the base styles, variables, and classes the project uses
import '@fuzdev/fuz_code/theme.css'; // a package's own theme, if any
import './style.css'; // the project's global styles, if any
```

- **`src/app.d.ts` declares `virtual:fuz.css`, and must stay a script file**: a
  top-level `import` or `export` turns its `declare module` into an
  augmentation. Keep it free of them or use a separate `.d.ts`.
- **`src/routes/style.css` stays near-empty**: element overrides, app layout
  variables (sidebar widths), and patterns that recur across the app's
  components but aren't general enough for fuz_css. Mark a candidate
  `/* TODO upstream */`.

## Themes and color scheme

The color scheme follows the OS in plain CSS, and a `dark` or `light` class on
the root overrides it. fuz_ui's `ThemeRoot` renders the selected theme and
persists the theme, scheme, and contrast; a bare `<ThemeRoot>` in the root
layout is the whole setup for most apps. An app that ships a single-scheme
theme passes `resolve_theme={resolve_theme_stance}`.

**The same `dark` or `light` class on any other element makes a section in that
scheme**, with its own ground and text color. Put it on a wrapper, not a
`.panel`; the `dark:` and `light:` modifiers still follow the page. The other
limits are in the [themes docs](https://css.fuz.dev/docs/themes).

Authoring themes, the contrast knob, the build-time `theme` option, and the
theme checks are fuz_css's
[themes docs](https://css.fuz.dev/docs/themes) and `ThemeRoot`'s prop docs.
