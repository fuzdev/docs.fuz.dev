<script lang="ts">
	/**
	 * What this site reads of one repo: each file and heading its records
	 * cite, and each probe they hold the repo to, with the records beside it.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import ProbeText from '#routes/coherence/ProbeText.svelte';
	import { cited_place_url, type RepoReads, type SiteRecord } from './site_reads.ts';

	const {
		reads,
		level
	}: {
		reads: RepoReads;
		/** The level of the two lists' headings, one below the heading the caller puts over them. */
		level: 3 | 4;
	} = $props();

	const heading = $derived(`h${level}`);
</script>

{#snippet record_links(records: Array<SiteRecord>)}
	<ul class="unstyled records">
		{#each records as record (`${record.path}#${record.anchor ?? ''}|${record.label}`)}
			<li>
				<small>
					<a href="{resolve(record.path)}{record.anchor ? `#${record.anchor}` : ''}">
						{record.label}
					</a>
				</small>
			</li>
		{/each}
	</ul>
{/snippet}

{#if reads.files.length > 0}
	<svelte:element this={heading}>Cited</svelte:element>
	<ul class="unstyled reads">
		{#each reads.files as file (file.path)}
			{#each file.places as place (place.fragment)}
				<li>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a class="place" href={cited_place_url(reads.repo, file.path, place.fragment)}>
						<code>{file.path}{place.fragment === null ? '' : `#${place.fragment}`}</code>
					</a>
					{@render record_links(place.records)}
				</li>
			{/each}
		{/each}
	</ul>
{/if}
{#if reads.probes.length > 0}
	<svelte:element this={heading}>Probed</svelte:element>
	<ul class="unstyled reads">
		{#each reads.probes as probed, index (index)}
			<li>
				<div><ProbeText probe={probed.probe} /></div>
				{@render record_links(probed.records)}
			</li>
		{/each}
	</ul>
{/if}

<style>
	/* what is read on the left and the records that rest on it on the right, and stacked where there is no room */
	.reads > li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--space_lg);
		padding: var(--space_xs) 0;
		border-top: var(--border_width) solid var(--border_color);
	}
	.place code {
		overflow-wrap: anywhere;
	}
	@media (max-width: 800px) {
		.reads > li {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space_xs3);
		}
	}
</style>
