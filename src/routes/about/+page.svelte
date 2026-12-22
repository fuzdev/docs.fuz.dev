<script lang="ts">
	import { resolve } from '$app/paths';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';
	import { FUZ_DEV_URL } from '@fuzdev/fuz_ui/constants.ts';
	import pkg_json from 'virtual:pkg.json';

	import PageSections from '#routes/PageSections.svelte';
	import { about_sections } from './about_sections.ts';
	import { claim_hold_labels, claim_holds } from './claim_holds.ts';
	import ClaimBar from './ClaimBar.svelte';
	import ClaimLegend from './ClaimLegend.svelte';

	import type { PageProps } from './$types.ts';

	const { data }: PageProps = $props();

	const site = site_context.get();

	const unheld_sections = $derived(
		data.sections
			.map((section) => ({
				section,
				unheld: section.kinds.flatMap((kind) =>
					kind.unheld.map((record) => ({ kind: kind.label, record }))
				)
			}))
			.filter(({ unheld }) => unheld.length > 0)
	);
</script>

<svelte:head>
	<title>about - docs.fuz.dev</title>
</svelte:head>

<PageSections sections={about_sections}>
	<header>
		<h1>About this site</h1>
		<p class="width_atmost_md">
			{pkg_json.name} is {pkg_json.description}. Its
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a href={site.repo_url}>source</a> holds the pages, their data and the skills. What the stack
			is belongs to the <a href="https://www.fuz.dev/stack">Fuz stack page</a> at
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a href={FUZ_DEV_URL}>fuz.dev</a>, and each project's own site is linked from the
			<a href={resolve('/projects')}>projects</a> page.
		</p>
	</header>

	<section>
		<h2 id="claims">What holds this site's claims</h2>
		<p class="width_atmost_md">
			Each record of the <a href={resolve('/coherence')}>coherence</a>,
			<a href={resolve('/values')}>values</a>, <a href={resolve('/verify')}>verify</a> and
			<a href={resolve('/glossary')}>glossary</a> pages is a claim about the stack, written by a
			model. This page counts the records of each by the strongest thing that holds one, beside the
			day each page's claims were last checked against the repos and how far the maintainer's review
			has gone. It is computed from the pages' data and makes no claim of its own.
		</p>
		<div class="totals width_atmost_md">
			<p class="mb_xs">
				<strong>{data.totals.total}</strong> records:
				{#each claim_holds as hold, index (hold)}
					{#if index > 0},{' '}{/if}<strong>{data.totals.counts[hold]}</strong> held by
					{claim_hold_labels[hold].label.toLowerCase()}
				{/each}. The maintainer has reviewed <strong>{data.totals.reviewed.done}</strong> of
				{data.totals.reviewed.of} {data.totals.reviewed.unit}s of the coherence grid, and
				<strong>{data.totals.pages_reviewed.done}</strong> of the other
				{data.totals.pages_reviewed.of} pages.
			</p>
			<ClaimBar counts={data.totals.counts} />
		</div>
		<ClaimLegend meanings />
		<p class="width_atmost_md">
			<small>
				What a <a href="{resolve('/glossary')}#probe">probe</a> is, and what one cannot see, is on
				the <a href="{resolve('/coherence/gates')}#probes">gates page</a>.
			</small>
		</p>
	</section>

	{#each data.sections as section (section.name)}
		<section>
			<h2 id={section.name}><a href={resolve(section.path)}>{section.name}</a></h2>
			<p class="width_atmost_md">
				<small>
					Written by {section.written_by}. Claims checked against the repos on
					<time datetime={section.claims_checked}>{section.claims_checked}</time>.
					{#if section.reviewed.of === 1}
						The maintainer {section.reviewed.done === 1 ? 'has reviewed' : 'has not yet reviewed'}
						the {section.reviewed.unit}.
					{:else}
						The maintainer has reviewed {section.reviewed.done} of {section.reviewed.of}
						{section.reviewed.unit}s.
					{/if}
				</small>
			</p>
			<div class="overflow-x:auto">
				<table>
					<thead>
						<tr>
							<th scope="col">Records</th>
							<th scope="col" class="bar-column"><span class="sr_only">Split</span></th>
							<th scope="col" class="text-align:right">Count</th>
							{#each claim_holds as hold (hold)}
								<th scope="col" class="text-align:right" title={claim_hold_labels[hold].meaning}>
									{claim_hold_labels[hold].label}
								</th>
							{/each}
						</tr>
					</thead>
					<tbody>
						{#each section.kinds as kind (kind.label)}
							<tr>
								<th scope="row" class="text-align:left">
									<a href="{resolve(kind.path)}{kind.anchor ? `#${kind.anchor}` : ''}">
										{kind.label}
									</a>
								</th>
								<td class="bar-column"><ClaimBar counts={kind.counts} /></td>
								<td class="count">{kind.total}</td>
								{#each claim_holds as hold (hold)}
									<td class="count">
										{#if kind.counts[hold] > 0}
											{kind.counts[hold]}
										{:else}
											<span class="text_50" aria-hidden="true">–</span><span class="sr_only">
												0
											</span>
										{/if}
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
					<tfoot>
						<tr>
							<th scope="row" class="text-align:left">All of {section.name}</th>
							<td class="bar-column"><ClaimBar counts={section.counts} /></td>
							<td class="count"><strong>{section.total}</strong></td>
							{#each claim_holds as hold (hold)}
								<td class="count"><strong>{section.counts[hold]}</strong></td>
							{/each}
						</tr>
					</tfoot>
				</table>
			</div>
		</section>
	{/each}

	<section>
		<h2 id="unheld">Records nothing holds</h2>
		<p class="width_atmost_md">
			The records counted under {claim_hold_labels.none.label.toLowerCase()}, each by name: a
			sentence with no link and no probe, which stands until someone reads it against the repos.
		</p>
		{#each unheld_sections as { section, unheld } (section.name)}
			<h3>{section.name}</h3>
			<ul>
				{#each unheld as { kind, record }, index (index)}
					<li>
						<a href="{resolve(record.path)}{record.anchor ? `#${record.anchor}` : ''}">
							{record.label}
						</a>
						<small class="text_70">{kind}</small>
					</li>
				{/each}
			</ul>
		{/each}
	</section>
</PageSections>

<style>
	.totals {
		margin-bottom: var(--space_lg);
	}
	/* wide enough to compare the splits down the column, and no wider */
	.bar-column {
		width: var(--distance_xs);
		vertical-align: middle;
	}
	.count {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
</style>
