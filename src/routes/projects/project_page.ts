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
import { dep_reach, type ReachedProject } from './dep_reach.ts';
import {
	lens_record_keys,
	lens_record_kinds,
	project_lens,
	project_lens_sections,
	type ProjectLens
} from './project_lens.ts';
import { repo_classes } from './repo_classes.ts';
import { project_reads, reads_place_count, site_reads, type RepoReads } from './site_reads.ts';
import {
	project_facets,
	project_repos,
	project_used_by,
	project_uses,
	stack_snapshot
} from './stack_data.ts';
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
	/** The projects that reach it only through one of its consumers. */
	reached: Array<ReachedProject>;
	/** What its repos declare a dependency on, strongest kind first. */
	uses: Array<StackDepEdge>;
	repos: Array<StackRepo>;
	/**
	 * The gates whose row speaks of a class of repos that one of its repos is in, and
	 * that the lens does not already hold for naming the project.
	 */
	class_gates: Array<{ gate: Gate; repos: Array<StackRepo> }>;
	lens: ProjectLens;
	/** What this site's data cites and probes in its repos, leaving out a repo with neither. */
	reads: Array<RepoReads>;
	/** Each section's title by its anchor, in page order, leaving out an empty one. */
	sections: Record<string, string>;
	/**
	 * What the page lists, as counts in page order, leaving out a kind it has none of:
	 * the projects on each side of its dependencies, and every record the lens and the
	 * class gates bring. A repo's docs, what it declares from outside the stack, and what
	 * its check script and CI run are not counted.
	 */
	counts: Array<ProjectCount>;
}

/**
 * The anchors of a project page's sections, in page order: how the repo is checked, its
 * docs and who consumes it first, since a session about to change the repo needs those,
 * then what the data pages say of it, and last what this site reads of its files.
 */
const PROJECT_SECTIONS = [
	'commands',
	'docs',
	'used_by',
	'uses',
	'third_party',
	'opening',
	'holds',
	'oracles',
	'gates',
	'actions',
	'moved',
	'values',
	'verify',
	'reads'
] as const;

