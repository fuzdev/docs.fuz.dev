<script lang="ts">
	import { resolve } from '$app/paths';
	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import {
		oracle_comparison_id,
		oracle_discipline_ids,
		oracle_disciplines,
		oracle_kinds,
		passages,
		run_whens
	} from '#routes/coherence/coherence.ts';
	import { coherence_inventory_pages } from '#routes/coherence/coherence_pages.ts';
	import InventoryHeader from '#routes/coherence/InventoryHeader.svelte';
	import { oracle_groups, oracle_sections } from '#routes/coherence/oracle_groups.ts';
	import Probes from '#routes/coherence/Probes.svelte';
	import { comparison_run_counts } from '#routes/coherence/run_counts.ts';
	import RunsMatrix from '#routes/coherence/RunsMatrix.svelte';
	import PageSections from '#routes/PageSections.svelte';
</script>

<PageSections sections={oracle_sections}>
	<InventoryHeader inventory="oracles" />
	<RunsMatrix
		heading="Project"
		caption="How many comparisons of each project have a part that runs at each time"
		rows={oracle_groups.map((group) => ({
			label: group.project.name,
			href: `#${group.project.name}`,
			counts: comparison_run_counts(group.comparisons)
		}))}
	/>
	<p class="width_atmost_md">{passages.disciplines}</p>
	<ul class="unstyled row_wrap gap_md mb_lg">
		{#each oracle_discipline_ids as id (id)}
			<li>
				<small>
					<strong>{oracle_disciplines[id].label}</strong>
					<span class="text_70">{oracle_disciplines[id].meaning}</span>
				</small>
			</li>
		{/each}
	</ul>
	<p class="width_atmost_md">
		{passages.probes_short}
		<a href="{resolve(coherence_inventory_pages.gates.path)}#probes">
			What a probe checks, and what it cannot see
		</a>.
	</p>

	{#each oracle_groups as group (group.project.name)}
		<section class="group pt_lg">
			<h2 id={group.project.name}>
				<a href={resolve('/projects/[name]', { name: group.project.name })}>
					{group.project.name}
				</a>
			</h2>
			{#each group.comparisons as comparison (oracle_comparison_id(comparison))}
				{@const kind = oracle_kinds[comparison.kind]}
				<article id={oracle_comparison_id(comparison)} class="record">
					<h3>
						{comparison.project} <span class="text_70">against</span>
						{comparison.against}
					</h3>
					<dl class="record-fields">
						<dt>Kind</dt>
						<dd>{kind.label} <small class="text_70">{kind.meaning}</small></dd>
						<dt>How</dt>
						<dd>{comparison.how}</dd>
						<dt>Runs</dt>
						<dd>
							<ul class="unstyled">
								{#each comparison.runs as run (run.when)}
									<li>
										<strong title={run_whens[run.when].meaning}>{run_whens[run.when].label}</strong
										>{#if run.what}<span class="text_70">:</span> {run.what}{/if}
										<Probes probes={run.probes ?? []} />
									</li>
								{/each}
							</ul>
						</dd>
						{#if comparison.disciplines}
							<dt>Kept meaningful by</dt>
							<dd>
								<ul class="unstyled">
									{#each comparison.disciplines as hold (hold.discipline)}
										<li>
											<strong title={oracle_disciplines[hold.discipline].meaning}>
												{oracle_disciplines[hold.discipline].label}
											</strong><span class="text_70">:</span>
											{hold.does}
											<Mdz content={hold.source} inline />
											<Probes probes={hold.probes ?? []} />
										</li>
									{/each}
								</ul>
							</dd>
						{/if}
						<dt>Source</dt>
						<dd>
							<Mdz content={comparison.source} inline />
							<Probes probes={comparison.probes ?? []} />
						</dd>
					</dl>
				</article>
			{/each}
		</section>
	{/each}
</PageSections>

<style>
	.group {
		border-top: var(--border_width) solid var(--border_color);
	}
</style>
