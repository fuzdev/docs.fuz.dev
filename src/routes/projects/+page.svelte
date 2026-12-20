<script lang="ts">
	import { resolve } from '$app/paths';
	import Svg from '@fuzdev/fuz_ui/Svg.svelte';

	import { project_counts_text, project_pages } from './project_page.ts';
	import { project_views } from './project_views.ts';
	import ProjectFacets from './ProjectFacets.svelte';
	import { stack_icons, to_stack_color_class } from '@fuzdev/fuz_ui/stack_logos.ts';
	import { stack_facets, stack_statuses_used } from './stack_data.ts';

	// the projects of each layer, in the stack page's order, and last any it does not file
	const groups = [
		...stack_facets.layers.map((layer) => ({
			layer,
			pages: project_pages.filter((page) => page.facets?.layer === layer)
		})),
		{ layer: 'not on the stack page', pages: project_pages.filter((page) => !page.facets) }
	].filter((group) => group.pages.length > 0);
</script>

<svelte:head>
	<title>projects - docs.fuz.dev</title>
</svelte:head>

<div>
	<header>
		<h1>Projects</h1>
		<p class="width_atmost_md">
			Each project of the stack as this site sees it: what the stack repos' own files declare (what
			it depends on, what depends on it, its check script and CI), and every record on the
			<a href={resolve('/coherence')}>coherence</a>, <a href={resolve('/values')}>values</a> and
			<a href={resolve('/verify')}>verify</a> pages that names it or links it. Each page is computed
			and adds nothing of its own. For what each project is, see the
			<a href="https://www.fuz.dev/stack">Fuz stack page</a>, whose layers, statuses and languages
			these are, read on <time datetime={stack_facets.checked}>{stack_facets.checked}</time>.
		</p>
		<p class="width_atmost_md">
			<small>
				Under each project, its consumers and dependencies count projects, those declared only for
				development or a build apart, and the rest count the records its page lists. A gate is on a
				project's page when its row names the project, links one of its repos or carries a probe of
				one, or speaks of a class of repos that the snapshot puts one of them in, and a CI gap when
				it names the project or links one of its repos.
			</small>
		</p>
		<p class="width_atmost_md">Across the whole stack:</p>
		<ul>
			{#each project_views as view (view.path)}
				<li><a href={resolve(view.path)}>{view.title}</a>: {view.summary}</li>
			{/each}
		</ul>
	</header>
	{#each groups as group (group.layer)}
		<section>
			<h2>{group.layer}</h2>
			<ul class="unstyled">
				{#each group.pages as { project, facets, counts } (project.name)}
					{@const icon = stack_icons[project.name]}
					<li class="project">
						<div class="project-icon" aria-hidden="true">
							{#if typeof icon === 'string'}
								{icon}
							{:else if icon}
								<Svg data={icon} size="var(--icon_size_md)" />
							{/if}
						</div>
						<div>
							<a
								class={to_stack_color_class(project.name)}
								href={resolve('/projects/[name]', { name: project.name })}
							>
								{project.name}
							</a>
							{#if facets}<ProjectFacets {facets} />{/if}
							<div>
								<small class="text_70">{project_counts_text(counts)}</small>
							</div>
						</div>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
	<ul class="unstyled row_wrap gap_md">
		{#each stack_statuses_used() as status (status.id)}
			<li>
				<small>
					<strong>{status.label}</strong>
					<span class="text_70">{status.description}</span>
				</small>
			</li>
		{/each}
	</ul>
</div>

<style>
	.project {
		display: flex;
		align-items: flex-start;
		gap: var(--space_md);
		margin-bottom: var(--space_md);
	}
	.project-icon {
		flex-shrink: 0;
		width: var(--icon_size_md);
		height: var(--icon_size_md);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: var(--font_size_xl);
	}
</style>
