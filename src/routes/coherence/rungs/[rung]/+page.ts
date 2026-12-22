import { error } from '@sveltejs/kit';

import { rung_ids, type RungId } from '#routes/coherence/coherence.ts';

import type { EntryGenerator, PageLoad } from './$types.ts';

/** A page for each rung of the ladder. */
export const entries: EntryGenerator = () => rung_ids.map((rung) => ({ rung }));

/** A name that is no rung is not found, so a link to one fails the build that prerenders it. */
export const load: PageLoad = ({ params }) => {
	const rung = rung_ids.find((id) => id === params.rung);
	if (rung === undefined) error(404, `the ladder has no rung "${params.rung}"`);
	return { rung: rung satisfies RungId };
};
