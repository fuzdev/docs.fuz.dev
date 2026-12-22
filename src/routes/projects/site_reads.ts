/**
 * What this site reads of each stack repo: the files and headings its data
 * pages cite, and the probes they hold the repo to, each with the records
 * that rest on it. A record names a heading by its fragment and a probe
 * names a string of a script or a file, so renaming the heading or changing
 * the string breaks the record, and a session working in that repo cannot
 * see this site from there. Computed from the data files' own lists of
 * links and probes, so nothing is added.
 *
 * @module
 */

import { coherence_entries, coherence_probes } from '#routes/coherence/coherence.ts';
import type { DataPagePath } from '#routes/data_pages.ts';
import { evidence_target_parse, mdz_references, type EvidenceEntry } from '#routes/evidence.ts';
import { glossary_entries } from '#routes/glossary/glossary.ts';
import type { PlacedProbeEntry, Probe } from '#routes/probe.ts';
import { STACK_OWNER, stack_projects, type StackProject } from '#routes/stack_projects.ts';
import { values_entries, values_probes } from '#routes/values/values.ts';
import { verify_entries, verify_probes } from '#routes/verify/verify.ts';

/** A record of this site, as a reader would name it, and where it is shown. */
export interface SiteRecord {
	label: string;
	path: DataPagePath;
	anchor?: string;
}

/** One place in a file that records cite: the file itself, or a heading of it by its fragment. */
export interface CitedPlace {
	fragment: string | null;
	/** The records that cite it, each once, in the data's order. */
	records: Array<SiteRecord>;
}

/** One file of a repo that records cite, with each place in it. */
export interface CitedFile {
	/** The file's path in the repo. A link to the repo itself is one to its `README.md`. */
	path: string;
	/** The file as a whole first, then each heading in the order the data first cites it. */
	places: Array<CitedPlace>;
}

/** One probe of a repo, with the records that carry it. */
export interface ProbedText {
	probe: Probe;
	records: Array<SiteRecord>;
}

/** Everything this site reads of one repo. */
export interface RepoReads {
	repo: string;
	/** By path. */
	files: Array<CitedFile>;
	/** In the data's order, a probe that several records carry once. */
	probes: Array<ProbedText>;
}

const same_record = (a: SiteRecord, b: SiteRecord): boolean =>
	a.label === b.label && a.path === b.path && a.anchor === b.anchor;

const add_record = (records: Array<SiteRecord>, record: SiteRecord): void => {
	if (!records.some((r) => same_record(r, record))) records.push(record);
};

const to_record = ({ label, path, anchor }: SiteRecord): SiteRecord =>
	anchor === undefined ? { label, path } : { label, path, anchor };

/**
 * Groups links and probes by the repo they are of. A link counts when it leads to a file
 * of a repo under the stack's owner: a link to a page of this site or to another site is
 * no repo's file.
 */
export const repo_reads = (
	entries: ReadonlyArray<EvidenceEntry>,
	probes: ReadonlyArray<PlacedProbeEntry>
): Map<string, RepoReads> => {
	const by_repo: Map<string, RepoReads> = new Map();
	const reads_of = (repo: string): RepoReads => {
		let reads = by_repo.get(repo);
		if (!reads) by_repo.set(repo, (reads = { repo, files: [], probes: [] }));
		return reads;
	};
	for (const entry of entries) {
		for (const reference of mdz_references(entry.content)) {
			const target = evidence_target_parse(reference);
			if (target.kind !== 'repo_file' || target.owner !== STACK_OWNER) continue;
			const reads = reads_of(target.repo);
			let file = reads.files.find((f) => f.path === target.path);
			if (!file) reads.files.push((file = { path: target.path, places: [] }));
			let place = file.places.find((p) => p.fragment === target.fragment);
			if (!place) file.places.push((place = { fragment: target.fragment, records: [] }));
			add_record(place.records, to_record(entry));
		}
	}
	for (const entry of probes) {
		const reads = reads_of(entry.probe.repo);
		const key = JSON.stringify(entry.probe);
		let probed = reads.probes.find((p) => JSON.stringify(p.probe) === key);
		if (!probed) reads.probes.push((probed = { probe: entry.probe, records: [] }));
		add_record(probed.records, to_record(entry));
	}
	for (const reads of by_repo.values()) {
		reads.files.sort((a, b) => a.path.localeCompare(b.path, 'en'));
		// the file as a whole leads its headings
		for (const file of reads.files) {
			file.places.sort((a, b) => Number(a.fragment !== null) - Number(b.fragment !== null));
		}
	}
	return by_repo;
};

/** What this site's data reads of every repo, by the repo's name. */
export const site_reads = (): Map<string, RepoReads> =>
	repo_reads(
		[...coherence_entries(), ...values_entries(), ...verify_entries(), ...glossary_entries()],
		[...coherence_probes(), ...values_probes(), ...verify_probes()]
	);

/** What the site reads of a project's repos, in the project's own order, leaving out a repo it reads nothing of. */
export const project_reads = (
	project: StackProject,
	reads: Map<string, RepoReads> = site_reads()
): Array<RepoReads> => project.repos.flatMap((repo) => reads.get(repo) ?? []);

/** Every repo the site reads something of, in the stack page's order of projects. */
export const stack_reads = (reads: Map<string, RepoReads> = site_reads()): Array<RepoReads> => {
	const projects: ReadonlyArray<StackProject> = stack_projects;
	return projects.flatMap((project) => project_reads(project, reads));
};

/** What this site reads of one file of a repo, or of all its CI steps together. */
export interface FileReads {
	/** The file's path, or `null` for probes that any workflow of the repo may answer. */
	path: string | null;
	places: Array<CitedPlace>;
	probes: Array<ProbedText>;
}

// the file whose text a probe reads
const probe_path = (probe: Probe): string | null => {
	if (probe.kind === 'file') return probe.path;
	if (probe.kind === 'check_script') return 'package.json';
	return probe.file === undefined ? null : `.github/workflows/${probe.file}`;
};

/** What the site reads of a repo by the file it is in, by path, with what names no one file last. */
export const reads_by_file = (reads: RepoReads): Array<FileReads> => {
	const by_path: Map<string | null, FileReads> = new Map();
	const file_of = (path: string | null): FileReads => {
		let file = by_path.get(path);
		if (!file) by_path.set(path, (file = { path, places: [], probes: [] }));
		return file;
	};
	for (const { path, places } of reads.files) file_of(path).places.push(...places);
	for (const probed of reads.probes) file_of(probe_path(probed.probe)).probes.push(probed);
	return [...by_path.values()].toSorted((a, b) =>
		a.path === null || b.path === null
			? Number(a.path === null) - Number(b.path === null)
			: a.path.localeCompare(b.path, 'en')
	);
};

/** How many places a repo's files are cited at: each file and each heading once. */
export const reads_place_count = (reads: RepoReads): number =>
	reads.files.reduce((sum, file) => sum + file.places.length, 0);

/** A link to a file of a repo at its main branch, at a heading when a fragment is given. */
export const cited_place_url = (repo: string, path: string, fragment: string | null): string =>
	`https://github.com/${STACK_OWNER}/${repo}/blob/main/${path}` +
	(fragment === null ? '' : `#${encodeURIComponent(fragment)}`);
