/**
 * A layered drawing of the dependencies between the stack's projects that a
 * manifest declares outside its dev tables: each project on a row below
 * everything it depends on, so the foundations are at the top. Pure and
 * computed from the snapshot's edges, as the tables of the dependencies page
 * are.
 *
 * @module
 */

import { dep_edge_is_dev, dep_kinds, type DepKind, type StackDepEdge } from './stack_snapshot.ts';

/** The width of the drawing, in its own units. */
export const DEP_GRAPH_WIDTH = 960;

/** The distance between two rows, and the margin above the first and below the last. */
export const DEP_GRAPH_ROW_HEIGHT = 84;
const DEP_GRAPH_MARGIN = 30;

/** A project in the drawing. */
export interface DepGraphNode {
	name: string;
	/** Its row: one more than the lowest row of anything it depends on, from 0. */
	layer: number;
	/** The center of its label. */
	x: number;
	y: number;
}

/** One project's dependency on another, at the strongest kind any of its repos declares. */
export interface DepGraphEdge {
	/** The project that declares the dependency, which is drawn lower. */
	from: string;
	to: string;
	kind: DepKind;
	/** Whether `from` also reaches `to` through another dependency it declares. */
	implied: boolean;
}

export interface DepGraph {
	nodes: Array<DepGraphNode>;
	edges: Array<DepGraphEdge>;
	width: number;
	height: number;
	/** The projects with no dependency in either direction outside the dev tables, which are not drawn. */
	unlinked: Array<string>;
}

/**
 * Lays out the non-dev dependencies among the named projects.
 *
 * An edge that would close a cycle is drawn and takes no part in the rows, so the
 * layout ends whatever the manifests declare.
 *
 * @param names - every project, in the order a row breaks ties by
 * @param edges - the snapshot's edges; a dev or build edge is left out
 */
export const dep_graph = (
	names: ReadonlyArray<string>,
	edges: ReadonlyArray<StackDepEdge>
): DepGraph => {
	// one edge per pair of projects, at the strongest kind a repo declares
	const named = new Set(names);
	const by_pair: Map<string, DepGraphEdge> = new Map();
	for (const edge of edges) {
		if (dep_edge_is_dev(edge) || edge.from === edge.to) continue;
		// an end that is not a named project has no place in the drawing
		if (!named.has(edge.from) || !named.has(edge.to)) continue;
		const key = `${edge.from}|${edge.to}`;
		const drawn = by_pair.get(key);
		if (!drawn) {
			by_pair.set(key, { from: edge.from, to: edge.to, kind: edge.kind, implied: false });
		} else if (dep_kinds.indexOf(edge.kind) < dep_kinds.indexOf(drawn.kind)) {
			drawn.kind = edge.kind;
		}
	}
	const drawn_edges = [...by_pair.values()];

	const deps: Map<string, Array<string>> = new Map(names.map((name) => [name, []]));
	for (const edge of drawn_edges) deps.get(edge.from)?.push(edge.to);

	// a project's row is one below the lowest of its dependencies
	const layers: Map<string, number> = new Map();
	const visiting: Set<string> = new Set();
	const layer_of = (name: string): number => {
		const known = layers.get(name);
		if (known !== undefined) return known;
		visiting.add(name);
		let layer = 0;
		for (const dep of deps.get(name) ?? []) {
			if (visiting.has(dep)) continue; // closes a cycle
			layer = Math.max(layer, layer_of(dep) + 1);
		}
		visiting.delete(name);
		layers.set(name, layer);
		return layer;
	};

	const linked = new Set(drawn_edges.flatMap((edge) => [edge.from, edge.to]));
	const drawn_names = names.filter((name) => linked.has(name));
	for (const name of drawn_names) layer_of(name);

	// whether one project reaches another through what it declares, not counting one edge
	const reaches = (from: string, to: string, skip_direct: boolean): boolean => {
		const seen: Set<string> = new Set();
		const stack = (deps.get(from) ?? []).filter((dep) => !(skip_direct && dep === to));
		while (stack.length > 0) {
			const name = stack.pop()!;
			if (name === to) return true;
			if (seen.has(name)) continue;
			seen.add(name);
			stack.push(...(deps.get(name) ?? []));
		}
		return false;
	};
	for (const edge of drawn_edges) edge.implied = reaches(edge.from, edge.to, true);

	const row_count = Math.max(0, ...drawn_names.map((name) => layers.get(name)! + 1));
	const rows: Array<Array<string>> = Array.from({ length: row_count }, () => []);
	for (const name of drawn_names) rows[layers.get(name)!]!.push(name);

	// a project sits near the middle of what it is joined to on the rows already placed
	const x_of: Map<string, number> = new Map();
	const place = (row: Array<string>): void => {
		row.forEach((name, index) => x_of.set(name, ((index + 0.5) / row.length) * DEP_GRAPH_WIDTH));
	};
	const neighbors = (name: string): Array<string> =>
		drawn_edges.flatMap((edge) =>
			edge.from === name ? [edge.to] : edge.to === name ? [edge.from] : []
		);
	const sort_row = (row: Array<string>): void => {
		const middle = (name: string): number => {
			const placed = neighbors(name).flatMap((other) => {
				const x = x_of.get(other);
				return x === undefined || layers.get(other) === layers.get(name) ? [] : [x];
			});
			return placed.length === 0
				? (x_of.get(name) ?? DEP_GRAPH_WIDTH / 2)
				: placed.reduce((sum, x) => sum + x, 0) / placed.length;
		};
		const middles = new Map(row.map((name) => [name, middle(name)]));
		row.sort((a, b) => middles.get(a)! - middles.get(b)!);
		place(row);
	};
	for (const row of rows) place(row);
	for (let sweep = 0; sweep < 4; sweep++) {
		for (const row of rows) sort_row(row);
		for (const row of rows.toReversed()) sort_row(row);
	}

	return {
		nodes: drawn_names.map((name) => ({
			name,
			layer: layers.get(name)!,
			x: x_of.get(name)!,
			y: DEP_GRAPH_MARGIN + layers.get(name)! * DEP_GRAPH_ROW_HEIGHT
		})),
		edges: drawn_edges,
		width: DEP_GRAPH_WIDTH,
		height: 2 * DEP_GRAPH_MARGIN + Math.max(0, row_count - 1) * DEP_GRAPH_ROW_HEIGHT,
		unlinked: names.filter((name) => !linked.has(name))
	};
};
