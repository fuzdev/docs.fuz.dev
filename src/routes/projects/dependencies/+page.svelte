<script lang="ts">
	import { resolve } from '$app/paths';

	import PageSections from '#routes/PageSections.svelte';
	import { dep_graph } from '#routes/projects/dep_graph.ts';
	import DepGraph from '#routes/projects/DepGraph.svelte';
	import { project_view } from '#routes/projects/project_views.ts';
	import { stack_project_names, stack_projects } from '#routes/stack_projects.ts';
	import { project_used_by, stack_snapshot } from '#routes/projects/stack_data.ts';
	import {
		dep_edge_is_dev,
		dep_kind_labels,
		dep_kinds,
		snapshot_notes,
		type DepKind,
		type StackDepEdge
	} from '#routes/projects/stack_snapshot.ts';

	const view = project_view('dependencies');

	const graph = dep_graph(stack_project_names, stack_snapshot.edges);

	// each project with the repos that depend on it, consumers first
	const rows = stack_projects.map((project) => {
		const used_by = project_used_by(project);
		return {
			project,
			runtime: used_by.filter((edge) => !dep_edge_is_dev(edge)),
			dev: used_by.filter(dep_edge_is_dev)
		};
	});

	const of_kind = (edges: Array<StackDepEdge>, kind: DepKind): Array<StackDepEdge> =>
		edges.filter((edge) => edge.kind === kind);
</script>

<svelte:head>
	<title>dependencies - projects - docs.fuz.dev</title>
</svelte:head>

{#snippet consumers(edges: Array<StackDepEdge>)}
	{#each dep_kinds as kind (kind)}
		{@const group = of_kind(edges, kind)}
		{#if group.length > 0}
			<div>
				<small class="text_70">{dep_kind_labels[kind].label}:</small>
				{#each group as edge, index (`${edge.from_repo}|${edge.manifest}`)}
					{#if index > 0},{' '}{/if}<a href={resolve('/projects/[name]', { name: edge.from })}>
						{edge.from_repo}
					</a>{#if edge.manifest === 'cargo'}<small class="text_70">{' '}(crate)</small>{/if}
				{/each}
			</div>
		{/if}
	{/each}
{/snippet}

<PageSections sections={view.sections}>
	<header>
		<h1>Dependencies between the stack's projects</h1>
		<p class="width_atmost_md">
			Each project of the stack with its consumers. {snapshot_notes.consumers}
			{snapshot_notes.stack_only}
		</p>
		<p class="width_atmost_md">{snapshot_notes.declares} {snapshot_notes.tables}</p>
		<p class="width_atmost_md">
			<small>
				Read from the repos' manifests on
				<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>.
			</small>
		</p>
	</header>
	<section>
		<h2 id="graph">{view.sections.graph}</h2>
		<p class="width_atmost_md">
			Each project is below everything it declares as runtime, peer or optional, so a line runs up
			from a project to what it depends on. A dependency declared for development or a build is in
			the table below and not drawn.
			{#if graph.unlinked.length > 0}
				Not drawn, with no runtime, peer or optional dependency in either direction:
				{#each graph.unlinked as name, index (name)}
					{#if index > 0},{' '}{/if}<a href={resolve('/projects/[name]', { name })}>{name}</a>
				{/each}.
			{/if}
		</p>
		<DepGraph {graph} />
	</section>
	<section>
		<h2 id="table">{view.sections.table}</h2>
		<ul class="unstyled row_wrap gap_md mb_lg">
			{#each dep_kinds as kind (kind)}
				<li>
					<small>
						<strong>{dep_kind_labels[kind].label}</strong>
						<span class="text_70">{dep_kind_labels[kind].meaning}</span>
					</small>
				</li>
			{/each}
		</ul>
		<div class="overflow-x:auto">
			<table>
				<thead>
					<tr>
						<th scope="col">Project</th>
						<th scope="col">Declared as runtime, peer or optional by</th>
						<th scope="col">Declared as dev or build by</th>
					</tr>
				</thead>
				<tbody>
					{#each rows as { project, runtime, dev } (project.name)}
						<tr>
							<th scope="row" class="text-align:left">
								<a href={resolve('/projects/[name]', { name: project.name })}>{project.name}</a>
							</th>
							<td>
								{#if runtime.length > 0}
									{@render consumers(runtime)}
								{:else}
									<span class="text_70" aria-hidden="true">–</span><span class="sr_only">none</span>
								{/if}
							</td>
							<td>
								{#if dev.length > 0}
									{@render consumers(dev)}
								{:else}
									<span class="text_70" aria-hidden="true">–</span><span class="sr_only">none</span>
								{/if}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>
</PageSections>

<style>
	td,
	th {
		vertical-align: top;
	}
</style>
