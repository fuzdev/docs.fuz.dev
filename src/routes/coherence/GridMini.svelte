<script lang="ts">
	/**
	 * The coherence grid in small: a row for each failure and a column for
	 * each rung, each cell its mark alone on the grid's own shading, with the
	 * marks' legend under it. A failure's name leads to its entry, and a cell
	 * says its hold on hover. It takes everything it shows as a prop and
	 * imports none of the section's data.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import type { HoldStatusId } from './coherence.ts';
	import type { GridSummary } from './grid_summary.ts';
	import HoldMark from './HoldMark.svelte';

	const {
		grid
	}: {
		/** The grid's marks and the words for them, which the page that shows it loads on the server. */
		grid: GridSummary;
	} = $props();

	const status_label = (status: HoldStatusId): string =>
		grid.statuses.find((s) => s.id === status)?.label.toLowerCase() ?? status;
</script>

<div class="overflow-x:auto">
	<table class="grid-mini">
		<caption class="sr_only">
			Each failure against the rungs of the ladder, by what holds it
		</caption>
		<thead>
			<tr>
				<th scope="col"><span class="sr_only">Failure</span></th>
				{#each grid.rungs as rung (rung.id)}
					<th scope="col" class="rung">
						<a href={resolve('/coherence/rungs/[rung]', { rung: rung.id })}>{rung.label}</a>
					</th>
				{/each}
			</tr>
		</thead>
		{#each grid.families as family (family.id)}
			<tbody>
				{#each family.rows as row (row.id)}
					<tr>
						<th scope="row"><a href="{resolve(family.path)}#{row.id}">{row.name}</a></th>
						{#each row.cells as cell, index (index)}
							<td
								class={['cell', cell?.status ?? 'blank']}
								title={cell ? `${cell.label} (${status_label(cell.status)})` : 'nothing aimed'}
							>
								{#if cell}
									<HoldMark status={cell.status} /><span class="sr_only">
										{status_label(cell.status)}
									</span>
								{:else}
									<span class="sr_only">nothing</span>
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		{/each}
	</table>
</div>
<ul class="unstyled row_wrap gap_md">
	{#each grid.statuses as status (status.id)}
		<li>
			<small><HoldMark status={status.id} /> <strong>{status.label}</strong></small>
		</li>
	{/each}
</ul>

<style>
	.grid-mini {
		width: auto;
		font-size: var(--font_size_sm);
		border-collapse: separate;
		border-spacing: var(--border_width_2);
	}
	.grid-mini th,
	.grid-mini td {
		padding: var(--space_xs3) var(--space_xs);
		border: none;
	}
	.grid-mini th[scope='row'] {
		text-align: left;
		font-weight: normal;
	}
	.grid-mini th[scope='row'] a {
		font-weight: normal;
	}
	.rung {
		font-weight: normal;
	}
	/* a family's rows sit together, a gap apart from the next family's */
	.grid-mini tbody + tbody tr:first-child > * {
		padding-top: var(--space_sm);
	}
	.cell {
		text-align: center;
		min-width: var(--space_xl4);
	}
	/* sync with the grid on the coherence index */
	.cell.throughout {
		background-color: var(--shade_20);
	}
	.cell.in_places {
		background-color: var(--shade_10);
	}
</style>
