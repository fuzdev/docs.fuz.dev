/**
 * The routes of the pages that show the site's claims, as one literal type:
 * a record of the data names the page that shows it by one of these, so a
 * link back to the record is checked against the routes that exist.
 *
 * @module
 */

import type {
	coherence_family_paths,
	coherence_gaps_page,
	coherence_index_path,
	coherence_inventory_pages
} from '#routes/coherence/coherence_pages.ts';

/** A route of a data page, literal so `resolve` accepts it. */
export type DataPagePath =
	| typeof coherence_index_path
	| typeof coherence_gaps_page.path
	| (typeof coherence_family_paths)[keyof typeof coherence_family_paths]
	| (typeof coherence_inventory_pages)[keyof typeof coherence_inventory_pages]['path']
	| '/values'
	| '/verify'
	| '/glossary';
