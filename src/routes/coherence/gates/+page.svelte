<script lang="ts">
	import { resolve } from '$app/paths';
	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import { gate_gaps, gate_id, passages, run_whens } from '#routes/coherence/coherence.ts';
	import InventoryHeader from '#routes/coherence/InventoryHeader.svelte';
	import Probes from '#routes/coherence/Probes.svelte';
	import { gate_groups, gate_run_counts, gates_sections } from '#routes/coherence/run_counts.ts';
	import RunsMatrix from '#routes/coherence/RunsMatrix.svelte';
	import PageSections from '#routes/PageSections.svelte';
	import ProjectLinks from '#routes/projects/ProjectLinks.svelte';
	import { record_projects } from '#routes/projects/project_mention.ts';
	import { repo_classes } from '#routes/projects/repo_classes.ts';
	import { class_repos, stack_snapshot } from '#routes/projects/stack_data.ts';
</script>

<PageSections sections={gates_sections}>
	<InventoryHeader inventory="gates" />
	<RunsMatrix
		heading="Kind of check"
		caption="How many kinds of gate run at each time"
		rows={[{ label: 'Gates', counts: gate_run_counts() }]}
		column_href={(when) => (gates_sections[when] ? `#${when}` : undefined)}
		legend={false}
	/>
	<p class="width_atmost_md">
		{passages.where_class}
		<small>
			Read from the repos on
			<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>.
		</small>
	</p>
	<p id="probes" class="width_atmost_md">{passages.probes}</p>

	{#each gate_groups as group (group.when)}
		<section class="group pt_lg">
			<h2 id={group.when}>{run_whens[group.when].label}</h2>
			<p class="width_atmost_md">{run_whens[group.when].meaning}</p>
			{#each group.gates as gate (gate.gate)}
				<article id={gate_id(gate)} class="record">
					<h3>{gate.gate}</h3>
					<dl class="record-fields">
						<dt>Catches</dt>
						<dd>{gate.catches}</dd>
						<dt>Where</dt>
						<dd>
							{gate.where}
							{#if gate.where_class}
								{@const members = class_repos(gate.where_class)}
								<details>
									<summary>
										<small>
											{members.length} repos {repo_classes[gate.where_class].label}
										</small>
									</summary>
									<small>
										{#each members as repo, index (repo.repo)}
											{#if index > 0},{' '}{/if}<a
												href={resolve('/projects/[name]', { name: repo.project })}
											>
												{repo.repo}
											</a>
										{/each}
									</small>
								</details>
							{/if}
						</dd>
						{#if record_projects(gate).length > 0}
							<dt>Names</dt>
							<dd><small><ProjectLinks record={gate} /></small></dd>
						{/if}
						<dt>Source</dt>
						<dd>
							<Mdz content={gate.source} inline />
							<Probes probes={gate.probes ?? []} />
						</dd>
					</dl>
				</article>
			{/each}
		</section>
	{/each}

	<section class="group pt_lg">
		<h2 id="gaps">CI gaps</h2>
		<p class="width_atmost_md">{passages.gate_gaps}</p>
		<ul>
			{#each gate_gaps as gap (gap)}
				<li><Mdz content={gap} inline /></li>
			{/each}
		</ul>
	</section>
</PageSections>

<style>
	.group {
		border-top: var(--border_width) solid var(--border_color);
	}
</style>
