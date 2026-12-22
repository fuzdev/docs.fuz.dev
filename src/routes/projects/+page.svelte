<script lang="ts">
	import { resolve } from '$app/paths';
	import Svg from '@fuzdev/fuz_ui/Svg.svelte';

	import { project_columns, project_pages, project_row } from './project_page.ts';
	import { project_views } from './project_views.ts';
	import ProjectFacets from './ProjectFacets.svelte';
	import { stack_icons, to_stack_color_class } from '@fuzdev/fuz_ui/stack_logos.ts';
	import { stack_facets, stack_statuses_used } from './stack_data.ts';

	const rows = project_pages.map((page) => ({ page, row: project_row(page) }));

	// the projects of each layer, in the stack page's order, and last any it does not file
	const groups = [
		...stack_facets.layers.map((layer) => ({
			layer,
			rows: rows.filter(({ page }) => page.facets?.layer === layer)
		})),
		{ layer: 'not on the stack page', rows: rows.filter(({ page }) => !page.facets) }
	].filter((group) => group.rows.length > 0);

	// the largest count of each column, which a cell's shade is measured against
	const largest = Object.fromEntries(
		project_columns.map((column) => [
			column.id,
			Math.max(1, ...rows.map(({ row }) => row[column.id]?.count ?? 0))
		])
	);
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
		<p class="width_atmost_md">Across the whole stack:</p>
		<ul>
			{#each project_views as view (view.path)}
				<li><a href={resolve(view.path)}>{view.title}</a>: {view.summary}</li>
			{/each}
		</ul>
	</header>

	<div class="matrix-box">
		<table class="project-matrix">
			<caption class="sr_only">Each project against what its page lists</caption>
			<thead>
				<tr>
					<th scope="col">Project</th>
					{#each project_columns as column (column.id)}
						<th scope="col" class="count" title={column.meaning}>{column.label}</th>
					{/each}
				</tr>
			</thead>
			{#each groups as group (group.layer)}
				<tbody>
					<tr>
						<th scope="rowgroup" colspan={project_columns.length + 1} class="layer">
							{group.layer}
						</th>
					</tr>
					{#each group.rows as { page, row } (page.project.name)}
						{@const icon = stack_icons[page.project.name]}
						{@const href = resolve('/projects/[name]', { name: page.project.name })}
						<tr>
							<th scope="row">
								<div class="project">
									<span class="project-icon" aria-hidden="true">
										{#if typeof icon === 'string'}
											{icon}
										{:else if icon}
											<Svg data={icon} size="var(--icon_size_sm)" />
										{/if}
									</span>
									<span>
										<a class={to_stack_color_class(page.project.name)} {href}>
											{page.project.name}
										</a>
										{#if page.facets}
											<span class="display:block"><ProjectFacets facets={page.facets} /></span>
										{/if}
									</span>
								</div>
							</th>
							{#each project_columns as column (column.id)}
								{@const cell = row[column.id]}
								<td
									class={['count', { empty: !cell || cell.count === 0 }]}
									data-label={column.label}
									style:--level={(cell?.count ?? 0) / (largest[column.id] ?? 1)}
								>
									{#if cell && cell.count > 0}
										<a class="cell-link" href="{href}#{column.section}" title={column.meaning}>
											{#if cell.dev && cell.dev === cell.count}
												<span class="text_70">+{cell.dev}</span>
											{:else}
												{cell.count - (cell.dev ?? 0)}{#if cell.dev}
													{' '}<small class="text_70">+{cell.dev}</small>
												{/if}
											{/if}
										</a>
									{:else}
										<span class="text_50" aria-hidden="true">–</span><span class="sr_only">0</span>
									{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			{/each}
		</table>
	</div>
	<p class="width_atmost_md">
		<small class="text_70">
			A cell counts what the project's page lists under that heading, and leads there. Under "Used
			by" and "Uses" a count is of projects, and one after a plus sign is of those declared only for
			development or a build. A gate counts when its row names the project, links one of its repos
			or carries a probe of one, or speaks of a class of repos that the snapshot puts one of them
			in. A cell is shaded by its count against the largest in its column.
		</small>
	</p>
	<details class="width_atmost_md mb_lg">
		<summary><small>What each column counts</small></summary>
		<dl class="record-fields">
			{#each project_columns as column (column.id)}
				<dt>{column.label}</dt>
				<dd><small>{column.meaning}</small></dd>
			{/each}
		</dl>
	</details>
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
	/* the table answers to the room it has, which the sidebar changes, not to the viewport */
	.matrix-box {
		container-type: inline-size;
		margin-bottom: var(--space_lg);
	}
	.project-matrix th,
	.project-matrix td {
		vertical-align: middle;
	}
	.layer {
		text-align: left;
		font-weight: normal;
		color: var(--text_70);
	}
	.project {
		display: flex;
		align-items: center;
		gap: var(--space_sm);
		text-align: left;
		font-weight: normal;
	}
	.project-matrix th[scope='row'] {
		font-weight: normal;
	}
	.project-icon {
		flex-shrink: 0;
		width: var(--icon_size_sm);
		height: var(--icon_size_sm);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.count {
		text-align: right;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	td.count {
		/* one hue, deeper where the count is larger in its column: the figure is the value */
		background-color: color-mix(in oklab, var(--accent_50) calc(var(--level) * 40%), transparent);
	}
	/* the figure reads as a figure, and still leads to the section it counts */
	.cell-link {
		color: inherit;
		font-weight: normal;
	}
	/* without room for the columns each project is a card, its counts a line of labelled figures */
	@container (max-width: 1000px) {
		.project-matrix,
		.project-matrix tbody,
		.project-matrix tr,
		.project-matrix th {
			display: block;
		}
		.project-matrix thead {
			display: none;
		}
		.project-matrix tr {
			padding: var(--space_sm) 0;
		}
		/* a card lists what the project has, so a count of nothing is left out */
		.project-matrix td.empty {
			display: none;
		}
		.project-matrix td.count {
			display: inline-block;
			margin: var(--space_xs3) var(--space_xs) 0 0;
			padding: 0 var(--space_xs);
			border-radius: var(--border_radius_xs);
		}
		.project-matrix td.count::before {
			content: attr(data-label) ' ';
			color: var(--text_70);
			font-size: var(--font_size_sm);
		}
	}
</style>
