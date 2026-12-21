/**
 * The shape of one skill document as the generated `skill_data.ts` files
 * carry it, with what is read from one: its sections, and the paths its
 * Markdown is served at.
 *
 * @module
 */

/** One heading of a skill document, as mdz renders it. */
export interface SkillHeading {
	/** The id mdz gives the heading, which a fragment link names. */
	id: string;
	/** The heading's text, without its formatting. */
	title: string;
	level: number;
}

/**
 * A document's sections for a column or a sidebar: its second-level headings, each
 * title by its id, in page order.
 */
export const skill_doc_sections = (headings: ReadonlyArray<SkillHeading>): Record<string, string> =>
	Object.fromEntries(headings.filter((h) => h.level === 2).map((h) => [h.id, h.title]));

/** The path this site serves a skill's `SKILL.md` at, as the file it is. */
export const skill_markdown_path = (skill: string): string => `/skills/${skill}/SKILL.md`;

/**
 * The path this site serves one reference of a skill at, as the file it is.
 *
 * @param file - the reference's file name without `.md`
 */
export const skill_reference_markdown_path = (skill: string, file: string): string =>
	`/skills/${skill}/references/${file}.md`;

/**
 * One document of a skill as the manifest lists it: its page's route and its title. The
 * route's type is kept, so a literal one is still a route `resolve_skill_route` accepts.
 */
export interface SkillDocEntry<TPath extends string = string> {
	/** The route segment, or `overview` for `SKILL.md`. */
	slug: string;
	/** The route of the document's page. */
	path: TPath;
	title: string;
	/** A reference's file name without `.md`, and absent for `SKILL.md`. */
	file?: string;
}

/**
 * A skill's documents in reading order: its `SKILL.md`, then its references as the
 * manifest lists them.
 *
 * @param skill - the skill's entry in the manifest
 * @returns no documents for a skill the manifest lacks
 */
export const skill_docs_in_order = <TSkillPath extends string, TReferencePath extends string>(
	skill:
		| {
				path: TSkillPath;
				title: string;
				references: ReadonlyArray<SkillDocEntry<TReferencePath>>;
		  }
		| undefined
): Array<SkillDocEntry<TSkillPath | TReferencePath>> =>
	skill ? [{ slug: 'overview', path: skill.path, title: skill.title }, ...skill.references] : [];

/** A skill's `SKILL.md` or one of its references. */
export interface SkillDoc {
	/** The route segment, or `overview` for `SKILL.md`. */
	slug: string;
	/** The document's first heading. */
	title: string;
	/** The Markdown without its frontmatter, with relative `.md` links rewritten to routes. */
	content: string;
	/** The source file's path in this repo. */
	source: string;
	/** Every heading under the title, in page order. */
	headings: Array<SkillHeading>;
}
