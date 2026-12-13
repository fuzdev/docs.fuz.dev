import { describe, test, assert } from 'vitest';
import type { FsReadDir } from '@fuzdev/gro/fs.ts';
import type { SpawnProgram } from '@fuzdev/gro/spawn.ts';

import {
	STACK_PAGE_DATA,
	STACK_PAGE_REPO,
	STACK_REF,
	stack_page_read,
	StackReadError,
	type StackReadDeps
} from '#routes/projects/stack_read.ts';

const COMMIT = 'a'.repeat(40);

const DATA = {
	stack_layers: [{ name: 'apps', pieces: [{ name: 'alpha', languages: ['ts'], status: 'ready' }] }],
	foundation_groups: [],
	STACK_STATUSES: { ready: { label: 'ready', description: 'usable' } },
	STACK_LANGUAGES: { ts: { label: 'TypeScript' } }
};

// a git that answers `rev-parse` with `COMMIT`, and `ls-tree` and `show` from `files`, keyed by
// `<commit>:<path>`
const create_deps = (
	files: Record<string, string>,
	calls: Array<ReadonlyArray<string>> = []
): StackReadDeps => {
	const git = {
		out: async (args: ReadonlyArray<string>) => {
			calls.push(args);
			if (args[0] === 'rev-parse') {
				return { kind: 'exited', code: 0, stdout: `${COMMIT}\n`, stderr: '' };
			}
			if (args[0] === 'ls-tree') {
				// `ls-tree --name-only <commit> -- <path>`: the path if the commit has it, else nothing
				const path = args.at(-1)!;
				const stdout = files[`${args[2]}:${path}`] === undefined ? '' : `${path}\n`;
				return { kind: 'exited', code: 0, stdout, stderr: '' };
			}
			const text = args[0] === 'show' ? files[args[1]!] : undefined;
			return text === undefined
				? { kind: 'exited', code: 128, stdout: '', stderr: `fatal: no ${args[1]}` }
				: { kind: 'exited', code: 0, stdout: text, stderr: '' };
		}
	} as unknown as SpawnProgram;
	const repos_dir = {
		path: '/repos',
		exists: async () => true,
		dir: (name: string) => ({ path: `/repos/${name}` })
	} as unknown as FsReadDir;
	return { repos_dir, git, cargo: git };
};

describe('stack_page_read', () => {
	test("reads the page's JSON at its repo's main branch, with that commit", async () => {
		const calls: Array<ReadonlyArray<string>> = [];
		const deps = create_deps({ [`${COMMIT}:${STACK_PAGE_DATA}`]: JSON.stringify(DATA) }, calls);
		const { commit, data } = await stack_page_read(deps);
		assert.strictEqual(commit, COMMIT);
		assert.deepEqual(data.stack_layers, DATA.stack_layers);
		assert.deepEqual(data.STACK_STATUSES, DATA.STACK_STATUSES);
		assert.deepEqual(data.STACK_LANGUAGES, DATA.STACK_LANGUAGES);
		assert.deepEqual(calls[0], ['rev-parse', '--verify', `${STACK_REF}^{commit}`]);
		assert.deepEqual(calls.at(-1), ['show', `${COMMIT}:${STACK_PAGE_DATA}`]);
	});

	test('refuses JSON that does not parse, naming the file', async () => {
		const deps = create_deps({ [`${COMMIT}:${STACK_PAGE_DATA}`]: '{"stack_layers": [' });
		const error = await stack_page_read(deps).catch((e: unknown) => e);
		assert.instanceOf(error, StackReadError);
		assert.include(error.message, `${STACK_PAGE_REPO}/${STACK_PAGE_DATA}`);
	});

	test('refuses data the schema does not take', async () => {
		const { STACK_LANGUAGES: _, ...rest } = DATA;
		const deps = create_deps({ [`${COMMIT}:${STACK_PAGE_DATA}`]: JSON.stringify(rest) });
		const error = await stack_page_read(deps).catch((e: unknown) => e);
		assert.instanceOf(error, Error);
	});

	test('refuses a page whose main branch has no JSON, saying to commit and push it', async () => {
		const calls: Array<ReadonlyArray<string>> = [];
		const error = await stack_page_read(create_deps({}, calls)).catch((e: unknown) => e);
		assert.instanceOf(error, StackReadError);
		assert.strictEqual(
			error.message,
			`${STACK_PAGE_REPO}: ${STACK_REF} has no ${STACK_PAGE_DATA}; ` +
				'generate it there with gro gen, then commit and push it'
		);
		assert.ok(!calls.some((args) => args[0] === 'show'));
	});
});
