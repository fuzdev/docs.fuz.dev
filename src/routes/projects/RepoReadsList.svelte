<script lang="ts">
	/**
	 * What this site reads of one repo, a file at a time: the places in it that
	 * the site's records cite, and the probes that read it, each with the
	 * records beside it. A file folds under its counts, unless the repo has so
	 * little read of it that folding would only hide it.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import ProbeText from '#routes/coherence/ProbeText.svelte';
	import {
		cited_place_url,
		reads_by_file,
		reads_place_count,
		type RepoReads,
		type SiteRecord
	} from './site_reads.ts';

	const { reads }: { reads: RepoReads } = $props();

	// a repo with more places and probes than this has its files folded
	const LONG_READS = 8;

	const open = $derived(reads_place_count(reads) + reads.probes.length <= LONG_READS);

	const counted = (count: number, one: string): string =>
		`${count} ${one}${count === 1 ? '' : 's'}`;
</script>

{#snippet record_links(records: Array<SiteRecord>)}
	<ul class="unstyled">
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

{#each reads_by_file(reads) as file (file.path)}
	<details {open}>
		<summary>
			{#if file.path === null}any CI workflow{:else}<code>{file.path}</code>{/if}
			<small class="text_70">
				{[
					file.places.length > 0 ? `${counted(file.places.length, 'place')} cited` : '',
					file.probes.length > 0 ? counted(file.probes.length, 'probe') : ''
				]
					.filter((part) => part)
					.join(', ')}
			</small>
		</summary>
		<ul class="unstyled reads">
			{#each file.places as place (place.fragment)}
				<li>
					<div>
						cited:
						{#if file.path !== null}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a class="place" href={cited_place_url(reads.repo, file.path, place.fragment)}>
								{#if place.fragment === null}the file{:else}<code>#{place.fragment}</code>{/if}
							</a>
						{/if}
					</div>
					{@render record_links(place.records)}
				</li>
			{/each}
			{#each file.probes as probed, index (index)}
				<li>
					<div>probed: <ProbeText probe={probed.probe} /></div>
					{@render record_links(probed.records)}
				</li>
			{/each}
		</ul>
	</details>
{/each}

<style>
	/* what is read on the left and the records that rest on it on the right, and stacked where there is no room */
	.reads > li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--space_lg);
		padding: var(--space_xs) 0;
		border-top: var(--border_width) solid var(--border_color);
	}
	summary code,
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
