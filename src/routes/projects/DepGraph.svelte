<script lang="ts">
	/**
	 * The dependencies between the stack's projects as a drawing: each project
	 * below everything it depends on, joined to it by a line whose stroke is
	 * the kind of the dependency. Pointing at a project picks out its lines.
	 * The tables of the dependencies page hold the same edges as text.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import type { DepGraph, DepGraphEdge } from './dep_graph.ts';
	import { dep_kind_labels, dep_kinds_declared, type DepKind } from './stack_snapshot.ts';

	const { graph }: { graph: DepGraph } = $props();

	const NODE_HEIGHT = 26;
	// a label's width from its length, since the drawing is laid out before it is measured
	const node_width = (name: string): number => Math.max(56, name.length * 8.4 + 20);

	// how each kind of dependency is stroked, the weaker the lighter
	const dashes: Partial<Record<DepKind, string>> = {
		peer: '7 4',
		peer_optional: '2 5',
		optional: '2 5'
	};
	const drawn_kinds = $derived(
		dep_kinds_declared.filter((kind) => graph.edges.some((edge) => edge.kind === kind))
	);

	const nodes = $derived(new Map(graph.nodes.map((node) => [node.name, node])));

	// the project under the pointer or with focus, whose lines stand out
	let active: string | null = $state.raw(null);

	const edge_path = (edge: DepGraphEdge): string => {
		const from = nodes.get(edge.from)!;
		const to = nodes.get(edge.to)!;
		const y1 = from.y - NODE_HEIGHT / 2;
		const y2 = to.y + NODE_HEIGHT / 2;
		const bend = (y1 - y2) / 2;
		return `M ${from.x} ${y1} C ${from.x} ${y1 - bend}, ${to.x} ${y2 + bend}, ${to.x} ${y2}`;
	};
</script>

<figure class="graph">
	<svg viewBox="0 0 {graph.width} {graph.height}">
		<title>The dependencies the stack's projects declare as runtime, peer or optional</title>
		{#each graph.edges as edge (`${edge.from}|${edge.to}`)}
			<path
				class={[
					'edge',
					{
						implied: edge.implied,
						active: active === edge.from || active === edge.to,
						dimmed: active !== null && active !== edge.from && active !== edge.to
					}
				]}
				d={edge_path(edge)}
				stroke-dasharray={dashes[edge.kind]}
			>
				<title>{edge.from} declares {edge.to} as {dep_kind_labels[edge.kind].label}</title>
			</path>
		{/each}
		{#each graph.nodes as node (node.name)}
			{@const width = node_width(node.name)}
			<a
				href={resolve('/projects/[name]', { name: node.name })}
				onmouseenter={() => (active = node.name)}
				onmouseleave={() => (active = null)}
				onfocus={() => (active = node.name)}
				onblur={() => (active = null)}
			>
				<rect
					class="node"
					x={node.x - width / 2}
					y={node.y - NODE_HEIGHT / 2}
					{width}
					height={NODE_HEIGHT}
					rx="4"
				/>
				<text class="label" x={node.x} y={node.y} text-anchor="middle" dominant-baseline="central">
					{node.name}
				</text>
			</a>
		{/each}
	</svg>
	<figcaption>
		<ul class="unstyled row_wrap gap_md">
			{#each drawn_kinds as kind (kind)}
				<li>
					<small>
						<svg class="key" viewBox="0 0 36 8" aria-hidden="true">
							<path class="edge active" d="M 0 4 L 36 4" stroke-dasharray={dashes[kind]} />
						</svg>
						{dep_kind_labels[kind].label}
					</small>
				</li>
			{/each}
			<li>
				<small>
					<svg class="key" viewBox="0 0 36 8" aria-hidden="true">
						<path class="edge implied" d="M 0 4 L 36 4" />
					</svg>
					also reached through another dependency
				</small>
			</li>
		</ul>
	</figcaption>
</figure>

<style>
	.graph {
		margin: 0 0 var(--space_lg);
		max-width: 960px;
	}
	.graph > svg {
		display: block;
		width: 100%;
		height: auto;
	}
	.edge {
		fill: none;
		stroke: var(--text_color);
		stroke-width: 1.5;
		opacity: 0.7;
	}
	.edge.implied {
		opacity: 0.22;
	}
	.edge.active {
		opacity: 1;
		stroke-width: 2.25;
	}
	.edge.dimmed {
		opacity: 0.07;
	}
	.node {
		fill: var(--shade_00);
		stroke: var(--border_color);
		stroke-width: var(--border_width);
	}
	a:hover .node,
	a:focus-visible .node {
		stroke: var(--link_color);
	}
	.label {
		fill: var(--link_color);
		font-size: 14px;
	}
	.key {
		display: inline-block;
		width: 36px;
		height: 8px;
		vertical-align: middle;
	}
</style>
