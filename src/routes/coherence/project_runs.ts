/**
 * Each project's checks on the axis of time: the gates that hold it, by name
 * or through a class of repos the snapshot puts one of its repos in, and the
 * comparisons of its own output. For the page of what runs when.
 *
 * @module
 */

import { record_mentions_project } from '#routes/projects/project_mention.ts';
import { repo_classes } from '#routes/projects/repo_classes.ts';
import { project_repos } from '#routes/projects/stack_data.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';

import {
	gates,
	oracle_comparison_owner,
	oracle_comparisons,
	run_when_ids,
	type Gate,
	type OracleComparison
} from './coherence.ts';
import { comparison_run_counts, gate_run_counts, type RunCounts } from './run_counts.ts';

/** The gates that hold a project: the ones whose row names it, and the ones that reach a repo of it through a class. */
export const project_gates = (project: StackProject): Array<Gate> => {
	const repos = project_repos(project);
	return gates.filter(
		(gate) =>
			record_mentions_project(gate, project) ||
			(gate.where_class !== undefined && repos.some(repo_classes[gate.where_class].has))
	);
};

/** One project's checks on the axis of time: its gates, and the comparisons of its own output. */
export interface ProjectRuns {
	project: StackProject;
	gates: Array<Gate>;
	comparisons: Array<OracleComparison>;
	/** Gates and parts of comparisons together, by when each runs. */
	counts: RunCounts;
}

/** Every project with a gate or a comparison, in the stack page's order. */
export const project_runs = (): Array<ProjectRuns> => {
	const projects: ReadonlyArray<StackProject> = stack_projects;
	return projects
		.map((project) => {
			const held_by = project_gates(project);
			const comparisons = oracle_comparisons.filter((c) => oracle_comparison_owner(c) === project);
			const counts = gate_run_counts(held_by);
			const compared = comparison_run_counts(comparisons);
			for (const when of run_when_ids) counts[when] += compared[when];
			return { project, gates: held_by, comparisons, counts };
		})
		.filter((runs) => runs.gates.length > 0 || runs.comparisons.length > 0);
};

/** The page of what runs when: each project's section by its anchor, which is its name, in page order. */
export const runs_sections = (): Record<string, string> =>
	Object.fromEntries(project_runs().map((runs) => [runs.project.name, runs.project.name]));
