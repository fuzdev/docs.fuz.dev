<script lang="ts">
	import { resolve } from '$app/paths';

	import { failures, passages, rung_ids, rungs } from '#routes/coherence/coherence.ts';
	import { coherence_index_path, coherence_rungs_page } from '#routes/coherence/coherence_pages.ts';
	import HoldLegend from '#routes/coherence/HoldLegend.svelte';
	import MovedMatrix from '#routes/coherence/MovedMatrix.svelte';
	import RungBar from '#routes/coherence/RungBar.svelte';
	import { rung_cell_ids, rung_cell_label, rung_tally } from '#routes/coherence/rung_tally.ts';
	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';
</script>

<svelte:head>
	<title>{coherence_rungs_page.title.toLowerCase()} - coherence - docs.fuz.dev</title>
</svelte:head>

<header>
	<h1>{coherence_rungs_page.title}</h1>
	<p class="width_atmost_md">{passages.rungs}</p>
	<p class="width_atmost_md">
		<small>
			Each row is a column of <a href="{resolve(coherence_index_path)}#grid">the grid</a>, counted
			over its {failures.length} failures. In the glossary: <GlossaryLink term="ladder" />,
			<GlossaryLink term="rung" />, <GlossaryLink term="hold" />, <GlossaryLink term="coverage" />.
		</small>
	</p>
</header>
<HoldLegend />
<div class="overflow-x:auto">
	<table>
		<thead>
			<tr>
				<th scope="col">Rung</th>
				<th scope="col">How it holds</th>
				<th scope="col" class="bar-column"><span class="sr_only">Split</span></th>
				{#each rung_cell_ids as cell (cell)}
					<th scope="col" class="text-align:right">{rung_cell_label(cell)}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rung_ids as rung_id (rung_id)}
				{@const tally = rung_tally(rung_id)}
				<tr>
					<th scope="row" class="text-align:left">
						<a href={resolve('/coherence/rungs/[rung]', { rung: rung_id })}>
							{rungs[rung_id].label}
						</a>
					</th>
					<td>{rungs[rung_id].how}</td>
					<td class="bar-column"><RungBar {tally} /></td>
					{#each rung_cell_ids as cell (cell)}
						<td class="count">
							{#if tally[cell] > 0}
								{tally[cell]}
							{:else}
								<span class="text_50" aria-hidden="true">–</span><span class="sr_only">0</span>
							{/if}
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<section>
	<h2 id="moved">Rules that moved down it</h2>
	<p class="width_atmost_md">{passages.moved}</p>
	<MovedMatrix />
</section>

<style>
	.bar-column {
		width: var(--distance_xs);
		vertical-align: middle;
	}
	.count {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
</style>
