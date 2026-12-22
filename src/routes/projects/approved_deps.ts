/**
 * The fuz-stack skill's lists of approved dependencies, read from the skill's
 * own Markdown, and whether a package or crate a stack repo declares is
 * named there. The Rust list says it mirrors the union of the workspaces'
 * manifests, so a crate a repo declares and the list does not name is a
 * disagreement the list says to fix, and a test fails on one. The npm list
 * says it leaves out what only one repo's domain needs, so a package it
 * does not name is shown and fails nothing.
 *
 * A name is read as any backticked word of the reference's list section that
 * is shaped like a package or crate name. That is wider than the list: a
 * feature flag or a type the notes mention is read as a name too, and so is
 * a crate the notes name only to rule out. So "named" is weaker than
 * "approved": it catches a dependency the list has never heard of, and not
 * one the list argues against.
 *
 * @module
 */

import { skill_file_text } from '#routes/skills/skill_files.ts';

import { stack_snapshot } from './stack_data.ts';
import type { StackThirdParty } from './stack_snapshot.ts';

/** The heading of the section of a reference that lists the approved names. */
const LIST_HEADING = '## The list';

/** A paragraph that opens a list of what is not approved, which ends the names. */
const NOT_APPROVED = /^\*\*Not for /m;

/** A backticked word shaped like a crate or an npm package, scoped or not. */
const NAME = /`((?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*)`/g;

/**
 * The names a reference's list section gives in backticks, up to the next section or to
 * a paragraph that opens what is not approved.
 *
 * @returns an empty set for a document with no list section
 */
export const approved_list_names = (markdown: string): Set<string> => {
	const start = markdown.indexOf(`\n${LIST_HEADING}\n`);
	if (start === -1) return new Set();
	let section = markdown.slice(start + LIST_HEADING.length + 2);
	const next = section.search(/^## /m);
	if (next !== -1) section = section.slice(0, next);
	const not_approved = section.search(NOT_APPROVED);
	if (not_approved !== -1) section = section.slice(0, not_approved);
	return new Set(Array.from(section.matchAll(NAME), (match) => match[1]!));
};

/** One of the skill's lists: the reference that holds it, and the names it gives. */
export interface ApprovedList {
	/** The route of this site that renders the reference. */
	route:
		| '/skills/fuz-stack/references/rust-dependencies'
		| '/skills/fuz-stack/references/npm-dependencies';
	/** Whether the list says it mirrors the manifests, so that a name it lacks is a disagreement to fix. */
	complete: boolean;
	names: Set<string>;
}

const read_list = (file: string): Set<string> => {
	const text = skill_file_text(file);
	if (text === undefined) throw new Error(`no skill file at ${file}`);
	const names = approved_list_names(text);
	if (names.size === 0)
		throw new Error(`${file} has no "${LIST_HEADING}" section with names in it`);
	return names;
};

/** The skill's list for each kind of manifest. */
export const approved_lists: Record<StackThirdParty['manifest'], ApprovedList> = {
	cargo: {
		route: '/skills/fuz-stack/references/rust-dependencies',
		complete: true,
		names: read_list('skills/fuz-stack/references/rust-dependencies.md')
	},
	npm: {
		route: '/skills/fuz-stack/references/npm-dependencies',
		complete: false,
		names: read_list('skills/fuz-stack/references/npm-dependencies.md')
	}
};

/**
 * The repos whose workspace the Rust list leaves to a list of its own, each with the
 * list's words for why: "Workspaces of another paradigm (a game, a native window host)
 * keep their own lists."
 */
export const approved_list_exempt: Record<string, string> = {
	zervo: 'a native window host, a workspace the list leaves to a list of its own'
};

/** Whether the skill's list for a manifest names a package or crate. */
export const third_party_is_listed = ({
	name,
	manifest
}: Pick<StackThirdParty, 'name' | 'manifest'>): boolean => approved_lists[manifest].names.has(name);

/** A package or crate a repo declares that the skill's list for its manifest does not name. */
export interface UnlistedThirdParty {
	repo: string;
	name: string;
	manifest: StackThirdParty['manifest'];
	/** Why the repo is left to a list of its own, when it is. */
	exempt?: string;
}

/** Every declaration, outside the dev tables, of a name the skill's lists do not give, in the snapshot's order. */
export const third_party_unlisted = (): Array<UnlistedThirdParty> =>
	stack_snapshot.repos.flatMap((repo) =>
		repo.third_party
			.filter((dep) => !third_party_is_listed(dep))
			.map(({ name, manifest }) => {
				const exempt = approved_list_exempt[repo.repo];
				return exempt === undefined
					? { repo: repo.repo, name, manifest }
					: { repo: repo.repo, name, manifest, exempt };
			})
	);
