<script lang="ts">
	/**
	 * One rung's column of the grid as a thin bar: the failures it holds
	 * throughout, then in places, then the ones it cannot hold, then the ones
	 * with nothing aimed at them, darkest first. The figures stay in the text
	 * beside it.
	 *
	 * @module
	 */

	import { rung_cell_ids, rung_tally_text, type RungTally } from './rung_tally.ts';

	const { tally }: { tally: RungTally } = $props();

	const label = $derived(rung_tally_text(tally));
</script>

<span class="rung-bar" role="img" aria-label={label} title={label}>
	{#each rung_cell_ids as cell (cell)}
		{#if tally[cell] > 0}
			<span class={['segment', cell]} style:flex-grow={tally[cell]}></span>
		{/if}
	{/each}
</span>

<style>
	.rung-bar {
		display: flex;
		gap: var(--border_width_2);
		width: 100%;
		min-width: var(--space_xl7);
		height: var(--space_sm);
	}
	.segment {
		flex-basis: 0;
		border-radius: var(--border_radius_xs);
	}
	/* the marks' own ink: full for throughout, half for in places, and the rest left as track */
	.throughout {
		background-color: var(--text_80);
	}
	.in_places {
		background-color: var(--text_50);
	}
	.unreachable {
		background-color: var(--shade_40);
	}
	.blank {
		background-color: var(--shade_20);
	}
</style>
