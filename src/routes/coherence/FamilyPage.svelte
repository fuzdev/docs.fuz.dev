<script lang="ts">
	/**
	 * A family's page: each of its failures, and under each the holds, one
	 * entry per rung that has one.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';
	import PageSections from '#routes/PageSections.svelte';
	import {
		failure_holds,
		failures,
		families,
		family_failures,
		rungs,
		type FamilyId
	} from './coherence.ts';
	import { coherence_index_path } from './coherence_pages.ts';
	import HoldEntry from './HoldEntry.svelte';
	import HoldLegend from './HoldLegend.svelte';

	const { family }: { family: FamilyId } = $props();

	const family_rows = $derived(family_failures(family));
	const sections = $derived(Object.fromEntries(family_rows.map((f) => [f.id, f.name])));

	const reviewed_count = failures.filter((f) => f.reviewed).length;
	// a row says so itself only while the rows differ, as the index covers the rest
	const review_mixed = reviewed_count > 0 && reviewed_count < failures.length;
</script>

<svelte:head>
	<title>{families[family].label.toLowerCase()} - coherence - docs.fuz.dev</title>
</svelte:head>

<PageSections {sections}>
	<header>
		<h1>{families[family].label}</h1>
		<p class="width_atmost_md">{families[family].summary}</p>
		<p class="width_atmost_md">
			<small>
				Each <GlossaryLink term="failure" /> below is a row of
				<a href="{resolve(coherence_index_path)}#grid">the grid</a>, with the
				<GlossaryLink term="hold" /> at each <GlossaryLink term="rung" /> that has one.
			</small>
		</p>
		<HoldLegend />
	</header>
	{#each family_rows as failure (failure.id)}
		<section id={failure.id} class="failure pt_lg">
			<h2>{failure.name}</h2>
			<p class="width_atmost_md">
				{failure.summary}
				{#if review_mixed}
					<small class="text_70">
						{failure.reviewed
							? 'Reviewed by the maintainer.'
							: 'Not yet reviewed by the maintainer.'}
					</small>
				{/if}
			</p>
			{#each failure_holds(failure) as { rung, hold } (rung)}
				<HoldEntry {failure} {rung} {hold} heading="{rungs[rung].label}: {hold.label}" />
			{/each}
		</section>
	{/each}
</PageSections>

<style>
	.failure {
		border-top: var(--border_width) solid var(--border_color);
	}
</style>
