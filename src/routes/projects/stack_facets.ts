/**
 * What the Fuz stack page says of each project besides what it is: the layer
 * it sits in, how far along it is, the languages it is written in, and its
 * site, with the foundations the page says the stack is built on. Read from
 * the stack page's data by `stack_snapshot.task.ts` and committed as
 * `stack_facets.json`, so a page here can group and mark the projects in the
 * stack page's terms without restating them.
 *
 * A project's tagline and the blurb of a layer or a foundation group are
 * left on the stack page, which is where each is described.
 *
 * @module
 */

import * as s from '@fuzdev/fuz_schema/schema.ts';

/** One status tier of the stack page, with the page's own gloss of it. */
export const StackStatus = s.object({
	id: s.string,
	label: s.string,
	description: s.string
});
export type StackStatus = s.Infer<typeof StackStatus>;

/** One implementation language of the stack page. */
export const StackLanguage = s.object({
	id: s.string,
	label: s.string
});
export type StackLanguage = s.Infer<typeof StackLanguage>;

/** One project as the stack page files it. */
export const StackProjectFacets = s.object({
	name: s.string,
	/** The name of its layer, one of `layers`. */
	layer: s.string,
	/** The id of its status, one of `statuses`. */
	status: s.string,
	/** The ids of its languages, most prominent first, each one of `languages`. */
	languages: s.array(s.string),
	/** Its docs or project site, when the stack page links one. */
	site: s.nullable(s.string)
});
export type StackProjectFacets = s.Infer<typeof StackProjectFacets>;

/** One group of what the stack page says the stack is built on. */
export const StackFoundation = s.object({
	name: s.string,
	/** What the group names, in the stack page's order. */
	items: s.array(s.string)
});
export type StackFoundation = s.Infer<typeof StackFoundation>;

export const StackFacets = s.object({
	/** The day the stack page's data was last read, as an ISO date in UTC. */
	checked: s.string,
	/** The commit of the stack page's repo that it was read at. */
	commit: s.string,
	/** The layers' names, in the stack page's order, top down. */
	layers: s.array(s.string),
	/** In the stack page's order, furthest along first. */
	statuses: s.array(StackStatus),
	languages: s.array(StackLanguage),
	/** In the stack page's order. */
	projects: s.array(StackProjectFacets),
	/** In the stack page's order. */
	foundations: s.array(StackFoundation)
});
export type StackFacets = s.Infer<typeof StackFacets>;

/** The stack page's data the facets are read from, keyed by the names its module exports. */
export const StackPageData = s.loose_object({
	stack_layers: s.array(
		s.loose_object({
			name: s.string,
			pieces: s.array(
				s.loose_object({
					name: s.string,
					languages: s.array(s.string),
					status: s.string,
					site: s.optional(s.string)
				})
			)
		})
	),
	foundation_groups: s.array(s.loose_object({ name: s.string, items: s.array(s.string) })),
	STACK_STATUSES: s.record(s.loose_object({ label: s.string, description: s.string })),
	STACK_LANGUAGES: s.record(s.loose_object({ label: s.string }))
});
export type StackPageData = s.Infer<typeof StackPageData>;

export interface StackFacetsResult {
	facets: Omit<StackFacets, 'checked' | 'commit'>;
	/** What does not line up. A caller writes nothing when this is not empty. */
	problems: Array<string>;
}

/**
 * Builds the facets from the stack page's data.
 *
 * @param names - this site's list of the stack's projects, which the stack page's must equal
 */
export const build_stack_facets = (
	data: StackPageData,
	names: ReadonlyArray<string>
): StackFacetsResult => {
	const problems: Array<string> = [];
	const statuses = Object.entries(data.STACK_STATUSES).map(([id, status]) => ({
		id,
		label: status.label,
		description: status.description
	}));
	const languages = Object.entries(data.STACK_LANGUAGES).map(([id, language]) => ({
		id,
		label: language.label
	}));
	const projects = data.stack_layers.flatMap((layer) =>
		layer.pieces.map((piece) => {
			if (!statuses.some((status) => status.id === piece.status)) {
				problems.push(`${piece.name} has a status the stack page does not define: ${piece.status}`);
			}
			for (const language of piece.languages) {
				if (!languages.some((l) => l.id === language)) {
					problems.push(`${piece.name} has a language the stack page does not define: ${language}`);
				}
			}
			return {
				name: piece.name,
				layer: layer.name,
				status: piece.status,
				languages: piece.languages,
				site: piece.site ?? null
			};
		})
	);
	const found = projects.map((project) => project.name);
	if (found.join() !== names.join()) {
		problems.push(
			`the stack page lists ${found.join(', ')}, and this site's list is ${names.join(', ')}`
		);
	}
	return {
		facets: {
			layers: data.stack_layers.map((layer) => layer.name),
			statuses,
			languages,
			projects,
			foundations: data.foundation_groups.map((group) => ({
				name: group.name,
				items: group.items
			}))
		},
		problems
	};
};
