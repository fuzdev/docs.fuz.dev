<script lang="ts">
	import { resolve } from '$app/paths';

	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';
	import PageSections from '#routes/PageSections.svelte';
	import { project_view } from '#routes/projects/project_views.ts';
	import RepoReadsList from '#routes/projects/RepoReadsList.svelte';
	import { reads_place_count, stack_reads } from '#routes/projects/site_reads.ts';
	import { stack_snapshot } from '#routes/projects/stack_data.ts';

	const view = project_view('evidence');

	const repos = stack_reads();

	// the project a repo belongs to, as the snapshot files it
	const project_of = (repo: string): string | undefined =>
		stack_snapshot.repos.find((r) => r.repo === repo)?.project;
</script>

<svelte:head>
	<title>evidence - projects - docs.fuz.dev</title>
</svelte:head>

<PageSections sections={view.sections}>
	<header>
		<h1>What this site reads of the stack</h1>
		<p class="width_atmost_md">
			Every file and heading of a stack repo that a record of this site cites, and every
			<GlossaryLink term="probe" /> it holds a repo to, each with the records that rest on it. A
			record names a heading by its fragment and a probe names a string of a script, a workflow or a
			file, so renaming the heading or changing the string breaks the record beside it. This page is
			computed from the links and probes of the <a href={resolve('/coherence')}>coherence</a>,
			<a href={resolve('/values')}>values</a>, <a href={resolve('/verify')}>verify</a> and
			<a href={resolve('/glossary')}>glossary</a> data, and makes no claim of its own.
		</p>
		<p class="width_atmost_md">
			<small>
				A link to another site, or to a page of this one, is no repo's file and is not here. What
				holds the links and the probes, and how many records have neither:
				<a href={resolve('/about')}>what holds this site's claims</a>.
			</small>
		</p>
	</header>

	<section>
		<h2 id="counts">{view.sections.counts}</h2>
		<div class="overflow-x:auto">
			<table>
				<thead>
					<tr>
						<th scope="col">Repo</th>
						<th scope="col" class="count">Files cited</th>
						<th scope="col" class="count">Places cited</th>
						<th scope="col" class="count">Probes</th>
					</tr>
				</thead>
				<tbody>
					{#each repos as reads (reads.repo)}
						<tr>
							<th scope="row" class="text-align:left"><a href="#{reads.repo}">{reads.repo}</a></th>
							<td class="count">{reads.files.length}</td>
							<td class="count">{reads_place_count(reads)}</td>
							<td class="count">
								{#if reads.probes.length > 0}
									{reads.probes.length}
								{:else}
									<span class="text_50" aria-hidden="true">–</span><span class="sr_only">0</span>
								{/if}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="width_atmost_md">
			<small class="text_70">
				A place is a file, or one heading of it. A probe that several records carry counts once.
			</small>
		</p>
	</section>

	<section>
		<h2 id="repos">{view.sections.repos}</h2>
		{#each repos as reads (reads.repo)}
			{@const project = project_of(reads.repo)}
			<section class="repo pt_lg">
				<h3 id={reads.repo}>
					{#if project}
						<a href="{resolve('/projects/[name]', { name: project })}#reads">{reads.repo}</a>
					{:else}
						{reads.repo}
					{/if}
				</h3>
				<RepoReadsList {reads} level={4} />
			</section>
		{/each}
	</section>
</PageSections>

<style>
	.repo {
		border-top: var(--border_width) solid var(--border_color);
	}
	.count {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
</style>
