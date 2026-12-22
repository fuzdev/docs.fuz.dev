/**
 * The `/about` page's sections, shared by the page's headings, its sections
 * column, and the sidebar on narrow screens. It names the data pages by hand
 * so the sidebar loads these few words and not the data: a test holds the
 * names to the pages the claims are counted for.
 *
 * @module
 */

/** The data pages whose claims the page counts, in the site's order, each a section by its name. */
export const about_data_pages = ['coherence', 'values', 'verify', 'glossary'] as const;

/** Each section's title by its anchor, in page order. */
export const about_sections: Record<string, string> = {
	claims: "What holds this site's claims",
	...Object.fromEntries(about_data_pages.map((name) => [name, name])),
	unheld: 'Records nothing holds'
};
