<script lang="ts">
	/**
	 * A list of claim lines, one to a row: the projects a line names, each
	 * linked to its page, and beside them the line with its probes. The
	 * project column is as wide as its longest name, so the lines start at one
	 * edge and a reader can run down them by project.
	 *
	 * @module
	 */

	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import Probes from '#routes/coherence/Probes.svelte';
	import type { ClaimLine } from '#routes/probe.ts';
	import ProjectLinks from '#routes/projects/ProjectLinks.svelte';

	const {
		lines
	}: {
		/** Each line as mdz, with its probes when it is a `ClaimLine`. */
		lines: ReadonlyArray<ClaimLine | string>;
	} = $props();

	const claims = $derived(
		lines.map((line): ClaimLine => (typeof line === 'string' ? { text: line } : line))
	);
</script>

<ul class="unstyled claim-lines">
	{#each claims as claim (claim.text)}
		<li>
			<small class="claim-projects"><ProjectLinks record={claim} /></small>
			<div>
				<Mdz content={claim.text} inline />
				<Probes probes={claim.probes ?? []} />
			</div>
		</li>
	{/each}
</ul>

<style>
	.claim-lines {
		display: grid;
		/* at least wide enough that the lists of a page start their lines near one edge */
		grid-template-columns: minmax(var(--space_xl7), max-content) minmax(0, 1fr);
		gap: var(--space_sm) var(--space_lg);
	}
	.claim-lines > li {
		display: grid;
		grid-template-columns: subgrid;
		grid-column: 1 / -1;
		align-items: baseline;
	}
	/* a line that names several projects stacks them */
	.claim-projects {
		display: flex;
		flex-direction: column;
	}
	/* without room for two columns the projects sit above their line */
	@media (max-width: 600px) {
		.claim-lines,
		.claim-lines > li {
			display: block;
		}
		.claim-lines > li {
			margin-bottom: var(--space_sm);
		}
		.claim-projects {
			flex-direction: row;
			gap: var(--space_sm);
		}
	}
</style>
