<script lang="ts">
	/**
	 * The legend for a `ClaimBar`: each thing that can hold a record, with its
	 * swatch, and its meaning when asked for.
	 *
	 * @module
	 */

	import { claim_hold_labels, claim_holds } from './claim_holds.ts';

	const {
		meanings = false
	}: {
		/** Whether to say what each means, which a page says once. */
		meanings?: boolean;
	} = $props();
</script>

<ul class={['unstyled', meanings ? 'column gap_xs' : 'row_wrap gap_md']}>
	{#each claim_holds as hold (hold)}
		<li>
			<small>
				<span class={['swatch', hold]} aria-hidden="true"></span>
				<strong>{claim_hold_labels[hold].label}</strong>
				{#if meanings}<span class="text_70">{claim_hold_labels[hold].meaning}</span>{/if}
			</small>
		</li>
	{/each}
</ul>

<style>
	.swatch {
		display: inline-block;
		width: var(--space_sm);
		height: var(--space_sm);
		border-radius: var(--border_radius_xs);
	}
	/* sync with `ClaimBar` */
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
