<script lang="ts">
	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import ActionsMatrix from '#routes/coherence/ActionsMatrix.svelte';
	import { kept_action_id, kept_actions, mechanisms } from '#routes/coherence/coherence.ts';
	import InventoryHeader from '#routes/coherence/InventoryHeader.svelte';
	import ProjectLinks from '#routes/projects/ProjectLinks.svelte';
	import { record_projects } from '#routes/projects/project_mention.ts';
</script>

<InventoryHeader inventory="actions" />
<ActionsMatrix legend />

<h2 id="entries">Each action</h2>
{#each kept_actions as kept (kept.action)}
	<article id={kept_action_id(kept)} class="record">
		<h3>{kept.action}</h3>
		<dl class="record-fields">
			<dt>Held by</dt>
			<dd>{kept.held_by.map((id) => mechanisms[id].label).join(', ')}</dd>
			<dt>How</dt>
			<dd>{kept.how}</dd>
			{#if record_projects(kept).length > 0}
				<dt>Names</dt>
				<dd><small><ProjectLinks record={kept} /></small></dd>
			{/if}
			<dt>Source</dt>
			<dd><Mdz content={kept.source} inline /></dd>
		</dl>
	</article>
{/each}
