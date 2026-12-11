/**
 * The site's top-level sections, in the order the sidebar and the landing
 * page list them. Each is a route of the same name.
 *
 * @module
 */

/** One top-level section of the site. */
export interface SiteSection {
	/** The route's name, `/skills` for `skills`. */
	name: string;
	/** The emoji the section goes by. */
	icon: string;
	/** One line saying what is there, shown on the landing page. */
	summary: string;
}

export const site_sections = [
	{
		name: 'skills',
		icon: '🧙',
		summary: 'agent skills: the fuz-stack conventions and the grimoire pattern'
	},
	{
		name: 'coherence',
		icon: '🪜',
		summary: 'how agent-written work goes wrong, and what holds each failure'
	},
	{
		name: 'values',
		icon: '⚖️',
		summary: "what the stack's design is measured against (a sketch)"
	},
	{
		name: 'verify',
		icon: '🔏',
		summary:
			"what a reader can check of what the stack publishes, without taking the publisher's word"
	},
	{
		name: 'projects',
		icon: '📦',
		summary: "each project of the stack, as its own files and this site's data show it"
	},
	{
		name: 'glossary',
		icon: '📖',
		summary: 'the words this site and the stack use in a sense of their own'
	},
	{
		name: 'tools',
		icon: '🪄',
		summary: 'small tools that run in the browser'
	},
	{
		name: 'about',
		icon: '🔮',
		summary: 'this site, and links to the rest of Fuz'
	}
] as const satisfies ReadonlyArray<SiteSection>;

/** A section's name. */
export type SiteSectionName = (typeof site_sections)[number]['name'];
