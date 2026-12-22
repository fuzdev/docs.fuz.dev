<script lang="ts">
	import Svg from '@fuzdev/fuz_ui/Svg.svelte';
	import { resolve } from '$app/paths';
	import DocsFooter from '@fuzdev/fuz_ui/DocsFooter.svelte';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';
	import { FUZ_DEV_URL } from '@fuzdev/fuz_ui/constants.ts';

	import { claim_hold_labels, claim_holds } from './about/claim_holds.ts';
	import ClaimBar from './about/ClaimBar.svelte';
	import ClaimLegend from './about/ClaimLegend.svelte';
	import GridMini from './coherence/GridMini.svelte';
	import { site_sections } from './site_sections.ts';

	import type { PageProps } from './$types.ts';

	const { data }: PageProps = $props();

	const site = site_context.get();

	// the grid's caption is the section's own one-line summary
	const coherence_summary = site_sections.find((section) => section.name === 'coherence')?.summary;
</script>

<div class="width_atmost_md">
	<header class="row_wrap gap_lg mb_xl">
		{#if site.icon}
			<Svg data={site.icon} size="var(--icon_size_xl)" shrink={false} />
		{/if}
		<div>
			<h1 class="mb_xs">docs.fuz.dev</h1>
			<p class="text_70 mb_0">
				experimental AI-generated docs and skills for Fuz, a zippy stack for human agency
			</p>
		</div>
	</header>

	<p>
		docs.fuz.dev is an AI-generated site with docs and
		<a href="https://agentskills.io/">agent skills</a> for the
		<a href="https://www.fuz.dev/">Fuz</a> ecosystem, designed for both human and machine
		consumption.
	</p>
	<p>
		This website is inconsistently human-reviewed — everything is in flux, not all patterns are
		endorsed, and some content is plain slop. It's an actively evolving dumping ground of
		conventions, patterns, and reference material for
		<a href="https://github.com/fuzdev"><code>@fuzdev</code></a> projects.
	</p>
	<p>
		For what the stack is, see the <a href="https://www.fuz.dev/stack">Fuz stack page</a> and
		<a href="https://www.fuz.dev/blog/1-fuz-is-a-free-software-stack-for-human-agency">
			intro post
		</a>, and for API docs and human-written docs, visit the sites of the projects listed on the
		<a href={resolve('/projects')}>projects page</a>.
	</p>

	<section aria-label="what holds this site's claims">
		<p class="mb_xs">
			The <a href={resolve('/coherence')}>coherence</a>, <a href={resolve('/values')}>values</a>,
			<a href={resolve('/verify')}>verify</a> and <a href={resolve('/glossary')}>glossary</a> pages
			carry <strong>{data.claims.total}</strong> records, each a claim about the stack:
			{#each claim_holds as hold, index (hold)}
				{#if index > 0},{' '}{/if}<strong>{data.claims.counts[hold]}</strong> held by
				{claim_hold_labels[hold].label.toLowerCase()}
			{/each}. The maintainer has reviewed <strong>{data.claims.reviewed.done}</strong> of
			{data.claims.reviewed.of} {data.claims.reviewed.unit}s of the coherence grid, and
			<strong>{data.claims.pages_reviewed.done}</strong> of the other
			{data.claims.pages_reviewed.of} pages. <a href={resolve('/about')}>What holds each</a>.
		</p>
		<ClaimBar counts={data.claims.counts} />
		<ClaimLegend />
	</section>
</div>

<div class="panels">
	<section>
		<h2>On this site</h2>
		<ul class="unstyled">
			{#each site_sections as section (section.name)}
				<li class="mb_xs">
					<a href={resolve(`/${section.name}`)}>{section.icon} {section.name}</a>
					<span class="text_70">— {section.summary}</span>
				</li>
			{/each}
		</ul>
	</section>
	<section>
		<h2><a href="{resolve('/coherence')}#grid">The coherence grid</a></h2>
		<p><small class="text_70">{coherence_summary}</small></p>
		<GridMini grid={data.grid} />
	</section>
</div>

<div class="width_atmost_md">
	<DocsFooter repo_url={site.repo_url} root_url={FUZ_DEV_URL}>
		{#snippet logo_header()}
			<a href={resolve('/about')} class="mb_xs">about</a>
		{/snippet}
	</DocsFooter>
</div>

<style>
	/* the list and the grid side by side where there is room, and one above the other where not */
	.panels {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		gap: 0 var(--space_xl5);
	}
	.panels > section {
		min-width: 0;
	}
	/* the list gives way to the grid: it takes the room that is left, down to a column's width */
	.panels > section:first-child {
		flex: 1 1 var(--distance_sm);
	}
</style>
