<script lang="ts">
	import { resolve } from '$app/paths';

	import PageSections from '#routes/PageSections.svelte';
	import { layer_garden } from '#routes/projects/layer_garden.ts';
	import LayerGarden from '#routes/projects/LayerGarden.svelte';
	import ProjectFacets from '#routes/projects/ProjectFacets.svelte';
	import { project_view } from '#routes/projects/project_views.ts';
	import { stack_facets } from '#routes/projects/stack_data.ts';

	const view = project_view('layers');

	const garden = layer_garden(stack_facets);

	// the layers on each side of the surface, as the drawing places them
	const layers_of = (place: 'air' | 'soil'): Array<string> =>
		garden.rows.filter((row) => row.place === place).map((row) => row.layer);
	const air = layers_of('air');
	const soil = layers_of('soil');

	const groups = stack_facets.layers.map((layer) => ({
		layer,
		projects: stack_facets.projects.filter((project) => project.layer === layer)
	}));
</script>

<svelte:head>
	<title>layers - projects - docs.fuz.dev</title>
</svelte:head>

<PageSections sections={view.sections}>
	<header>
		<h1>Layers of the stack</h1>
		<p class="width_atmost_md">
			Each project of the stack in the layer the
			<a href="https://www.fuz.dev/stack">Fuz stack page</a> files it under, over the foundations
			that page says the stack builds on and speaks. The layers, their order and the foundations are
			the stack page's, and what each one is, and which are planned, is said there.
		</p>
		<p class="width_atmost_md">
			<small>
				Read from the stack page's data on
				<time datetime={stack_facets.checked}>{stack_facets.checked}</time>.
			</small>
		</p>
	</header>
	<section>
		<h2 id="garden">{view.sections.garden}</h2>
		<p class="width_atmost_md">
			The layers are drawn as a garden cut through the ground, in the stack page's order from the
			top. The {garden.surface} layer is on the ground.
			{#if air.length > 0}
				The layers the stack page lists above it ({air.join(', ')}) hang on threads in the air.
			{/if}
			{#if soil.length > 0}
				The layers under it ({soil.join(', ')}) are bands of soil.
			{/if}
			The foundations are the rock beneath. Each project is drawn as its logo and leads to its page
			here.
		</p>
		<LayerGarden {garden} />
	</section>
	<section>
		<h2 id="list">{view.sections.list}</h2>
		{#each groups as group (group.layer)}
			<h3>{group.layer}</h3>
			<ul>
				{#each group.projects as project (project.name)}
					<li>
						<a href={resolve('/projects/[name]', { name: project.name })}>{project.name}</a>
						<ProjectFacets facets={project} />
					</li>
				{/each}
			</ul>
		{/each}
	</section>
	<section>
		<h2 id="foundations">{view.sections.foundations}</h2>
		<dl class="record-fields">
			{#each stack_facets.foundations as group (group.name)}
				<dt>{group.name}</dt>
				<dd>{group.items.join(', ')}</dd>
			{/each}
		</dl>
	</section>
</PageSections>
