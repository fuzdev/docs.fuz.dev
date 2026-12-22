<script lang="ts">
	/**
	 * The actions kept with a person against what holds each: a row for each
	 * action and a column for each mechanism, hardest to get past first, with
	 * a mark where the mechanism holds some part of the action. A row with a
	 * mark only in the last column rests on a written rule alone.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import { kept_action_id, kept_actions, mechanism_ids, mechanisms } from './coherence.ts';
	import { coherence_inventory_pages } from './coherence_pages.ts';

	const {
		legend = false
	}: {
		/** Whether to say what each mechanism means under the table, which the actions page does. */
		legend?: boolean;
	} = $props();

	const rule_only_count = kept_actions.filter(
		(kept) => kept.held_by.length === 1 && kept.held_by[0] === 'rule'
	).length;

	const page = resolve(coherence_inventory_pages.actions.path);
</script>

<div class="overflow-x:auto">
	<table class="actions-matrix">
		<caption class="sr_only">
			Each kept action against the mechanisms that hold some part of it
		</caption>
		<thead>
			<tr>
				<th scope="col">Action</th>
				{#each mechanism_ids as id (id)}
					<th scope="col" title={mechanisms[id].meaning}>{mechanisms[id].label}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each kept_actions as kept (kept.action)}
				<tr>
					<th scope="row" class="text-align:left">
						<a href="{page}#{kept_action_id(kept)}">{kept.action}</a>
					</th>
					{#each mechanism_ids as id (id)}
						<td class="text-align:center">
							{#if kept.held_by.includes(id)}
								<span class="mark" aria-hidden="true"></span><span class="sr_only">
									holds a part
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
<p class="width_atmost_md">
	<small>
		A written rule and nothing else holds {rule_only_count} of the {kept_actions.length} actions. A
		mark says the mechanism holds some part of the action, which the action's entry names.
	</small>
</p>
{#if legend}
	<ul class="unstyled row_wrap gap_md mb_lg">
		{#each mechanism_ids as id (id)}
			<li>
				<small>
					<strong>{mechanisms[id].label}</strong>
					<span class="text_70">{mechanisms[id].meaning}</span>
				</small>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.mark {
		display: inline-block;
		width: var(--space_sm);
		height: var(--space_sm);
		border-radius: 50%;
		background-color: var(--text_70);
	}
</style>
