<script lang="ts">
	/**
	 * The top of an inventory's page: its title, its passage, and the
	 * glossary's words the rows are written in.
	 *
	 * @module
	 */

	import { passages, type InventoryId } from './coherence.ts';
	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';
	import type { GlossaryTermId } from '#routes/glossary/glossary.ts';
	import { coherence_inventory_pages } from './coherence_pages.ts';

	const { inventory }: { inventory: InventoryId } = $props();

	/** The glossary's words that each table's rows are written in. */
	const inventory_terms: Record<InventoryId, Array<GlossaryTermId>> = {
		moved: ['ladder', 'rung', 'hold'],
		oracles: [
			'oracle',
			'twin',
			'reference-implementation',
			'differential',
			'cross-backend-suite',
			'corpus',
			'ledger',
			'pinned-count',
			'probe'
		],
		actions: ['kept-action', 'maintainer', 'deny-rule', 'dry-run'],
		gates: ['gate', 'local-gate', 'probe', 'release-audit', 'pinned-count', 'mutant', 'fixture']
	};

	const title = $derived(coherence_inventory_pages[inventory].title);
</script>

<svelte:head>
	<title>{title.toLowerCase()} - coherence - docs.fuz.dev</title>
</svelte:head>

<header>
	<h1>{title}</h1>
	<p class="width_atmost_md">{passages[inventory]}</p>
	<p class="width_atmost_md">
		<small>
			<span class="text_70">In the glossary:</span>
			{#each inventory_terms[inventory] as term, index (term)}
				{#if index > 0}<span class="text_70">,</span>{' '}{/if}<GlossaryLink {term} />
			{/each}
		</small>
	</p>
</header>
