<script lang="ts">
	import { resolve } from '$app/paths';
	import LibrarySummary from '@fuzdev/fuz_ui/LibrarySummary.svelte';
	import { Library, library_context } from '@fuzdev/fuz_ui/library.svelte.ts';
	import DocsFooter from '@fuzdev/fuz_ui/DocsFooter.svelte';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';
	import { FUZ_DEV_URL } from '@fuzdev/fuz_ui/constants.ts';
	import EcosystemLinksPanel from '@fuzdev/fuz_ui/EcosystemLinksPanel.svelte';
	import Breadcrumb from '@fuzdev/fuz_ui/Breadcrumb.svelte';

	import { library_json } from '#routes/library.ts';

	const library = new Library(library_json);
	library_context.set(() => library);
	const site = site_context.get();
</script>

<svelte:head>
	<title>about - docs.fuz.dev</title>
</svelte:head>

<div class="about width_atmost_md pb_xl9">
	<section class="panel p_md mb_lg">
		<LibrarySummary {library}>
			{#snippet repo_name(name)}
				<h1>{name}</h1>
			{/snippet}
		</LibrarySummary>
	</section>
	<p>
		<a href={resolve('/about/claims')}>What holds this site's claims</a>: the records of the data
		pages, counted by what holds each.
	</p>
	<EcosystemLinksPanel />
	<DocsFooter repo_url={site.repo_url} root_url={FUZ_DEV_URL}>
		<div class="mb_xl5">
			<Breadcrumb />
		</div>
	</DocsFooter>
</div>

<style>
	/* `LibrarySummary` centers its contents, so they're aligned to the start here */
	.about :global(.library-summary) {
		align-items: flex-start;
		margin: 0;
	}
	.about :global(.library-summary .box) {
		align-items: flex-start;
	}
	.about :global(.library-summary p) {
		text-align: left;
	}
</style>
