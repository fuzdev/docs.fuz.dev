/**
 * The projects a project reaches through another one: a consumer of its
 * consumer, and so on, over what the manifests declare outside their dev
 * tables. Pure and computed from the snapshot's edges.
 *
 * A path is a chain of declarations. It says a change could travel that way,
 * and not that the project at its end uses anything of the one at its start.
 *
 * @module
 */

import { dep_edge_is_dev, type DepKind, type StackDepEdge } from './stack_snapshot.ts';

/** A project that is no direct consumer, with one shortest chain that reaches it. */
export interface ReachedProject {
	name: string;
	/** The projects between the two, the one it depends on first. */
	through: Array<string>;
	/** Whether every chain to it has a dependency that a consumer may leave out. */
	optional: boolean;
}

/** The kinds a consumer can install without. */
const optional_kinds: ReadonlySet<DepKind> = new Set(['peer_optional', 'optional']);

// every project that `edges` lead to from `name`, nearest first, with the projects between
const walk = (
	edges: ReadonlyArray<StackDepEdge>,
	name: string
): Map<string, { through: Array<string> }> => {
	const found: Map<string, { through: Array<string> }> = new Map([[name, { through: [] }]]);
	// a `Map` iterates what is added during the loop, so this visits in order of distance
	for (const [at, { through }] of found) {
		for (const edge of edges) {
			if (edge.to !== at || found.has(edge.from)) continue;
			found.set(edge.from, { through: at === name ? [] : [at, ...through] });
		}
	}
	found.delete(name);
	return found;
};

/**
 * The projects that reach `name` only through another, nearest first. One that a chain of
 * required dependencies reaches is given that chain, even where an optional one is shorter.
 * A project that declares `name` itself only for development is here when a chain reaches it.
 */
export const dep_reach = (
	edges: ReadonlyArray<StackDepEdge>,
	name: string
): Array<ReachedProject> => {
	const declared = edges.filter((edge) => !dep_edge_is_dev(edge));
	const direct = new Set(declared.filter((edge) => edge.to === name).map((edge) => edge.from));
	const required = walk(
		declared.filter((edge) => !optional_kinds.has(edge.kind)),
		name
	);
	const all = walk(declared, name);
	return [...all.keys()]
		.filter((reached) => !direct.has(reached))
		.map((reached) => ({
			name: reached,
			through: (required.get(reached) ?? all.get(reached)!).through,
			optional: !required.has(reached)
		}))
		.toSorted(
			(a, b) =>
				Number(a.optional) - Number(b.optional) ||
				a.through.length - b.through.length ||
				a.name.localeCompare(b.name, 'en')
		);
};
