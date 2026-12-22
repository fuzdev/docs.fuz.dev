<script lang="ts">
	import Mdz from '@fuzdev/mdz/Mdz.svelte';
	import { resolve } from '$app/paths';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';

	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';
	import ActionsMatrix from './ActionsMatrix.svelte';
	import {
		claims_checked,
		failure_reached_holds,
		failures,
		families,
		family_failures,
		family_ids,
		hold_id,
		hold_statuses,
		intro,
		passages,
		rung_ids,
		rungs,
		written_by
	} from './coherence.ts';
	import {
		coherence_family_paths,
		coherence_gaps_page,
		coherence_inventory_pages,
		coherence_rungs_page,
		coherence_runs_page
	} from './coherence_pages.ts';
	import HoldLegend from './HoldLegend.svelte';
	import HoldMark from './HoldMark.svelte';
	import MovedMatrix from './MovedMatrix.svelte';
	import { comparison_run_counts, gate_run_counts } from './run_counts.ts';
	import RungBar from './RungBar.svelte';
	import { rung_tally, rung_tally_text } from './rung_tally.ts';
	import RunsMatrix from './RunsMatrix.svelte';

	const site = site_context.get();

	const reviewed_count = failures.filter((f) => f.reviewed).length;
	const review_state =
		reviewed_count === 0
			? 'has not yet reviewed it'
			: reviewed_count === failures.length
				? 'has reviewed every failure row'
				: `has reviewed ${reviewed_count} of its ${failures.length} failure rows`;

	// the opening's first paragraph leads the page, and the rest follows the grid
	const [lead, ...opening] = intro;

	const reached = failures.flatMap((failure) => failure_reached_holds(failure));
	const in_places_count = reached.filter(({ hold }) => hold.status === 'in_places').length;
</script>

<svelte:head>
	<title>keeping software coherent at agent speed - docs.fuz.dev</title>
</svelte:head>

