# Skill docs routes

The skills' Markdown as browsable pages, rendered with mdz, and as the files
they are. One gen file discovers the skills and generates every page; a
second writes what the data pages cite of each document; two hand-written
routes serve the files.

## Layout

- **A skill page's markup lives in `SkillDocPage.svelte`**. Change how every
  skill page looks there, not in the generator's templates.
- **The Markdown is served as it is on disk**, frontmatter included, at a
  path shaped like the repo (`/skills/{skill}/SKILL.md`,
  `/skills/{skill}/references/{file}.md`), so a document's relative paths
  resolve from its own URL.
- **Content is split per skill, not per page.** The manifest has no Markdown
  and is what the sidebar and the index pages load; a skill's
  `skill_data.ts` holds all of its documents, loaded on navigating to any of
  them.

## Gen file pattern

`skill_docs.gen.ts` scans `skills/` for subdirectories containing `SKILL.md`.
It writes each skill's documents as strings (`skill_data.ts`), a page for each
document and one that lists the references, the manifest
(`skills_manifest.ts`), and the typed resolver of the routes
(`skill_routes.ts`).

- **A frontmatter value is one line**, and a nested map like `metadata` is
  skipped. Each `SKILL.md` and each reference **must** have a one-line
  `description` in its frontmatter: the gen throws otherwise, so a description
  can't silently go missing when one is added or renamed.
- **Relative `.md` links are rewritten to the generated routes** (`./SKILL.md`
  → the skill index, `./foo.md` → `./foo`).
- **What cites a document is generated, and never written into the skill.**
  `skill_backlinks.gen.ts` writes it from the evidence entries of the data
  pages.

## Adding or editing a skill

1. For a new skill, create `skills/{name}/SKILL.md` with YAML frontmatter
   (`name`, `description`), and optionally `skills/{name}/references/*.md`
2. For a new reference, name it in the skill's `SKILL.md` with when to read
   it, in `fuz-stack` under each "Read by task" list it serves. An agent
   loading the skill finds it there, and nothing checks the lists
3. Run `gro gen`, after any edit under `skills/`, and after an edit to a
   data file that adds or drops a link to a skill document. The routes, the
   sidebar, the index pages and the citations follow from it, and
   `gro check` fails on a generated file that drifted

The skill docs render with mdz, a small and strict dialect, not a CommonMark or
GFM superset. The authoring traps are in
`skills/fuz-stack/references/mdz.md`.
