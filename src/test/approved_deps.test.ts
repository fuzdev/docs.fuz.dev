import { describe, test, assert } from 'vitest';

import {
	approved_list_exempt,
	approved_list_names,
	approved_lists,
	third_party_is_listed,
	third_party_unlisted
} from '#routes/projects/approved_deps.ts';
import { stack_snapshot } from '#routes/projects/stack_data.ts';
import { skill_file_text } from '#routes/skills/skill_files.ts';

describe('approved_list_names', () => {
	const doc = [
		'# Approved',
		'',
		'Prefer `std`, then this list.',
		'',
		'## The list',
		'',
		'**Core** — `serde`, `serde_json` (takes `float_roundtrip`)',
		'',
		'- `@scope/pkg` and `tower-http`',
		'',
		'**Not for app code**:',
		'',
		'- `prettier` is retired',
		'',
		'## Adding a dependency',
		'',
		'`left-pad` needs approval.'
	].join('\n');

	test('reads the backticked names of the list section alone', () => {
		const names = approved_list_names(doc);
		for (const name of ['serde', 'serde_json', '@scope/pkg', 'tower-http']) {
			assert.ok(names.has(name), name);
		}
		// before the section, and after it
		assert.ok(!names.has('std'));
		assert.ok(!names.has('left-pad'));
	});

	test('stops at what is not approved', () => {
		assert.ok(!approved_list_names(doc).has('prettier'));
	});

	// the rule is wider than the list, which the module says
	test('reads a word of a note as a name too', () => {
		assert.ok(approved_list_names(doc).has('float_roundtrip'));
	});

	test('a document with no list section gives no names', () => {
		assert.strictEqual(approved_list_names('# Approved\n\n`serde`\n').size, 0);
	});
});

describe('approved_lists', () => {
	test('each list is read from its reference, and names what the stack is known to use', () => {
		assert.ok(third_party_is_listed({ name: 'serde', manifest: 'cargo' }));
		assert.ok(third_party_is_listed({ name: 'svelte', manifest: 'npm' }));
		assert.ok(!third_party_is_listed({ name: 'svelte', manifest: 'cargo' }));
		for (const list of Object.values(approved_lists)) assert.ok(list.names.size > 0, list.route);
	});

	test('a repo left to a list of its own is one the snapshot has, with a Cargo workspace', () => {
		for (const name of Object.keys(approved_list_exempt)) {
			const repo = stack_snapshot.repos.find((r) => r.repo === name);
			assert.ok(repo, name);
			assert.ok(repo.cargo, name);
		}
	});

	// the Rust list says it mirrors the union of the manifests, and that the list is what gets
	// fixed when the two disagree: so a crate it does not name fails here, where the list is kept
	test('every crate a stack repo declares outside its dev tables is named in the Rust list', () => {
		const unlisted = third_party_unlisted().filter(
			(dep) => approved_lists[dep.manifest].complete && dep.exempt === undefined
		);
		assert.deepEqual(
			unlisted.map((dep) => `${dep.repo}: ${dep.name}`),
			[],
			'name each in skills/fuz-stack/references/rust-dependencies.md, under "The list"'
		);
	});

	// the page and the test say what each list says of itself, so each sentence is held to its reference
	test('the references still say what this site says they say', () => {
		const rust = skill_file_text('skills/fuz-stack/references/rust-dependencies.md');
		const npm = skill_file_text('skills/fuz-stack/references/npm-dependencies.md');
		assert.ok(rust && npm);
		const plain = (text: string): string => text.replace(/\s+/g, ' ');
		// complete: a crate it lacks is a disagreement the list says to fix
		assert.include(plain(rust), "It mirrors the union of the workspaces' manifests");
		assert.include(plain(rust), 'the manifest is the fact and this list gets fixed');
		// the exemption: a workspace of another paradigm keeps its own list
		assert.include(plain(rust), 'a native window host');
		assert.include(plain(rust), 'keep their own lists');
		// not complete: what one repo's domain needs is left out
		assert.include(plain(npm), "leaves out what only one repo's domain needs");
		assert.ok(approved_lists.cargo.complete && !approved_lists.npm.complete);
	});

	test('an unlisted name carries why its repo is left to a list of its own, exactly where it is', () => {
		const unlisted = third_party_unlisted();
		for (const dep of unlisted) {
			assert.ok(!third_party_is_listed(dep), `${dep.repo}: ${dep.name}`);
			assert.strictEqual(dep.exempt, approved_list_exempt[dep.repo], `${dep.repo}: ${dep.name}`);
		}
		// counted a second way, from the snapshot, so a declaration the function drops fails here
		const declared = stack_snapshot.repos.flatMap((repo) =>
			repo.third_party.filter((dep) => !approved_lists[dep.manifest].names.has(dep.name))
		);
		assert.strictEqual(unlisted.length, declared.length);
	});
});
