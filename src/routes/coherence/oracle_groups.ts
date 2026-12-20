/**
 * The oracle comparisons grouped by the stack project each one checks, in
 * the stack page's order, for the oracles page, its column and the sidebar.
 * A comparison's `project` names a part of one project ("tsv formatter"),
 * and its group is the project that text names.
 *
 * @module
 */

import { stack_projects, type StackProject } from '#routes/stack_projects.ts';

import { oracle_comparison_owner, oracle_comparisons, type OracleComparison } from './coherence.ts';

/** One project's comparisons, in the order the data lists them: soonest first. */
export interface OracleGroup {
	project: StackProject;
	comparisons: Array<OracleComparison>;
}

/** Each project with a comparison, in the stack page's order. */
export const oracle_groups: Array<OracleGroup> = stack_projects
	.map((project) => ({
		project,
		comparisons: oracle_comparisons.filter((c) => oracle_comparison_owner(c) === project)
	}))
	.filter((group) => group.comparisons.length > 0);

/** The oracles page's sections: each group's project by its anchor, in page order. */
export const oracle_sections: Record<string, string> = Object.fromEntries(
	oracle_groups.map((group) => [group.project.name, group.project.name])
);
