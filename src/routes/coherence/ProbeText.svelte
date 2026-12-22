<script lang="ts">
	/**
	 * One probe as a sentence: the file, check script or CI steps it reads,
	 * and the string they must have or must not have.
	 *
	 * @module
	 */

	import type { Probe } from '#routes/probe.ts';

	const { probe }: { probe: Probe } = $props();
</script>

{#if probe.kind === 'file'}
	<code>{probe.repo}/{probe.path}</code>
	{#if probe.has === undefined}exists{:else}has <code>{probe.has}</code>{/if}
{:else}
	{probe.kind === 'check_script'
		? `the check script of ${probe.repo}`
		: probe.file === undefined
			? `the CI steps of ${probe.repo}`
			: `the steps of ${probe.file} in ${probe.repo}`}
	{#if probe.has === undefined}
		{probe.kind === 'check_script' ? 'lacks' : 'lack'} <code>{probe.lacks}</code>
	{:else}
		{probe.kind === 'check_script' ? 'has' : 'have'} <code>{probe.has}</code>
	{/if}
{/if}

<style>
	/* a probe's string is read whole, so it wraps and never widens what holds it */
	code {
		overflow-wrap: anywhere;
	}
</style>
