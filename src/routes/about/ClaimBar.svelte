<script lang="ts">
	/**
	 * Records split by what holds each, as one thin bar: the part a probe
	 * holds, the part only a link holds, and the part neither does, strongest
	 * first and darkest first. The figures stay in the text beside it, so the
	 * bar carries no label of its own.
	 *
	 * @module
	 */

	import { claim_hold_labels, claim_holds, type ClaimHold } from './claim_holds.ts';

	const { counts }: { counts: Record<ClaimHold, number> } = $props();

	const label = $derived(
		claim_holds
			.map((hold) => `${counts[hold]} backed by ${claim_hold_labels[hold].label.toLowerCase()}`)
			.join(', ')
	);
</script>

<span class="claim-bar" role="img" aria-label={label} title={label}>
	{#each claim_holds as hold (hold)}
		{#if counts[hold] > 0}
			<span class={['segment', hold]} style:flex-grow={counts[hold]}></span>
		{/if}
	{/each}
</span>

<style>
	.claim-bar {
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
	/* one hue, stronger where the hold is stronger, and the unheld part left as the track */
	.probe {
		background-color: var(--accent_60);
	}
	.link {
		background-color: var(--accent_30);
	}
	.none {
		background-color: var(--shade_30);
	}
</style>
