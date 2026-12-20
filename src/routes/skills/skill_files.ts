/**
 * The skills' Markdown files as they are on disk, frontmatter included, for
 * the routes that serve each one as a file an agent can load.
 *
 * @module
 */

// each file's text by its path from the repo's root, read at build time
const files: Record<string, string> = import.meta.glob('/skills/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

/**
 * The text of one skill file.
 *
 * @param path - the file's path in this repo, as `skills/fuz-stack/SKILL.md`
 * @returns `undefined` for a path that names no skill file
 */
export const skill_file_text = (path: string): string | undefined => files[`/${path}`];

/** The headers a skill file is served with. */
export const SKILL_FILE_HEADERS = { 'content-type': 'text/markdown; charset=utf-8' };
