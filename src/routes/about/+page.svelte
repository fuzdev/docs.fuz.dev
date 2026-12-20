<script lang="ts">
	import { resolve } from '$app/paths';
	import LibrarySummary from '@fuzdev/fuz_ui/LibrarySummary.svelte';
	import { Library, library_context } from '@fuzdev/fuz_ui/library.svelte.ts';
	import DocsFooter from '@fuzdev/fuz_ui/DocsFooter.svelte';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';
	import { FUZ_DEV_URL, MAIN_HEADER_MARGIN_TOP } from '@fuzdev/fuz_ui/constants.ts';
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
	<section>
		<header class="box">
			<h1 class="mb_lg" style:margin-top={MAIN_HEADER_MARGIN_TOP}>
				{library.repo_name}
			</h1>
		</header>
	</section>
	<section class="box mb_lg">
		<div class="panel p_md width_atmost_md">
			<LibrarySummary {library} />
		</div>
	</section>
	<p>
		<a href={resolve('/about/claims')}>What holds this site's claims</a>: the records of the data
		pages, counted by what holds each.
	</p>
	<EcosystemLinksPanel />
	<section class="box">
		<DocsFooter repo_url={site.repo_url} root_url={FUZ_DEV_URL}>
			<div class="mb_xl5">
				<Breadcrumb />
			</div>
		</DocsFooter>
	</section>
</div>

<style>
	.about {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin: 0 auto;
	}
	h1 {
		display: flex;
		align-items: baseline;
		text-align: center;
	}
</style>
