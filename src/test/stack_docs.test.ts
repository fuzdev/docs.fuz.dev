import { describe, test, assert } from 'vitest';

import {
	markdown_title,
	stack_doc_groups,
	stack_doc_paths,
	stack_doc_title
} from '#routes/projects/stack_docs.ts';

describe('stack_doc_paths', () => {
	test('takes Markdown at the root, under a docs directory, and an agent file anywhere', () => {
		assert.deepEqual(
			stack_doc_paths([
				'src/docs/task.md',
				'README.md',
				'docs/deep/a.md',
				'crates/x/CLAUDE.md',
				'skills/y/SKILL.md',
				'CLAUDE.md'
			]),
			[
				'CLAUDE.md',
				'crates/x/CLAUDE.md',
				'docs/deep/a.md',
				'README.md',
				'skills/y/SKILL.md',
				'src/docs/task.md'
			]
		);
	});

	test("leaves out the changelog, a README below the root, and what is not the repo's own doc", () => {
		assert.deepEqual(
			stack_doc_paths([
				'CHANGELOG.md',
				'crates/x/README.md',
				'src/lib/docs/a.md',
				'docs/a.txt',
				'docs/fixtures/a.md',
				'vendor/x/CLAUDE.md',
				'collections/x/CLAUDE.md',
				'.github/CLAUDE.md'
			]),
			[]
		);
	});
});

describe('markdown_title', () => {
	test('is the first top-level heading outside a code block, without its markup', () => {
		assert.strictEqual(
			markdown_title(
				'---\nname: x\n---\n\n```bash\n# a comment\n```\n\n## Early\n\n# The `x` [tool](./x.md) <img src="a.svg">\n'
			),
			'The `x` tool'
		);
	});

	test('is null for a file with none', () => {
		assert.strictEqual(markdown_title('text\n\n## Only a section\n'), null);
	});
});

describe('stack_doc_title', () => {
	test('leaves out a title that is the repo or the directory the doc is in', () => {
		assert.isNull(stack_doc_title({ path: 'README.md', title: 'alpha' }, 'alpha'));
		assert.isNull(stack_doc_title({ path: 'crates/x/CLAUDE.md', title: 'x' }, 'alpha'));
		assert.strictEqual(stack_doc_title({ path: 'docs/x.md', title: 'x' }, 'alpha'), 'x');
		assert.isNull(stack_doc_title({ path: 'docs/x.md', title: null }, 'alpha'));
	});
});

describe('stack_doc_groups', () => {
	const docs = ['ADVANCED.md', 'CLAUDE.md', 'crates/x/CLAUDE.md', 'docs/a.md', 'README.md'].map(
		(path) => ({ path, title: null })
	);

	test('opens with the README and the root agent file, and lists each doc once', () => {
		assert.deepEqual(
			stack_doc_groups(docs).map((group) => group.docs.map((doc) => doc.path)),
			[['README.md', 'CLAUDE.md', 'ADVANCED.md'], ['docs/a.md'], ['crates/x/CLAUDE.md']]
		);
	});

	test('leaves out an empty group', () => {
		assert.strictEqual(stack_doc_groups([docs[0]!]).length, 1);
		assert.deepEqual(stack_doc_groups([]), []);
	});
});