/** A section of a project's page, by its anchor. */
export type ProjectSectionId = (typeof PROJECT_SECTIONS)[number];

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
			dev: dep_side_projects(page.used_by, 'from').dev.length
		},
		{
			section: 'uses',
			count: dep_edge_projects(page.uses, 'to').length,
			one: 'dependency',
			many: 'dependencies',
			dev: dep_side_projects(page.uses, 'to').dev.length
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

/** The projects at the other end of a list of edges, those declared only for development or a build apart. */
export interface DepSideProjects {
	/** Declared in a table a release uses: runtime, peer or optional. */
	declared: Array<string>;
	/** Declared only for development or a build. */
	dev: Array<string>;
}

/** The projects on one side of a list of edges, each once, split by whether any edge declares it for more than development. */
export const dep_side_projects = (
	edges: Array<StackDepEdge>,
	side: 'from' | 'to'
): DepSideProjects => {
	const declared = dep_edge_projects(
		edges.filter((e) => !dep_edge_is_dev(e)),
		side
	);
	return {
		declared,
		dev: dep_edge_projects(edges, side).filter((project) => !declared.includes(project))
	};
};

/** Gates that the same repos of a project share with every repo of a class, by those repos. */
export interface ClassGateGroup {
	repos: Array<StackRepo>;
	gates: Array<Gate>;
}

/** The gates that reach a page by a class of repos, grouped by which of the project's repos they hold. */
export const class_gate_groups = (
	class_gates: ProjectPage['class_gates']
): Array<ClassGateGroup> => {
	const groups: Array<ClassGateGroup> = [];
	for (const { gate, repos } of class_gates) {
		const group = groups.find(
			(g) => g.repos.length === repos.length && g.repos.every((repo) => repos.includes(repo))
		);
		if (group) group.gates.push(gate);
		else groups.push({ repos, gates: [gate] });
	}
	return groups;
};

/** A column of the index's table of projects: what it counts, and where a project's page lists them. */
export interface ProjectColumn {
	id: string;
	label: string;
	/** What the column counts, for the header's title. */
	meaning: string;
	section: ProjectSectionId;
}

/**
 * The columns of the index's table, in the order of a project page's sections: one for
 * each section a count belongs to, and two for what this site reads of the project's repos.
 */
export const project_columns: Array<ProjectColumn> = [
	{
		id: 'used_by',
		label: 'Used by',
		meaning: 'Stack projects whose manifests declare a dependency on it',
		section: 'used_by'
	},
	{
		id: 'uses',
		label: 'Uses',
		meaning: 'Stack projects its manifests declare a dependency on',
		section: 'uses'
	},
	{
		id: 'opening',
		label: 'Opening',
		meaning: 'Paragraphs of the coherence opening that name it',
		section: 'opening'
	},
	{
		id: 'holds',
		label: 'Holds',
		meaning: 'Failures and holds of the coherence grid that name it',
		section: 'holds'
	},
	{
		id: 'oracles',
		label: 'Comparisons',
		meaning: 'Oracle comparisons that name it',
		section: 'oracles'
	},
	{
		id: 'gates',
		label: 'Gates',
		meaning: 'Gates and CI gaps that name it, or reach it through a class of repos',
		section: 'gates'
	},
	{
		id: 'actions',
		label: 'Kept actions',
		meaning: 'Actions kept with a person that name it',
		section: 'actions'
	},
	{
		id: 'moved',
		label: 'Moved rules',
		meaning: 'Rules that moved down that name it',
		section: 'moved'
	},
	{
		id: 'values',
		label: 'Values',
		meaning: 'Records of the values page that name it',
		section: 'values'
	},
	{
		id: 'verify',
		label: 'Verify',
		meaning: 'Lines of the verify page that name it',
		section: 'verify'
	},
	{
		id: 'cited',
		label: 'Cited',
		meaning: 'Files and headings of its repos that a record of this site cites',
		section: 'reads'
	},
	{
		id: 'probes',
		label: 'Probes',
		meaning: 'Probes this site holds its repos to',
		section: 'reads'
	}
];

/** One cell of the index's table: a count, and for a side of the dependencies how many of it are for development only. */
export interface ProjectCell {
	count: number;
	dev?: number;
}

/** A project's row of the index's table, a cell for each of `project_columns`. */
export const project_row = (
	page: Pick<ProjectPage, 'counts' | 'reads'>
): Record<string, ProjectCell> => {
	const row: Record<string, ProjectCell> = {};
	for (const column of project_columns) {
		if (column.id === 'cited') {
			row[column.id] = { count: page.reads.reduce((sum, r) => sum + reads_place_count(r), 0) };
		} else if (column.id === 'probes') {
			row[column.id] = { count: page.reads.reduce((sum, r) => sum + r.probes.length, 0) };
		} else {
			const counted = page.counts.filter((c) => c.section === column.section);
			row[column.id] = {
				count: counted.reduce((sum, c) => sum + c.count, 0),
				dev: counted.reduce((sum, c) => sum + (c.dev ?? 0), 0)
			};
		}
	}
	return row;
};

// every project's page asks, so the data's links and probes are grouped once
const all_reads = site_reads();

/** Builds a project's page from the snapshot and the data pages. */
export const project_page = (project: StackProject): ProjectPage => {
	const used_by = project_used_by(project);
	const uses = project_uses(project);
	const repos = project_repos(project);
	const lens = project_lens(project);
	const reads = project_reads(project, all_reads);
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
	if (repos.some((repo) => repo.docs.length > 0)) titles.docs = 'Its own docs';
	if (class_gates.length > 0) titles.gates = 'Gates';
	if (reads.length > 0) titles.reads = 'What this site reads of it';
	const sections: Record<string, string> = {};
	for (const id of PROJECT_SECTIONS) {
		if (titles[id] !== undefined) sections[id] = titles[id];
	}
	return {
		project,
		facets: project_facets(project),
		used_by,
		reached: dep_reach(stack_snapshot.edges, project.name),
		uses,
		repos,
		class_gates,
		lens,
		reads,
		sections,
		counts: project_counts({ used_by, uses, class_gates, lens })
	};
};

/** Every project's page, in the stack page's order. */
export const project_pages: Array<ProjectPage> = stack_projects.map(project_page);
