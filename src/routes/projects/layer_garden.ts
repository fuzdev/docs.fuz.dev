/**
 * The layout of the layers drawing: the stack page's layers as a garden cut
 * through the ground, top down in the page's order. The layers above the
 * surface layer are threads strung in the air, the surface layer sits on the
 * ground, the layers under it are bands of soil, and the page's foundations
 * are the rock beneath. Pure and computed from the facets, so a project the
 * stack page adds takes its place with no edit here.
 *
 * @module
 */

import type { StackFacets } from './stack_facets.ts';

/** The layer drawn at the surface: the layers the stack page lists before it are in the air. */
export const LAYER_GARDEN_SURFACE = 'frontend';

/** The width of the drawing, in its own units. */
export const LAYER_GARDEN_WIDTH = 960;

/** The side of a project's mark. */
export const LAYER_GARDEN_MARK_SIZE = 48;

const ROW_HEIGHT = 100;
const SKY_HEIGHT = 40;
const TOPSOIL_HEIGHT = 40;
const MARGIN = 10;
// the marks of a row run between the two stems the threads are tied to
const STEM_LEFT = 138;
const STEM_RIGHT = 942;
const THREAD_SAG = 7;
const ROCK_GAP = 6;
const ROCK_LINE_ITEMS = 3;
// `LayerGarden.svelte` draws a block's first line of items this far down, and each next one below it
const ROCK_FIRST_LINE = 44;
const ROCK_LINE_HEIGHT = 18;
const ROCK_PADDING_BOTTOM = 6;
const ROCK_MIN_LINES = 3;

/** Where a layer is drawn: on a thread in the air, on the ground, or in a band of soil. */
export type LayerGardenPlace = 'air' | 'surface' | 'soil';

/** One layer of the stack page. */
export interface LayerGardenRow {
	layer: string;
	place: LayerGardenPlace;
	/** The height its marks are centered on, before a thread's sag. */
	y: number;
	/** For a layer in the soil, how many bands are above its own; 0 for any other. */
	depth: number;
	/** The top and bottom of its marks in the air, of the topsoil on the ground, or of its band of soil. */
	top: number;
	bottom: number;
}

/** A thread a layer in the air hangs on, lowest in the middle by `sag`. */
export interface LayerGardenThread {
	layer: string;
	x1: number;
	x2: number;
	y: number;
	sag: number;
}

/** A project in the drawing. */
export interface LayerGardenNode {
	name: string;
	layer: string;
	place: LayerGardenPlace;
	/** The center of its mark. */
	x: number;
	y: number;
}

/** One foundation group, as a block of the rock. */
export interface LayerGardenRock {
	name: string;
	/** Its items, a few to a line. */
	lines: Array<string>;
	x: number;
	y: number;
	width: number;
	height: number;
}

/** A star of the sky, with how late its twinkle starts as a fraction of the cycle. */
export interface LayerGardenStar {
	x: number;
	y: number;
	r: number;
	delay: number;
}

export interface LayerGarden {
	width: number;
	height: number;
	/** The height of the ground line. */
	ground: number;
	/** The bottom of the topsoil, where the first band of soil starts. */
	soil_top: number;
	/** The top of the rock. */
	rock_top: number;
	surface: string;
	rows: Array<LayerGardenRow>;
	threads: Array<LayerGardenThread>;
	/** The two stems the threads are tied to, each from the ground to its top. */
	stems: Array<{ x: number; top: number }>;
	nodes: Array<LayerGardenNode>;
	rocks: Array<LayerGardenRock>;
	stars: Array<LayerGardenStar>;
	/** Where a tuft grows on the ground, with its height. */
	tufts: Array<{ x: number; height: number }>;
}

