<script lang="ts">
	/**
	 * The rules that moved down the ladder, drawn on the ladder's own rungs: a
	 * row for each rule as it was, and a mark at each rung that holds it now.
	 * Every mark sits at the lower rungs, which is what moving down means.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import { moved_rule_id, moved_rules, rung_ids, rungs } from './coherence.ts';
	import { coherence_inventory_pages, coherence_rungs_page } from './coherence_pages.ts';

	const page = resolve(coherence_inventory_pages.moved.path);
</script>

<div class="overflow-x:auto">
	<table class="moved-matrix">
		<caption class="sr_only">Each rule that moved down against the rungs that hold it now</caption>
		<thead>
			<tr>
				<th scope="col">The rule was</th>
				{#each rung_ids as rung_id (rung_id)}
					<th scope="col" title={rungs[rung_id].how}>
						<a href="{resolve(coherence_rungs_page.path)}#{rung_id}">
							{rungs[rung_id].label}
						</a>
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each moved_rules as moved (moved.was)}
				<tr>
					<th scope="row" class="text-align:left">
						<a href="{page}#{moved_rule_id(moved)}">{moved.was}</a>
					</th>
					{#each rung_ids as rung_id (rung_id)}
						<td class="text-align:center">
							{#if moved.to.includes(rung_id)}
								<span class="mark" aria-hidden="true"></span><span class="sr_only">
									holds it now
								</span>
							{:else}
								<span class="text_50" aria-hidden="true">–</span><span class="sr_only">no</span>
							{/if}
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.mark {
		display: inline-block;
		width: var(--space_sm);
		height: var(--space_sm);
		border-radius: 50%;
		background-color: var(--text_70);
	}
</style>
