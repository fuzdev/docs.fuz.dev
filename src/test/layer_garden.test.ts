import { describe, test, assert } from 'vitest';

import {
	LAYER_GARDEN_MARK_SIZE,
	LAYER_GARDEN_SURFACE,
	layer_garden,
	layer_garden_thread_drop
} from '#routes/projects/layer_garden.ts';
import { stack_facets } from '#routes/projects/stack_data.ts';
import type { StackFacets } from '#routes/projects/stack_facets.ts';

const project = (name: string, layer: string): StackFacets['projects'][number] => ({
	name,
	layer,
	status: 'ready',
	languages: [],
	site: null
});

const facets: Pick<StackFacets, 'layers' | 'projects' | 'foundations'> = {
	layers: ['apps', 'kits', 'frontend', 'tools', 'base'],
	projects: [
		project('alpha', 'apps'),
		project('beta', 'kits'),
		project('gamma', 'kits'),
		project('delta', 'frontend'),
		project('epsilon', 'tools'),
		project('zeta', 'base')
	],
	foundations: [
		{ name: 'languages', items: ['TypeScript', 'Node', 'V8', 'Rust'] },
		{ name: 'OS', items: ['Linux'] }
	]
};

describe('layer_garden', () => {
	test('places each layer by its side of the surface, in order from the top', () => {
		const garden = layer_garden(facets);
		assert.deepEqual(
			garden.rows.map((row) => [row.layer, row.place]),
			[
				['apps', 'air'],
				['kits', 'air'],
				['frontend', 'surface'],
				['tools', 'soil'],
				['base', 'soil']
			]
		);
		for (const [index, row] of garden.rows.entries()) {
			if (index > 0) assert.isAbove(row.y, garden.rows[index - 1]!.y, row.layer);
			if (row.place === 'air') assert.isBelow(row.bottom, garden.ground, row.layer);
			if (row.place === 'soil') assert.isAtLeast(row.top, garden.soil_top, row.layer);
		}
		assert.deepEqual(
			garden.rows.filter((row) => row.place === 'soil').map((row) => row.depth),
			[0, 1]
		);
		assert.isBelow(garden.rows.at(-1)!.bottom, garden.rock_top + 1);
		assert.isBelow(garden.rock_top, garden.height);
	});

	test('places every project once, inside the drawing and clear of its neighbors', () => {
		const garden = layer_garden(facets);
		assert.deepEqual(
			garden.nodes.map((node) => node.name),
			facets.projects.map((p) => p.name)
		);
		for (const node of garden.nodes) {
			assert.isAbove(node.x, LAYER_GARDEN_MARK_SIZE / 2, node.name);
			assert.isBelow(node.x, garden.width - LAYER_GARDEN_MARK_SIZE / 2, node.name);
			assert.strictEqual(node.place, garden.rows.find((r) => r.layer === node.layer)!.place);
		}
		const [beta, gamma] = [garden.nodes[1]!, garden.nodes[2]!];
		assert.isAbove(gamma.x - beta.x, LAYER_GARDEN_MARK_SIZE);
	});

	test('a mark in the air rests on its thread, and one on the ground on the ground line', () => {
		const garden = layer_garden(facets);
		for (const node of garden.nodes) {
			const thread = garden.threads.find((t) => t.layer === node.layer);
			if (node.place === 'air') {
				assert.ok(thread, node.name);
				assert.closeTo(
					node.y + LAYER_GARDEN_MARK_SIZE / 2,
					thread.y + layer_garden_thread_drop(thread, node.x),
					0.1,
					node.name
				);
			} else {
				assert.isUndefined(thread, node.name);
			}
			if (node.place === 'surface') {
				assert.strictEqual(node.y + LAYER_GARDEN_MARK_SIZE / 2, garden.ground);
			}
		}
		assert.strictEqual(garden.stems.length, 2);
	});

	test('a thread hangs lowest in the middle and not at all at its ends', () => {
		const thread = { layer: 'apps', x1: 100, x2: 300, y: 50, sag: 8 };
		assert.strictEqual(layer_garden_thread_drop(thread, 100), 0);
		assert.strictEqual(layer_garden_thread_drop(thread, 300), 0);
		assert.strictEqual(layer_garden_thread_drop(thread, 200), 8);
	});

	test('lays the foundations side by side across the rock, a few items to a line', () => {
		const garden = layer_garden(facets);
		assert.deepEqual(
			garden.rocks.map((rock) => [rock.name, rock.lines]),
			[
				['languages', ['TypeScript, Node, V8,', 'Rust']],
				['OS', ['Linux']]
			]
		);
		const [languages, os] = [garden.rocks[0]!, garden.rocks[1]!];
		assert.isAtLeast(languages.x, 0);
		assert.isAbove(os.x, languages.x + languages.width);
		assert.isAtMost(os.x + os.width, garden.width);
		assert.isAbove(languages.width, os.width);
		for (const rock of garden.rocks) {
			assert.isAtLeast(rock.y, garden.rock_top, rock.name);
			assert.isAtMost(rock.y + rock.height, garden.height, rock.name);
		}
	});

	test('the rock is as tall as its longest group needs', () => {
		const short = layer_garden(facets);
		const items = Array.from({ length: 12 }, (_, index) => `item${index}`);
		const long = layer_garden({
			...facets,
			foundations: [{ name: 'protocols', items }, ...facets.foundations]
		});
		assert.strictEqual(long.rocks[0]!.lines.length, 4);
		assert.isAbove(long.rocks[0]!.height, short.rocks[0]!.height);
		assert.strictEqual(long.height - short.height, long.rocks[0]!.height - short.rocks[0]!.height);
		for (const rock of long.rocks) {
			assert.strictEqual(rock.height, long.rocks[0]!.height, rock.name);
			assert.isAtMost(rock.y + rock.height, long.height, rock.name);
		}
	});

	test('with the surface layer first, nothing hangs in the air', () => {
		const garden = layer_garden({ ...facets, layers: ['frontend', 'tools'] });
		assert.deepEqual(garden.threads, []);
		assert.deepEqual(garden.stems, []);
	});

	test('is the same drawing every time', () => {
		assert.deepEqual(layer_garden(facets), layer_garden(facets));
	});

	test('refuses a stack page with no layer to draw at the surface', () => {
		assert.throws(() => layer_garden({ ...facets, layers: ['apps', 'tools'] }), /frontend/);
	});

	test('draws every project and foundation of the committed facets', () => {
		assert.include(stack_facets.layers, LAYER_GARDEN_SURFACE);
		const garden = layer_garden(stack_facets);
		assert.deepEqual(
			garden.nodes.map((node) => node.name).toSorted(),
			stack_facets.projects.map((p) => p.name).toSorted()
		);
		assert.deepEqual(
			garden.rocks.map((rock) => rock.name),
			stack_facets.foundations.map((group) => group.name)
		);
	});
});
