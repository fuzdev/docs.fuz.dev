/**
 * What a skill page does with the citations of its document: the section
 * that lists them, and the order they are listed in. It loads the routes
 * cited and none of the citations, so the sidebar can read it.
 *
 * @module
 */

import { skill_cited_routes } from './skill_cited_routes.ts';

/** The anchor and title of the section of a skill page that lists what cites the document. */
export const SKILL_CITED_ID = 'cited-on-this-site';
export const SKILL_CITED_TITLE = 'Cited on this site';

/**
 * A skill page's sections: the document's own, and last the list of what cites it, where
 * a data page cites the document.
 *
 * @param route - the route that renders the document
 * @param sections - the document's sections, each title by its anchor
 */
export const skill_page_sections = (
	route: string,
	sections: Record<string, string>
): Record<string, string> =>
	skill_cited_routes.includes(route)
		? { ...sections, [SKILL_CITED_ID]: SKILL_CITED_TITLE }
		: sections;

/**
 * The citations of a document in the order of the headings they cite, with what cites
 * the document as a whole first and a heading the document lacks last.
 *
 * @param groups - the citations, each group under one heading's id
 * @param heading_ids - the ids of the document's headings, in page order
 */
export const skill_backlinks_in_order = <T extends { fragment: string | null }>(
	groups: ReadonlyArray<T>,
	heading_ids: ReadonlyArray<string>
): Array<T> => {
	const position = (fragment: string | null): number => {
		if (fragment === null) return -1;
		const index = heading_ids.indexOf(fragment);
		return index === -1 ? heading_ids.length : index;
	};
	return groups.toSorted((a, b) => position(a.fragment) - position(b.fragment));
};
