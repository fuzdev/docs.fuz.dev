import { claim_totals } from '#routes/about/claims_summary.ts';
import { grid_summary } from '#routes/coherence/grid_summary.ts';

import type { PageServerLoad } from './$types.ts';

/**
 * The counts and the grid's marks alone, computed where the site is built, so the
 * landing page ships them and not the data files they are read from.
 */
export const load: PageServerLoad = () => ({ claims: claim_totals(), grid: grid_summary() });