// a small seeded generator, so the stars and tufts are the same on every build
const seeded = (seed: number): (() => number) => {
	let state = seed;
	return () => {
		state = (state + 0x6d2b79f5) | 0;
		let t = Math.imul(state ^ (state >>> 15), 1 | state);
		t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
};

const round = (n: number): number => Math.round(n * 10) / 10;

/** How far a thread hangs below its ends at `x`. */
export const layer_garden_thread_drop = (thread: LayerGardenThread, x: number): number => {
	const half = (thread.x2 - thread.x1) / 2;
	const t = (x - (thread.x1 + half)) / half;
	return thread.sag * (1 - t * t);
};

/**
 * Lays out the layers, the projects of each, and the foundations.
 *
 * @param facets - the stack page's layers, projects and foundations
 * @param surface - the layer drawn on the ground
 * @throws Error when `surface` is not one of the layers, since no rule then says what is above ground
 */
export const layer_garden = (
	facets: Pick<StackFacets, 'layers' | 'projects' | 'foundations'>,
	surface: string = LAYER_GARDEN_SURFACE
): LayerGarden => {
	const surface_index = facets.layers.indexOf(surface);
	if (surface_index === -1) {
		throw new Error(`the stack page has no "${surface}" layer to draw at the surface`);
	}
	const soil_count = facets.layers.length - surface_index - 1;
	const half_mark = LAYER_GARDEN_MARK_SIZE / 2;

	const surface_y = SKY_HEIGHT + ROW_HEIGHT / 2 + surface_index * ROW_HEIGHT;
	const ground = surface_y + half_mark;
	const soil_top = ground + TOPSOIL_HEIGHT;
	const rock_top = soil_top + soil_count * ROW_HEIGHT;

	const rows: Array<LayerGardenRow> = facets.layers.map((layer, index) => {
		if (index < surface_index) {
			const y = SKY_HEIGHT + ROW_HEIGHT / 2 + index * ROW_HEIGHT;
			return { layer, place: 'air', y, depth: 0, top: y - half_mark, bottom: y + half_mark };
		}
		if (index === surface_index) {
			return { layer, place: 'surface', y: surface_y, depth: 0, top: ground, bottom: soil_top };
		}
		const depth = index - surface_index - 1;
		const top = soil_top + depth * ROW_HEIGHT;
		return { layer, place: 'soil', y: top + 12 + half_mark, depth, top, bottom: top + ROW_HEIGHT };
	});

	const threads: Array<LayerGardenThread> = rows
		.filter((row) => row.place === 'air')
		.map((row) => ({
			layer: row.layer,
			x1: STEM_LEFT,
			x2: STEM_RIGHT,
			y: row.y + half_mark,
			sag: THREAD_SAG
		}));

	const nodes: Array<LayerGardenNode> = rows.flatMap((row) => {
		const projects = facets.projects.filter((project) => project.layer === row.layer);
		const thread = threads.find((t) => t.layer === row.layer);
		return projects.map((project, index) => {
			const x = STEM_LEFT + ((index + 0.5) / projects.length) * (STEM_RIGHT - STEM_LEFT);
			// a mark in the air rests on its thread, which hangs lowest in the middle
			const y = row.y + (thread ? layer_garden_thread_drop(thread, x) : 0);
			return { name: project.name, layer: row.layer, place: row.place, x: round(x), y: round(y) };
		});
	});

	// each block as wide as its longest line of text asks, against the others
	const blocks = facets.foundations.map((group) => {
		const lines: Array<string> = [];
		for (let i = 0; i < group.items.length; i += ROCK_LINE_ITEMS) {
			const last = i + ROCK_LINE_ITEMS >= group.items.length;
			lines.push(group.items.slice(i, i + ROCK_LINE_ITEMS).join(', ') + (last ? '' : ','));
		}
		const longest = Math.max(group.name.length, ...lines.map((line) => line.length));
		return { name: group.name, lines, weight: Math.max(12, longest + 4) };
	});
	// every block is as tall as the one with the most lines needs
	const line_count = Math.max(ROCK_MIN_LINES, ...blocks.map((block) => block.lines.length));
	const rock_height = ROCK_FIRST_LINE + (line_count - 1) * ROCK_LINE_HEIGHT + ROCK_PADDING_BOTTOM;
	const height = rock_top + ROCK_GAP + rock_height + MARGIN;
	const total_weight = blocks.reduce((sum, block) => sum + block.weight, 0);
	const rocks_width = LAYER_GARDEN_WIDTH - 2 * MARGIN - Math.max(0, blocks.length - 1) * ROCK_GAP;
	let rock_x = MARGIN;
	const rocks: Array<LayerGardenRock> = blocks.map((block) => {
		const width = (block.weight / total_weight) * rocks_width;
		const rock = {
			name: block.name,
			lines: block.lines,
			x: round(rock_x),
			y: rock_top + ROCK_GAP,
			width: round(width),
			height: rock_height
		};
		rock_x += width + ROCK_GAP;
		return rock;
	});

	const random = seeded(7);
	const stars: Array<LayerGardenStar> = Array.from({ length: 70 }, () => ({
		x: round(random() * LAYER_GARDEN_WIDTH),
		// thinning toward the ground
		y: round(random() ** 1.6 * (ground - 30)),
		r: round(0.6 + random() * 1.1),
		delay: round(random())
	}));
	const tufts = Array.from({ length: 26 }, (_, index) => ({
		x: round(((index + 0.15 + random() * 0.7) / 26) * LAYER_GARDEN_WIDTH),
		height: round(7 + random() * 9)
	}));

	const stem_top = (threads[0]?.y ?? ground) - 34;
	return {
		width: LAYER_GARDEN_WIDTH,
		height,
		ground,
		soil_top,
		rock_top,
		surface,
		rows,
		threads,
		stems: threads.length === 0 ? [] : [STEM_LEFT, STEM_RIGHT].map((x) => ({ x, top: stem_top })),
		nodes,
		rocks,
		stars,
		tufts
	};
};
