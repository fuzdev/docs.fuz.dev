/**
 * Whether a text or a record names a stack project or links it: the one rule
 * the project lens, the oracle groups, the pages that link a line to its
 * projects, and the tests share. It reads the list of projects and none of
 * the data pages, so a page can ask it without loading them.
 *
 * A record is searched whole, every string in it, so no field can be left
 * out. A record's probes are the exception: their strings are commands and
 * paths, where a project's name is only a word in a command, so a probe
 * counts by the repo it is of and nothing else.
 *
 * @module
 */

import { escape_regexp } from '@fuzdev/fuz_util/regexp.ts';

import type { Probe } from '#routes/probe.ts';
import { STACK_OWNER, stack_projects, type StackProject } from '#routes/stack_projects.ts';

// the url of an mdz link, which is searched for a repo and never for a name
const LINK_URL = /\]\(([^)\s]*)\)/g;

// a name stands alone: not inside a longer name, a host, a path or a file name
const NAME_BEFORE = '(?<![\\w.\\-/@])';
const NAME_AFTER = '(?![\\w\\-]|\\.[a-z])';

interface ProjectMatcher {
	name: RegExp;
	repos: Array<RegExp>;
	routes: ReadonlyArray<string>;
}

const matchers: Map<StackProject, ProjectMatcher> = new Map();

const to_matcher = (project: StackProject): ProjectMatcher => {
	let matcher = matchers.get(project);
	if (!matcher) {
		const name = escape_regexp(project.name);
		matcher = {
			// the bare name, or the name as a package under the stack's npm scope
			name: new RegExp(`(?:${NAME_BEFORE}|@${STACK_OWNER}/)${name}${NAME_AFTER}`),
			repos: project.repos.map(
				(repo) => new RegExp(`github\\.com/${STACK_OWNER}/${escape_regexp(repo)}${NAME_AFTER}`)
			),
			routes: project.routes ?? []
		};
		matchers.set(project, matcher);
	}
	return matcher;
};

/**
 * Whether a text names a project or links it.
 *
 * A name counts as a whole lowercase word, so `fuz` is not found in `fuz_schema`,
 * `fuz-stack`, `fuz.dev` or `Fuz`, and never inside a link's url, where only a repo
 * of the project or a route of this site that renders it counts. A project whose
 * name is an ordinary word (`corpora`) is found wherever the word is written.
 */
export const text_mentions_project = (text: string, project: StackProject): boolean => {
	const matcher = to_matcher(project);
	const urls = Array.from(text.matchAll(LINK_URL), (m) => m[1]!);
	if (matcher.name.test(text.replace(LINK_URL, ']()'))) return true;
	return urls.some(
		(url) =>
			matcher.repos.some((repo) => repo.test(url)) ||
			matcher.routes.some((route) => url === route || url.startsWith(`${route}/`))
	);
};

/** The key a record keeps its probes under, at any depth. */
const PROBES_KEY = 'probes';

/** Every string in a record, however deep, leaving out its probes. */
export const record_strings = (record: unknown, strings: Array<string> = []): Array<string> => {
	if (typeof record === 'string') {
		strings.push(record);
	} else if (Array.isArray(record)) {
		for (const item of record) record_strings(item, strings);
	} else if (typeof record === 'object' && record !== null) {
		for (const [key, value] of Object.entries(record)) {
			if (key !== PROBES_KEY) record_strings(value, strings);
		}
	}
	return strings;
};

/** The repo of every probe in a record, however deep. */
export const record_probe_repos = (record: unknown, repos: Array<string> = []): Array<string> => {
	if (Array.isArray(record)) {
		for (const item of record) record_probe_repos(item, repos);
	} else if (typeof record === 'object' && record !== null) {
		for (const [key, value] of Object.entries(record)) {
			if (key === PROBES_KEY && Array.isArray(value)) {
				for (const probe of value as Array<Probe>) repos.push(probe.repo);
			} else {
				record_probe_repos(value, repos);
			}
		}
	}
	return repos;
};

/** Whether any string in a record names a project or links it, or a probe in it is of one of its repos. */
export const record_mentions_project = (record: unknown, project: StackProject): boolean =>
	record_strings(record).some((text) => text_mentions_project(text, project)) ||
	record_probe_repos(record).some((repo) => project.repos.includes(repo));

/**
 * The projects a record names or links, in the stack page's order: the ones whose
 * pages list the record, so a link from a record to its projects and a project's
 * page never disagree.
 */
export const record_projects = (record: unknown): Array<StackProject> => {
	const strings = record_strings(record);
	const repos = record_probe_repos(record);
	const projects: ReadonlyArray<StackProject> = stack_projects;
	return projects.filter(
		(project) =>
			strings.some((text) => text_mentions_project(text, project)) ||
			repos.some((repo) => project.repos.includes(repo))
	);
};
