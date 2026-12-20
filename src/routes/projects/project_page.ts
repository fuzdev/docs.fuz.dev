/**
 * What a project's page shows: how the stack page files it, what the snapshot
 * of its repos says, and the project's lens over the data pages. Every
 * project of the stack has a page, since every one has a repo the snapshot
 * reads.
 *
 * @module
 */

import { gates, type Gate } from '#routes/coherence/coherence.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';
import {
	lens_record_keys,
	lens_record_kinds,
	project_lens,
	project_lens_sections,
	type ProjectLens
} from './project_lens.ts';
import { repo_classes } from './repo_classes.ts';
import { project_facets, project_repos, project_used_by, project_uses } from './stack_data.ts';
import type { StackProjectFacets } from './stack_facets.ts';
import {
	dep_edge_is_dev,
	dep_edge_projects,
	type StackDepEdge,
	type StackRepo
} from './stack_snapshot.ts';

/** How many of one kind of thing a section of a project's page lists. */
export interface ProjectCount {
	/** The anchor of the section that lists them. */
	section: ProjectSectionId;
	count: number;
	/** The noun for one, and for several. */
	one: string;
	many: string;
	/**
	 * For a side of the dependencies: how many of the count are declared only for
	 * development or a build, which the index says apart from the rest.
	 */
	dev?: number;
}

/** Everything one project's page renders. */
export interface ProjectPage {
	project: StackProject;
	/** How the stack page files it. */
	facets: StackProjectFacets | undefined;
	/** The stack repos that declare a dependency on it, strongest kind first. */
	used_by: Array<StackDepEdge>;
	/** What its repos declare a dependency on, strongest kind first. */
	uses: Array<StackDepEdge>;
	repos: Array<StackRepo>;
	/**
	 * The gates whose row speaks of a class of repos that one of its repos is in, and
	 * that the lens does not already hold for naming the project.
	 */
	class_gates: Array<{ gate: Gate; repos: Array<StackRepo> }>;
	lens: ProjectLens;
	/** Each section's title by its anchor, in page order, leaving out an empty one. */
	sections: Record<string, string>;
	/**
	 * What the page lists, as counts in page order, leaving out a kind it has none of:
	 * the projects on each side of its dependencies, and every record the lens and the
	 * class gates bring. What a repo declares from outside the stack and what its check
	 * script and CI run are not counted.
	 */
	counts: Array<ProjectCount>;
}

/** The anchors of a project page's sections, in page order. */
const PROJECT_SECTIONS = [
	'used_by',
	'uses',
	'third_party',
	'commands',
	'opening',
	'holds',
	'oracles',
	'gates',
	'actions',
	'moved',
	'values',
	'verify'
] as const;

/** A section of a project's page, by its anchor. */
export type ProjectSectionId = (typeof PROJECT_SECTIONS)[number];

/**
 * How many of the projects at the other end of a list of edges are declared only for
 * development or a build: a project that any edge declares more strongly is not one.
 */
const dev_only_projects = (edges: Array<StackDepEdge>, side: 'from' | 'to'): number => {
	const declared = new Set(
		dep_edge_projects(
			edges.filter((e) => !dep_edge_is_dev(e)),
			side
		)
	);
	return dep_edge_projects(edges, side).filter((project) => !declared.has(project)).length;
};

/**
 * What a project's page lists, counted. A dependency side counts projects, so a project
 * that two manifests declare is one, and says how many of them are declared only for
 * development or a build. A gate that reaches the page by a class of repos counts with
 * the gates that name the project.
 */
export const project_counts = (
	page: Pick<ProjectPage, 'used_by' | 'uses' | 'class_gates' | 'lens'>
): Array<ProjectCount> => {
	const counts: Array<ProjectCount> = [
		{
			section: 'used_by',
			count: dep_edge_projects(page.used_by, 'from').length,
			one: 'consumer',
			many: 'consumers',
			dev: dev_only_projects(page.used_by, 'from')
		},
		{
			section: 'uses',
			count: dep_edge_projects(page.uses, 'to').length,
			one: 'dependency',
			many: 'dependencies',
			dev: dev_only_projects(page.uses, 'to')
		}
	];
	// kinds that share a noun are one count
	const add = (count: number, { section, one, many }: Omit<ProjectCount, 'count'>): void => {
		const counted = counts.find((c) => c.one === one);
		if (counted) counted.count += count;
		else counts.push({ section, count, one, many });
	};
	for (const key of lens_record_keys) add(page.lens[key].length, lens_record_kinds[key]);
	add(page.class_gates.length, lens_record_kinds.gates);
	return counts.filter((c) => c.count > 0);
};

/**
 * Counts as a few words, each with its noun: "2 consumers, 1 hold". A side of the
 * dependencies says its dev ones apart: "5 consumers, 12 more for development", or
 * "3 consumers for development" where every one is.
 */
export const project_counts_text = (counts: Array<ProjectCount>): string =>
	counts
		.map(({ count, one, many, dev = 0 }) => {
			const noun = (n: number): string => `${n} ${n === 1 ? one : many}`;
			if (dev === 0) return noun(count);
			if (dev === count) return `${noun(count)} for development`;
			return `${noun(count - dev)}, ${dev} more for development`;
		})
		.join(', ');

/**
 * A legend's label as it reads inside a sentence: its first letter lowercased,
 * unless it opens with an initialism (`CI`), which stays as written.
 */
export const label_in_sentence = (label: string): string =>
	/^[A-Z]{2}/.test(label) ? label : label.charAt(0).toLowerCase() + label.slice(1);

/** Builds a project's page from the snapshot and the data pages. */
export const project_page = (project: StackProject): ProjectPage => {
	const used_by = project_used_by(project);
	const uses = project_uses(project);
	const repos = project_repos(project);
	const lens = project_lens(project);
	const class_gates = gates.flatMap((gate) => {
		if (gate.where_class === undefined || lens.gates.includes(gate)) return [];
		const members = repos.filter(repo_classes[gate.where_class].has);
		return members.length > 0 ? [{ gate, repos: members }] : [];
	});
	const titles: Record<string, string> = project_lens_sections(lens);
	if (used_by.length > 0) titles.used_by = 'What uses it';
	if (uses.length > 0) titles.uses = 'What it uses';
	if (repos.some((repo) => repo.third_party.length > 0)) {
		titles.third_party = 'What it declares from outside the stack';
	}
	if (repos.length > 0) titles.commands = 'Its check script and CI';
	if (class_gates.length > 0) titles.gates = 'Gates';
	const sections: Record<string, string> = {};
	for (const id of PROJECT_SECTIONS) {
		if (titles[id] !== undefined) sections[id] = titles[id];
	}
	return {
		project,
		facets: project_facets(project),
		used_by,
		uses,
		repos,
		class_gates,
		lens,
		sections,
		counts: project_counts({ used_by, uses, class_gates, lens })
	};
};

/** Every project's page, in the stack page's order. */
export const project_pages: Array<ProjectPage> = stack_projects.map(project_page);
