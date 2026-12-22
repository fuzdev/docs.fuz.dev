<script lang="ts">
	/**
	 * The probes of a row or a line, folded: what a file, check script or CI
	 * step must show for it to stand. The coherence tables, `/verify` and
	 * `/values` render theirs with it.
	 *
	 * @module
	 */

	import type { Probe } from '#routes/probe.ts';

	import ProbeText from './ProbeText.svelte';

	const { probes }: { probes: Array<Probe> } = $props();
</script>

{#if probes.length > 0}
	<details>
		<summary>
			<small>{probes.length} {probes.length === 1 ? 'probe' : 'probes'}</small>
		</summary>
		<ul class="probes">
			{#each probes as probe, index (index)}
				<li><small><ProbeText {probe} /></small></li>
			{/each}
		</ul>
	</details>
{/if}
