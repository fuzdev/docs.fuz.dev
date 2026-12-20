<script lang="ts">
	import Svg from '@fuzdev/fuz_ui/Svg.svelte';
	import { resolve } from '$app/paths';
	import DocsFooter from '@fuzdev/fuz_ui/DocsFooter.svelte';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';
	import { FUZ_DEV_URL } from '@fuzdev/fuz_ui/constants.ts';
	import ProjectLinks from '@fuzdev/fuz_ui/ProjectLinks.svelte';

	import { site_sections } from './site_sections.ts';

	const site = site_context.get();
</script>

<div class="width_atmost_md">
	<header class="row gap_lg mb_xl">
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
		</a>, and for API docs and human-written docs, visit the packages below.
	</p>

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
		<ProjectLinks />
	</section>

	<DocsFooter repo_url={site.repo_url} root_url={FUZ_DEV_URL}>
		{#snippet logo_header()}
			<a href={resolve('/about')} class="mb_xs">about</a>
		{/snippet}
	</DocsFooter>
</div>
