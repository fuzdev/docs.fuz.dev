<script lang="ts">
	import { resolve } from '$app/paths';
	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import {
		oracle_discipline_ids,
		oracle_disciplines,
		oracle_kind_ids,
		oracle_kinds,
		passages,
		run_whens
	} from '#routes/coherence/coherence.ts';
	import { coherence_inventory_pages } from '#routes/coherence/coherence_pages.ts';
	import InventoryHeader from '#routes/coherence/InventoryHeader.svelte';
	import { oracle_groups, oracle_sections } from '#routes/coherence/oracle_groups.ts';
	import PageSections from '#routes/PageSections.svelte';
	import Probes from '#routes/coherence/Probes.svelte';
	import RunLegend from '#routes/coherence/RunLegend.svelte';
</script>

<PageSections sections={oracle_sections}>
	<InventoryHeader inventory="oracles" />
	<p class="width_atmost_md">{passages.disciplines}</p>
	<p class="width_atmost_md">
		{passages.probes_short}
		<a href="{resolve(coherence_inventory_pages.gates.path)}#probes">
			What a probe checks, and what it cannot see
		</a>.
	</p>
	<RunLegend />
	{#each oracle_groups as group (group.project.name)}
		<section>
			<h2 id={group.project.name}>
				<a href={resolve('/projects/[name]', { name: group.project.name })}>
					{group.project.name}
				</a>
			</h2>
			<div class="overflow-x:auto">
				<table>
					<thead>
						<tr>
							<th scope="col">Compared</th>
							<th scope="col">Against</th>
							<th scope="col">Kind</th>
							<th scope="col">How</th>
							<th scope="col">Runs</th>
							<th scope="col">Kept meaningful by</th>
							<th scope="col">Source</th>
						</tr>
					</thead>
					<tbody>
						{#each group.comparisons as comparison (`${comparison.project}|${comparison.against}`)}
							{@const kind = oracle_kinds[comparison.kind]}
							<tr>
								<th scope="row" class="text-align:left">{comparison.project}</th>
								<td>{comparison.against}</td>
								<td title={kind.meaning}>{kind.label}</td>
								<td>{comparison.how}</td>
								<td>
									{#each comparison.runs as run (run.when)}
										<div class="white-space:nowrap">
											<strong>{run_whens[run.when].label}</strong
											>{#if run.what}<span class="text_70">: {run.what}</span>{/if}
										</div>
										<Probes probes={run.probes ?? []} />
									{/each}
								</td>
								<td>
									{#each comparison.disciplines ?? [] as hold (hold.discipline)}
										<div>
											<strong title={oracle_disciplines[hold.discipline].meaning}>
												{oracle_disciplines[hold.discipline].label}
											</strong><span class="text_70">:</span>
											{hold.does}
											<Mdz content={hold.source} inline />
										</div>
										<Probes probes={hold.probes ?? []} />
									{/each}
								</td>
								<td>
									<Mdz content={comparison.source} inline />
									<Probes probes={comparison.probes ?? []} />
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>
	{/each}
	<ul class="unstyled row_wrap gap_md">
		{#each oracle_kind_ids as id (id)}
			<li>
				<small>
					<strong>{oracle_kinds[id].label}</strong>
					<span class="text_70">{oracle_kinds[id].meaning}</span>
				</small>
			</li>
		{/each}
	</ul>
	<ul class="unstyled row_wrap gap_md">
		{#each oracle_discipline_ids as id (id)}
			<li>
				<small>
					<strong>{oracle_disciplines[id].label}</strong>
					<span class="text_70">{oracle_disciplines[id].meaning}</span>
				</small>
			</li>
		{/each}
	</ul>
</PageSections>
