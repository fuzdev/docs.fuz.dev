<script lang="ts">
	/**
	 * Dependency edges seen from one end: the consumers of a project, or what
	 * a project consumes. What a manifest declares for use is a table, where an
	 * edge that a project's second repo declares, such as its site's, names
	 * that repo. What is declared only for development or a build is a line of
	 * names, since the dependencies page has each of those edges whole.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import { dep_side_projects } from './project_page.ts';
	import { dep_edge_is_dev, dep_kind_labels, type StackDepEdge } from './stack_snapshot.ts';

	const {
		edges,
		side
	}: {
		edges: Array<StackDepEdge>;
		/** Which end of each edge to list: its consumer, or what is consumed. */
		side: 'from' | 'to';
	} = $props();

	const declared = $derived(edges.filter((edge) => !dep_edge_is_dev(edge)));
	const dev = $derived(dep_side_projects(edges, side).dev);
</script>

{#if declared.length > 0}
	<div class="overflow-x:auto mb_md">
		<table>
			<thead>
				<tr>
					<th scope="col">{side === 'from' ? 'Used by' : 'Uses'}</th>
					<th scope="col">Kind</th>
					<th scope="col">Declared in</th>
					<th scope="col">Through</th>
				</tr>
			</thead>
			<tbody>
				{#each declared as edge (`${edge.from_repo}|${edge.to}|${edge.manifest}`)}
					{@const other = side === 'from' ? edge.from : edge.to}
					<tr>
						<th scope="row" class="text-align:left">
							<a href={resolve('/projects/[name]', { name: other })}>{other}</a>
							{#if edge.from_repo !== edge.from}
								<small class="text_70">
									({side === 'from' ? edge.from_repo : `declared by ${edge.from_repo}`})
								</small>
							{/if}
						</th>
						<td title={dep_kind_labels[edge.kind].meaning}>{dep_kind_labels[edge.kind].label}</td>
						<td>
							{edge.manifest === 'npm' ? 'package.json' : 'Cargo.toml'}{#if edge.source}
								{' '}
								<small class="text_70">({edge.source})</small>
							{/if}
						</td>
						<td><small>{edge.via.join(', ')}</small></td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}
{#if dev.length > 0}
	<p class="width_atmost_md">
		<span class="text_70">
			{declared.length > 0
				? 'And only for development or a build'
				: 'Only for development or a build'}:
		</span>
		{#each dev as name, index (name)}
			{#if index > 0},{' '}{/if}<a href={resolve('/projects/[name]', { name })}>{name}</a>
		{/each}
	</p>
{/if}
