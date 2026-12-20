/**
 * Whether a text names a stack project or links it: the one rule the project
 * lens, the oracle groups and the tests share. It reads the list of projects
 * and none of the data pages, so a page can ask it without loading them.
 *
 * @module
 */

import { escape_regexp } from '@fuzdev/fuz_util/regexp.ts';

import { STACK_OWNER, type StackProject } from '#routes/stack_projects.ts';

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