<div>
	<header>
		<h1>Keeping software coherent at agent speed</h1>
		{#if lead}
			<p class="width_atmost_md"><Mdz content={lead} inline /></p>
		{/if}
	</header>

	<section>
		<h2 id="grid">The grid</h2>
		<p class="width_atmost_md">{passages.grid}</p>
		<HoldLegend />
		<div class="grid-box">
			<table class="failure-grid">
				<thead>
					<tr>
						<th scope="col"><GlossaryLink term="failure">Failure</GlossaryLink></th>
						{#each rung_ids as rung_id (rung_id)}
							<th scope="col">
								<a href={resolve('/coherence/rungs/[rung]', { rung: rung_id })}>
									{rungs[rung_id].label}
								</a>
								<small class="text_70 display:block font-weight:normal">
									{rungs[rung_id].how}
								</small>
							</th>
						{/each}
					</tr>
				</thead>
				{#each family_ids as family_id (family_id)}
					{@const family_href = resolve(coherence_family_paths[family_id])}
					<tbody>
						<tr>
							<th scope="rowgroup" colspan={rung_ids.length + 1} class="text-align:left">
								<a href={family_href}>{families[family_id].label}</a>
								<small class="text_70 display:block font-weight:normal">
									{families[family_id].summary}
								</small>
							</th>
						</tr>
						{#each family_failures(family_id) as failure (failure.id)}
							<tr>
								<th scope="row" class="text-align:left">
									<a href="{family_href}#{failure.id}">{failure.name}</a>
								</th>
								{#each rung_ids as rung_id (rung_id)}
									{@const hold = failure.holds[rung_id]}
									<td class={['cell', hold?.status ?? 'blank']}>
										<span class="rung-name text_70">{rungs[rung_id].label}</span>
										{#if hold}
											<a class="hold" href="{family_href}#{hold_id(failure, rung_id)}">
												<HoldMark status={hold.status} /><span class="sr_only">
													{hold_statuses[hold.status].label}:
												</span>
												{hold.label}{#if hold.status !== 'unreachable' && hold.wanted}
													{' '}<HoldMark status="wanted" /><span class="sr_only">
														, more wanted
													</span>
												{/if}
											</a>
										{:else}
											<span class="text_50" aria-hidden="true">–</span>
											<span class="sr_only">nothing</span>
										{/if}
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				{/each}
				<tfoot>
					<tr>
						<th scope="row" class="text-align:left">
							<a href={resolve(coherence_rungs_page.path)}>
								Of {failures.length} failures, by rung
							</a>
						</th>
						{#each rung_ids as rung_id (rung_id)}
							{@const tally = rung_tally(rung_id)}
							<td>
								<span class="rung-name text_70">{rungs[rung_id].label}</span>
								<span class="tally">
									<RungBar {tally} />
									<small class="text_70">{rung_tally_text(tally)}</small>
								</span>
							</td>
						{/each}
					</tr>
				</tfoot>
			</table>
		</div>
		<p class="width_atmost_md">
			<small>
				{in_places_count} of the {reached.length} <GlossaryLink term="hold">holds</GlossaryLink> are
				in places: <a href={resolve(coherence_gaps_page.path)}>what each leaves out</a>, gathered.
			</small>
		</p>
	</section>

	<section>
		<h2 id="runs">When the checks run</h2>
		<RunsMatrix
			heading="Kind of check"
			caption="How many gates and oracle comparisons run at each time"
			rows={[
				{
					label: coherence_inventory_pages.gates.title,
					href: resolve(coherence_inventory_pages.gates.path),
					counts: gate_run_counts()
				},
				{
					label: coherence_inventory_pages.oracles.title,
					href: resolve(coherence_inventory_pages.oracles.path),
					counts: comparison_run_counts()
				}
			]}
		/>
		<p class="width_atmost_md">
			<small>
				By project: <a href={resolve(coherence_runs_page.path)}>{coherence_runs_page.title}</a>.
			</small>
		</p>
	</section>

	<section>
		<h2 id="moved">{coherence_inventory_pages.moved.title}</h2>
		<p class="width_atmost_md">{passages.moved}</p>
		<MovedMatrix />
	</section>

	<section>
		<h2 id="actions">{coherence_inventory_pages.actions.title}</h2>
		<p class="width_atmost_md">{passages.actions}</p>
		<ActionsMatrix />
	</section>

	<section>
		<h2 id="opening">About this section</h2>
		{#each opening as paragraph (paragraph)}
			<p class="width_atmost_md"><Mdz content={paragraph} inline /></p>
		{/each}
		<p class="width_atmost_md">
			The projects named are the ones on the <a href="https://www.fuz.dev/stack">Fuz stack page</a>.
			See also the <a href={resolve('/skills')}>skills</a> the written rung cites, the
			<a href={resolve('/values')}>values</a>, and the <a href={resolve('/glossary')}>glossary</a>
			for the words used here.
		</p>
		<p class="width_atmost_md">
			<small>
				{written_by} wrote this section and its
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href="{site.repo_url}/blob/main/src/routes/coherence/coherence.ts">data file</a>. Its
				claims were checked against the repos on
				<time datetime={claims_checked}>{claims_checked}</time>. The maintainer {review_state}.
			</small>
		</p>
	</section>
</div>

<style>
	.failure-grid td,
	.failure-grid th {
		vertical-align: top;
	}
	/* the mark and the shade carry a cell's status, so its words read as text */
	.hold {
		color: inherit;
		font-weight: normal;
	}
	/* a held cell is shaded, deeper where the hold is throughout, and a blank one is left as a hole */
	.cell.throughout {
		background-color: var(--shade_20);
	}
	.cell.in_places {
		background-color: var(--shade_10);
	}
	.tally {
		display: flex;
		flex-direction: column;
		gap: var(--space_xs);
	}
	/* the rung's name sits in the column header when there are columns */
	.rung-name {
		display: none;
	}
	/* the grid answers to the room it has, which the sidebar changes, not to the viewport */
	.grid-box {
		container-type: inline-size;
	}
	/* without room for five columns each failure is a card, its rungs the steps down it */
	@container (max-width: 720px) {
		.failure-grid,
		.failure-grid tbody,
		.failure-grid tfoot,
		.failure-grid tr,
		.failure-grid th,
		.failure-grid td {
			display: block;
		}
		.failure-grid thead {
			display: none;
		}
		.failure-grid tr {
			padding: var(--space_md) 0;
		}
		.failure-grid td {
			display: grid;
			grid-template-columns: var(--space_xl7) minmax(0, 1fr);
			gap: var(--space_sm);
		}
		.rung-name {
			display: block;
		}
	}
</style>
