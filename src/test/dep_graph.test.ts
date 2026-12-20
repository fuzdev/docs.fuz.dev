import { describe, test, assert } from 'vitest';

import { dep_graph } from '#routes/projects/dep_graph.ts';
import { stack_snapshot } from '#routes/projects/stack_data.ts';
import {
	dep_edge_is_dev,
	type DepKind,
	type StackDepEdge
} from '#routes/projects/stack_snapshot.ts';
import { stack_project_names } from '#routes/stack_projects.ts';

const edge = (from: string, to: string, kind: DepKind = 'runtime'): StackDepEdge => ({
	from,
	from_repo: from,
	to,
	manifest: 'npm',
	kind,
	via: [to]
});

describe('dep_graph', () => {
	test('a project is on the row below the lowest of its dependencies', () => {
		const graph = dep_graph(
			['app', 'ui', 'util', 'schema'],
			[edge('app', 'ui'), edge('app', 'schema'), edge('ui', 'util'), edge('util', 'schema')]
		);
		const layers = Object.fromEntries(graph.nodes.map((node) => [node.name, node.layer]));
		assert.deepEqual(layers, { schema: 0, util: 1, ui: 2, app: 3 });
		for (const node of graph.nodes) {
			assert.ok(node.x > 0 && node.x < graph.width, node.name);
			assert.ok(node.y > 0 && node.y < graph.height, node.name);
		}
	});

	test('an edge is implied when another declared path reaches the same project', () => {
		const graph = dep_graph(
			['app', 'ui', 'schema'],
			[edge('app', 'ui'), edge('app', 'schema'), edge('ui', 'schema')]
		);
		const implied = Object.fromEntries(graph.edges.map((e) => [`${e.from}|${e.to}`, e.implied]));
		assert.deepEqual(implied, { 'app|ui': false, 'app|schema': true, 'ui|schema': false });
	});

	test('a dev or build edge is left out, and a project with no other edge is not drawn', () => {
		const graph = dep_graph(
			['app', 'ui', 'docs'],
			[edge('app', 'ui', 'peer'), edge('docs', 'ui', 'dev'), edge('docs', 'app', 'build')]
		);
		assert.deepEqual(
			graph.nodes.map((node) => node.name),
			['app', 'ui']
		);
		assert.deepEqual(graph.unlinked, ['docs']);
		assert.strictEqual(graph.edges.length, 1);
	});

	test('two manifests of one pair are one edge, at the stronger kind', () => {
		const graph = dep_graph(
			['app', 'ui'],
			[edge('app', 'ui', 'peer_optional'), edge('app', 'ui', 'runtime')]
		);
		assert.deepEqual(graph.edges, [{ from: 'app', to: 'ui', kind: 'runtime', implied: false }]);
	});

	test('a cycle is drawn and the layout still ends', () => {
		const graph = dep_graph(['a', 'b'], [edge('a', 'b'), edge('b', 'a')]);
		assert.strictEqual(graph.nodes.length, 2);
		assert.strictEqual(graph.edges.length, 2);
	});

	// a node is made only for a named project, so such an edge would have no end to draw to
	test('an edge to or from a project that is not named is not drawn', () => {
		const graph = dep_graph(['a', 'b'], [edge('a', 'b'), edge('a', 'other'), edge('other', 'b')]);
		assert.deepEqual(graph.edges, [{ from: 'a', to: 'b', kind: 'runtime', implied: false }]);
		assert.deepEqual(
			graph.nodes.map((node) => node.name),
			['a', 'b']
		);
	});

	test('nothing to draw is an empty drawing', () => {
		const graph = dep_graph(['a'], []);
		assert.deepEqual(graph.nodes, []);
		assert.deepEqual(graph.unlinked, ['a']);
	});

	describe('of the snapshot', () => {
		const graph = dep_graph(stack_project_names, stack_snapshot.edges);
		const layer = new Map(graph.nodes.map((node) => [node.name, node.layer]));

		test('every pair declared outside the dev tables is drawn once', () => {
			const declared = new Set(
				stack_snapshot.edges.filter((e) => !dep_edge_is_dev(e)).map((e) => `${e.from}|${e.to}`)
			);
			assert.ok(declared.size > 0);
			assert.deepEqual(new Set(graph.edges.map((e) => `${e.from}|${e.to}`)), declared);
			assert.strictEqual(graph.edges.length, declared.size);
		});

		// the page says a line runs up to what a project depends on, which a cycle would break
		test('every dependency is on a row above what declares it', () => {
			for (const e of graph.edges) {
				assert.ok(layer.get(e.to)! < layer.get(e.from)!, `${e.from} -> ${e.to}`);
			}
		});

		test('every project is drawn or named as not drawn, and none is both', () => {
			assert.deepEqual(
				[...graph.nodes.map((node) => node.name), ...graph.unlinked].toSorted(),
				stack_project_names.toSorted()
			);
		});
	});
});
