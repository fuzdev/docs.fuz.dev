<script lang="ts">
	import { resolve } from '$app/paths';

	import { failures, families, rungs } from '#routes/coherence/coherence.ts';
	import {
		coherence_family_paths,
		coherence_index_path,
		coherence_rungs_page
	} from '#routes/coherence/coherence_pages.ts';
	import HoldEntry from '#routes/coherence/HoldEntry.svelte';
	import HoldLegend from '#routes/coherence/HoldLegend.svelte';
	import RungBar from '#routes/coherence/RungBar.svelte';
	import {
		RUNG_BLANK_ID,
		RUNG_BLANK_TITLE,
		rung_blank_failures,
		rung_families,
		rung_page_sections,
		rung_tally,
		rung_tally_text
	} from '#routes/coherence/rung_tally.ts';
	import PageSections from '#routes/PageSections.svelte';

	import type { PageProps } from './$types.ts';

	const { data }: PageProps = $props();

	const rung = $derived(rungs[data.rung]);
	const tally = $derived(rung_tally(data.rung));

	const groups = $derived(rung_families(data.rung));
	const blank = $derived(rung_blank_failures(data.rung));
	const sections = $derived(rung_page_sections(data.rung));
</script>

<svelte:head>
	<title>{rung.label.toLowerCase()} - the ladder - coherence - docs.fuz.dev</title>
</svelte:head>

<PageSections {sections}>
	<header>
		<h1>{rung.label}</h1>
		<p class="width_atmost_md">{rung.how}</p>
		<p class="width_atmost_md">
			<small>
				One column of <a href="{resolve(coherence_index_path)}#grid">the grid</a>: what holds each
				failure at this rung of <a href={resolve(coherence_rungs_page.path)}>the ladder</a>. Of
				{failures.length} failures: {rung_tally_text(tally)}.
			</small>
		</p>
		<div class="width_atmost_md mb_lg"><RungBar {tally} /></div>
		<HoldLegend />
	</header>
	{#each groups as group (group.family)}
		<section class="family pt_lg">
			<h2 id={group.family}>
				<a href={resolve(coherence_family_paths[group.family])}>{families[group.family].label}</a>
			</h2>
			{#each group.held as failure (failure.id)}
				{@const hold = failure.holds[data.rung]}
				{#if hold}
					<HoldEntry {failure} rung={data.rung} {hold} heading="{failure.name}: {hold.label}" />
				{/if}
			{/each}
		</section>
	{/each}
	{#if blank.length > 0}
		<section class="family pt_lg">
			<h2 id={RUNG_BLANK_ID}>{RUNG_BLANK_TITLE}</h2>
			<p class="width_atmost_md">
				Nothing at this rung is aimed at these failures, which the grid shows as a blank cell.
			</p>
			<ul>
				{#each blank as failure (failure.id)}
					<li>
						<a href="{resolve(coherence_family_paths[failure.family])}#{failure.id}">
							{failure.name}
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}
</PageSections>

<style>
	.family {
		border-top: var(--border_width) solid var(--border_color);
	}
</style>
