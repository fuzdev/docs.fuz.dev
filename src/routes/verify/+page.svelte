<script lang="ts">
	import { resolve } from '$app/paths';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';

	import ClaimLines from '#routes/ClaimLines.svelte';
	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';
	import PageSections from '#routes/PageSections.svelte';
	import {
		checks,
		claims_checked,
		intro,
		reviewed,
		verify_index,
		verify_sections,
		written_by
	} from './verify.ts';

	const site = site_context.get();

	const index = verify_index();
</script>

<svelte:head>
	<title>what a reader can verify - docs.fuz.dev</title>
</svelte:head>

<PageSections sections={verify_sections}>
	<header>
		<h1>What a reader can verify</h1>
		<p class="width_atmost_md">
			{intro} A line may carry <GlossaryLink term="probe">probes</GlossaryLink>: what a file or a CI
			step of a repo must show for the line to still stand.
		</p>
		<p class="width_atmost_md">
			<small>
				{written_by} wrote this page and its
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href="{site.repo_url}/blob/main/src/routes/verify/verify.ts">data file</a>. Its claims
				were checked against the repos on <time datetime={claims_checked}>{claims_checked}</time>.
				The maintainer {reviewed ? 'has reviewed it' : 'has not yet reviewed it'}.
			</small>
		</p>
	</header>

	<div class="page-index overflow-x:auto">
		<table class="check-index">
			<caption class="sr_only">Each check against the projects its lines name</caption>
			<thead>
				<tr>
					<th scope="col">Check</th>
					{#each index.projects as project (project.name)}
						<th scope="col">
							<a href={resolve('/projects/[name]', { name: project.name })}>{project.name}</a>
						</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each index.rows as { check, cells } (check.id)}
					<tr>
						<th scope="row" class="text-align:left"><a href="#{check.id}">{check.name}</a></th>
						{#each cells as cell, cell_index (cell_index)}
							<td>
								{#if cell.built + cell.limits === 0}
									<span class="text_50" aria-hidden="true">–</span>
									<span class="sr_only">no line</span>
								{:else}
									{#if cell.built > 0}
										<div class="white-space:nowrap">{cell.built} built</div>
									{/if}
									{#if cell.limits > 0}
										<div class="white-space:nowrap text_70">{cell.limits} left out</div>
									{/if}
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="width_atmost_md">
		<small class="text_70">
			A cell counts the lines of a check that name the project: the places the check is built, and
			what the lines say it leaves out.
		</small>
	</p>

	{#each checks as check (check.id)}
		<section id={check.id} class="check pt_lg">
			<h2>{check.name}</h2>
			<p class="width_atmost_md">{check.shows}</p>
			{#if check.tool}
				<p><a href={resolve(check.tool.path)}>{check.tool.label}</a></p>
			{/if}
			<h3>Where it is built</h3>
			<ClaimLines lines={check.built} />
			<h3>What it leaves out</h3>
			<ClaimLines lines={check.limits} />
		</section>
	{/each}
</PageSections>

<style>
	.check {
		border-top: var(--border_width) solid var(--border_color);
	}
	.check-index td,
	.check-index th {
		vertical-align: top;
	}
</style>
