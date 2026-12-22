import { describe, test, assert } from 'vitest';

import { dep_reach } from '#routes/projects/dep_reach.ts';
import type { DepKind, StackDepEdge } from '#routes/projects/stack_snapshot.ts';

const edge = (from: string, to: string, kind: DepKind = 'peer'): StackDepEdge => ({
	from,
	from_repo: from,
	to,
	manifest: 'npm',
	kind,
	via: [to]
});

describe('dep_reach', () => {
	test('lists what reaches a project through another, nearest first, and not its own consumers', () => {
		assert.deepEqual(dep_reach([edge('b', 'a'), edge('c', 'b'), edge('d', 'c')], 'a'), [
			{ name: 'c', through: ['b'], optional: false },
			{ name: 'd', through: ['c', 'b'], optional: false }
		]);
	});

	test('a dev dependency carries nothing on, and does not make a consumer direct', () => {
		assert.deepEqual(dep_reach([edge('b', 'a', 'dev'), edge('c', 'b')], 'a'), []);
		assert.deepEqual(dep_reach([edge('b', 'a'), edge('c', 'b'), edge('c', 'a', 'dev')], 'a'), [
			{ name: 'c', through: ['b'], optional: false }
		]);
	});

	test('prefers a required chain to a shorter optional one, and marks a chain that is only optional', () => {
		const edges = [
			edge('b', 'a'),
			edge('c', 'b'),
			edge('d', 'c'),
			edge('x', 'a', 'peer_optional'),
			edge('d', 'x'),
			edge('e', 'x')
		];
		assert.deepEqual(dep_reach(edges, 'a'), [
			{ name: 'c', through: ['b'], optional: false },
			{ name: 'd', through: ['c', 'b'], optional: false },
			{ name: 'e', through: ['x'], optional: true }
		]);
	});

	test('ends on a cycle, and never reaches the project itself', () => {
		assert.deepEqual(
			dep_reach([edge('b', 'a'), edge('c', 'b'), edge('a', 'c'), edge('b', 'c')], 'a').map(
				(reached) => reached.name
			),
			['c']
		);
	});
});
