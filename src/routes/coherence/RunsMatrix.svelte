<script lang="ts">
	/**
	 * Counts against when a check runs, soonest first: a row for each thing
	 * counted and a column for each time. A cell is shaded by its count
	 * against the largest in the table, and prints the count, so the shade
	 * repeats what the figure says. Under it is what each time means.
	 *
	 * @module
	 */

	import GlossaryLink from '#routes/glossary/GlossaryLink.svelte';

	import { run_when_ids, run_whens, type RunWhenId } from './coherence.ts';
	import type { RunCounts } from './run_counts.ts';

	const {
		heading,
		rows,
		column_href,
		caption,
		legend = true
	}: {
		/** What the rows are, for the first column's header. */
		heading: string;
		/** A row's `href` is resolved by the caller. */
		rows: Array<{ label: string; href?: string; counts: RunCounts }>;
		/** Where a column's header leads, when the page has a section for the time. */
		column_href?: (when: RunWhenId) => string | undefined;
		caption: string;
		/** Whether to say what each time means under the table, which a page whose sections say it leaves out. */
		legend?: boolean;
	} = $props();

	const largest = $derived(
		Math.max(1, ...rows.flatMap((row) => run_when_ids.map((when) => row.counts[when])))
	);
</script>

<div class="page-index overflow-x:auto">
	<table class="runs-matrix">
		<caption class="sr_only">
			{caption}
		</caption>
		<thead>
			<tr>
				<th scope="col">{heading}</th>
				{#each run_when_ids as when (when)}
					{@const href = column_href?.(when)}
					<th scope="col" title={run_whens[when].meaning}>
						<!-- the caller resolves it -->
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						{#if href}<a {href}>{run_whens[when].label}</a>{:else}{run_whens[when].label}{/if}
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.label)}
				<tr>
					<th scope="row" class="text-align:left">
						<!-- the caller resolves it -->
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						{#if row.href}<a href={row.href}>{row.label}</a>{:else}{row.label}{/if}
					</th>
					{#each run_when_ids as when (when)}
						{@const count = row.counts[when]}
						<td class="count" style:--level={count / largest}>
							{#if count > 0}
								{count}
							{:else}
								<span class="text_50" aria-hidden="true">–</span><span class="sr_only">0</span>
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
		The columns run soonest first, by how long a break can sit before the check reports it. A
		<GlossaryLink term="gate" /> or a comparison counts at each time a part of it runs.
	</small>
</p>
{#if legend}
	<ul class="unstyled row_wrap gap_md mb_lg">
		{#each run_when_ids as when (when)}
			<li>
				<small>
					<strong>{run_whens[when].label}</strong>
					<span class="text_70">{run_whens[when].meaning}</span>
				</small>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.count {
		text-align: right;
		font-variant-numeric: tabular-nums;
		/* one hue, deeper where more runs: the figure in the cell is the value */
		background-color: color-mix(in oklab, var(--accent_50) calc(var(--level) * 40%), transparent);
	}
</style>
