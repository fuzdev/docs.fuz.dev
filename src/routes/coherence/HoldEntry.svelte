<script lang="ts">
	/**
	 * One hold as an entry: its coverage, what it does and leaves out, how it
	 * fails, and its evidence. A family's page lists a failure's holds by
	 * rung, and a rung's page lists its holds by failure, so the caller gives
	 * the heading.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';
	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';
	import { hold_id, hold_statuses, type Failure, type Hold, type RungId } from './coherence.ts';
	import { coherence_inventory_pages } from './coherence_pages.ts';
	import HoldMark from './HoldMark.svelte';

	const {
		failure,
		rung,
		hold,
		heading
	}: {
		failure: Failure;
		rung: RungId;
		hold: Hold;
		/** The entry's heading, which names what the page does not already. */
		heading: string;
	} = $props();
</script>

<article id={hold_id(failure, rung)} class="record">
	<h3>{heading}</h3>
	<dl class="record-fields">
		<dt>
			{#if hold.status === 'unreachable'}
				Status
			{:else}
				<GlossaryLink term="coverage">Coverage</GlossaryLink>
			{/if}
		</dt>
		<dd><HoldMark status={hold.status} /> {hold_statuses[hold.status].label}</dd>
		{#if hold.status === 'unreachable'}
			<dt>Why</dt>
			<dd>{hold.why}</dd>
		{:else}
			<dt>Does</dt>
			<dd>{hold.does}</dd>
			{#if hold.gap}
				<dt>Leaves out</dt>
				<dd>{hold.gap}</dd>
			{/if}
			{#if hold.fails}
				<dt>Fails</dt>
				<dd>{hold.fails}</dd>
			{/if}
			{#if hold.cost}
				<dt>Cost</dt>
				<dd>{hold.cost}</dd>
			{/if}
			{#if hold.wanted}
				<dt>Wanted</dt>
				<dd>
					<HoldMark status="wanted" />
					{hold.wanted.what}
					<div>
						<span class="text_70">Source:</span>
						<Mdz content={hold.wanted.source} inline />
					</div>
				</dd>
			{/if}
			<dt>Evidence</dt>
			<dd>
				<ul class="unstyled">
					{#each hold.evidence as evidence (evidence)}
						<li><Mdz content={evidence} inline /></li>
					{/each}
				</ul>
			</dd>
			{#if hold.inventories}
				<dt>Listed in</dt>
				<dd>
					<ul class="unstyled">
						{#each hold.inventories as inventory (inventory)}
							<li>
								<a href={resolve(coherence_inventory_pages[inventory].path)}>
									{coherence_inventory_pages[inventory].title}
								</a>
							</li>
						{/each}
					</ul>
				</dd>
			{/if}
		{/if}
	</dl>
</article>
