<script lang="ts">
	import { resolve } from '$app/paths';
	import Mdz from '@fuzdev/mdz/Mdz.svelte';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';

	import Probes from '#routes/coherence/Probes.svelte';
	import PageSections from '#routes/PageSections.svelte';
	import {
		checks,
		claims_checked,
		intro,
		reviewed,
		verify_sections,
		written_by
	} from './verify.ts';

	const site = site_context.get();
</script>

<svelte:head>
	<title>what a reader can verify - docs.fuz.dev</title>
</svelte:head>

<PageSections sections={verify_sections}>
	<header>
		<h1>What a reader can verify</h1>
		<p class="width_atmost_md">
			{intro} A line may carry <a href="{resolve('/glossary')}#probe">probes</a>: what a file or a
			CI step of a repo must show for the line to still stand.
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
	<div class="overflow-x:auto">
		<table>
			<thead>
				<tr>
					<th scope="col">Check</th>
					<th scope="col">What passing it shows</th>
					<th scope="col">Where it is built</th>
					<th scope="col">What it leaves out</th>
				</tr>
			</thead>
			<tbody>
				{#each checks as check (check.id)}
					<tr id={check.id}>
						<th scope="row" class="text-align:left">
							{check.name}
							{#if check.tool}
								<div>
									<small><a href={resolve(check.tool.path)}>{check.tool.label}</a></small>
								</div>
							{/if}
						</th>
						<td>{check.shows}</td>
						<td>
							<ul class="unstyled">
								{#each check.built as built (built.text)}
									<li>
										<Mdz content={built.text} inline />
										<Probes probes={built.probes ?? []} />
									</li>
								{/each}
							</ul>
						</td>
						<td>
							<ul class="unstyled">
								{#each check.limits as limit (limit.text)}
									<li>
										<Mdz content={limit.text} inline />
										<Probes probes={limit.probes ?? []} />
									</li>
								{/each}
							</ul>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</PageSections>
