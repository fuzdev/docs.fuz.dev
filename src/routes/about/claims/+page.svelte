<script lang="ts">
	import { resolve } from '$app/paths';

	import { claim_hold_labels, claim_holds, claim_sections } from './claims_summary.ts';
</script>

<svelte:head>
	<title>what holds this site's claims - about - docs.fuz.dev</title>
</svelte:head>

<div>
	<header>
		<h1>What holds this site's claims</h1>
		<p class="width_atmost_md">
			Each record of the <a href={resolve('/coherence')}>coherence</a>,
			<a href={resolve('/values')}>values</a>, <a href={resolve('/verify')}>verify</a> and
			<a href={resolve('/glossary')}>glossary</a> pages is a claim about the stack, written by a
			model. This page counts the records of each by the strongest thing that holds one, beside the
			day each page's claims were last checked against the repos and how far the maintainer's review
			has gone. It is computed from the pages' data and makes no claim of its own.
		</p>
		<ul class="unstyled column gap_xs mb_lg">
			{#each claim_holds as hold (hold)}
				<li>
					<small>
						<strong>{claim_hold_labels[hold].label}</strong>
						<span class="text_70">{claim_hold_labels[hold].meaning}</span>
					</small>
				</li>
			{/each}
		</ul>
		<p class="width_atmost_md">
			<small>
				What a probe is, and what one cannot see, is on the
				<a href="{resolve('/coherence/gates')}#probes">gates page</a>.
			</small>
		</p>
	</header>

	{#each claim_sections as section (section.name)}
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
								<td class="text-align:right">{kind.total}</td>
								{#each claim_holds as hold (hold)}
									<td class="text-align:right">
										{#if kind.counts[hold] > 0}
											{kind.counts[hold]}
										{:else}
											<span class="text_70" aria-hidden="true">–</span><span class="sr_only">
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
							<td class="text-align:right"><strong>{section.total}</strong></td>
							{#each claim_holds as hold (hold)}
								<td class="text-align:right"><strong>{section.counts[hold]}</strong></td>
							{/each}
						</tr>
					</tfoot>
				</table>
			</div>
		</section>
	{/each}
</div>
