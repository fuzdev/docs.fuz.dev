/**
 * Which files of a repo are its docs, and what each is called, for the
 * snapshot task, with the groups a project's page lists them in. Pure, so the
 * rule can be tested without a checkout.
 *
 * The rule goes by a file's name and place and judges nothing: a repo that
 * keeps docs somewhere else has none of them here, and `snapshot_notes.docs`
 * says so where the list is shown.
 *
 * @module
 */

import { markdown_headings } from '#routes/evidence.ts';
import type { StackDoc } from './stack_snapshot.ts';

/** The directories whose Markdown is a repo's docs. */
const DOCS_DIRS: ReadonlyArray<string> = ['docs/', 'src/docs/'];

/** The files an agent loads for the directory they are in, wherever that is. */
const AGENT_FILES: ReadonlySet<string> = new Set(['CLAUDE.md', 'SKILL.md']);

/** Directories of files that are data or another project's, and not docs of the repo. */
const FOREIGN_DIRS: ReadonlySet<string> = new Set(['fixtures', 'vendor', 'collections']);

/**
 * The paths among a repo's files that are its docs: Markdown at the root other than the
 * changelog, Markdown under a docs directory, and an agent file in any directory.
 */
export const stack_doc_paths = (paths: Iterable<string>): Array<string> =>
	[...paths]
		.filter((path) => {
			if (!path.endsWith('.md')) return false;
			const dirs = path.split('/');
			const name = dirs.pop()!;
			if (dirs.some((dir) => dir.startsWith('.') || FOREIGN_DIRS.has(dir))) return false;
			return (
				AGENT_FILES.has(name) ||
				(dirs.length === 0 && name !== 'CHANGELOG.md') ||
				DOCS_DIRS.some((dir) => path.startsWith(dir))
			);
		})
		.toSorted((a, b) => a.localeCompare(b, 'en'));

/** A Markdown file's first top-level heading, or `null` when it has none. */
export const markdown_title = (markdown: string): string | null =>
	markdown_headings(markdown).find((heading) => heading.level === 1)?.text ?? null;

/** A doc's title, or `null` where it only repeats the repo's name or its directory's, which the path already says. */
export const stack_doc_title = (doc: StackDoc, repo: string): string | null => {
	const dir = doc.path.split('/').at(-2);
	return doc.title === repo || doc.title === dir ? null : doc.title;
};

/** Docs of one repo that a page lists together. */
export interface StackDocGroup {
	label: string;
	docs: Array<StackDoc>;
}

// the two files a reader opens a repo by, ahead of the rest at its root
const ROOT_FIRST: ReadonlyArray<string> = ['README.md', 'CLAUDE.md'];

/** A repo's docs by where they are, leaving out an empty group: the root's, the docs directory's, and each directory's own. */
export const stack_doc_groups = (docs: ReadonlyArray<StackDoc>): Array<StackDocGroup> => {
	const at_root = docs.filter((doc) => !doc.path.includes('/'));
	const in_docs = docs.filter((doc) => DOCS_DIRS.some((dir) => doc.path.startsWith(dir)));
	return [
		{
			label: 'At the root',
			docs: [
				...ROOT_FIRST.flatMap((path) => at_root.filter((doc) => doc.path === path)),
				...at_root.filter((doc) => !ROOT_FIRST.includes(doc.path))
			]
		},
		{ label: 'In its docs directory', docs: in_docs },
		{
			label: 'For one directory',
			docs: docs.filter((doc) => !at_root.includes(doc) && !in_docs.includes(doc))
		}
	].filter((group) => group.docs.length > 0);
};
