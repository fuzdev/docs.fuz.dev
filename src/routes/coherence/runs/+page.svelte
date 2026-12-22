<script lang="ts">
	import { resolve } from '$app/paths';

	import {
		gate_id,
		oracle_comparison_id,
		passages,
		run_when_ids,
		run_whens
	} from '#routes/coherence/coherence.ts';
	import {
		coherence_inventory_pages,
		coherence_runs_page
	} from '#routes/coherence/coherence_pages.ts';
	import { project_runs, runs_sections } from '#routes/coherence/project_runs.ts';
	import RunsMatrix from '#routes/coherence/RunsMatrix.svelte';
	import PageSections from '#routes/PageSections.svelte';
	import { stack_snapshot } from '#routes/projects/stack_data.ts';

	const runs = project_runs();

	const gates_href = resolve(coherence_inventory_pages.gates.path);
	const oracles_href = resolve(coherence_inventory_pages.oracles.path);
</script>

<svelte:head>
	<title>{coherence_runs_page.title.toLowerCase()} - coherence - docs.fuz.dev</title>
</svelte:head>

<PageSections sections={runs_sections()}>
	<header>
		<h1>{coherence_runs_page.title}</h1>
		<p class="width_atmost_md">{passages.runs}</p>
		<p class="width_atmost_md">
			<small>
				Computed from the <a href={gates_href}>gates</a> and the
				<a href={oracles_href}>oracle comparisons</a>, where each row and its probes are. The
				classes of repos are read from the repos' own files on
				<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>.
			</small>
		</p>
	</header>
	<RunsMatrix
		heading="Project"
		caption="How many gates and parts of comparisons of each project run at each time"
		rows={runs.map(({ project, counts }) => ({
			label: project.name,
			href: `#${project.name}`,
			counts
		}))}
	/>

	{#each runs as { project, gates, comparisons } (project.name)}
		<section class="group pt_lg">
			<h2 id={project.name}>
				<a href={resolve('/projects/[name]', { name: project.name })}>{project.name}</a>
			</h2>
			<dl class="record-fields">
				{#each run_when_ids as when (when)}
					{@const gates_then = gates.filter((gate) => gate.runs === when)}
					{@const parts_then = comparisons.flatMap((comparison) =>
						comparison.runs.filter((run) => run.when === when).map((run) => ({ comparison, run }))
					)}
					{#if gates_then.length > 0 || parts_then.length > 0}
						<dt title={run_whens[when].meaning}>{run_whens[when].label}</dt>
						<dd>
							<ul class="unstyled">
								{#each gates_then as gate (gate.gate)}
									<li>
										<a href="{gates_href}#{gate_id(gate)}">{gate.gate}</a>
										<small class="text_70">gate</small>
									</li>
								{/each}
								{#each parts_then as { comparison, run } (oracle_comparison_id(comparison))}
									<li>
										<a href="{oracles_href}#{oracle_comparison_id(comparison)}">
											{comparison.project} against {comparison.against}
										</a>{#if run.what}<span class="text_70">:</span> {run.what}{/if}
										<small class="text_70">comparison</small>
									</li>
								{/each}
							</ul>
						</dd>
					{/if}
				{/each}
			</dl>
		</section>
	{/each}
</PageSections>

<style>
	.group {
		border-top: var(--border_width) solid var(--border_color);
	}
</style>
