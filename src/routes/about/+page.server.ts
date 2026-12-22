import { claim_sections, claim_totals } from './claims_summary.ts';

import type { PageServerLoad } from './$types.ts';

/**
 * The counts alone, computed where the site is built, so the page ships them and
 * not the four data files they are counted from.
 */
export const load: PageServerLoad = () => ({ sections: claim_sections, totals: claim_totals() });
