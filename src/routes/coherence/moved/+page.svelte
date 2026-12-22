<script lang="ts">
	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import { moved_rule_id, moved_rules, rungs } from '#routes/coherence/coherence.ts';
	import InventoryHeader from '#routes/coherence/InventoryHeader.svelte';
	import MovedMatrix from '#routes/coherence/MovedMatrix.svelte';
	import ProjectLinks from '#routes/projects/ProjectLinks.svelte';
	import { record_projects } from '#routes/projects/project_mention.ts';
</script>

<InventoryHeader inventory="moved" />
<MovedMatrix />

<h2 id="entries">Each rule</h2>
{#each moved_rules as moved (moved.was)}
	<article id={moved_rule_id(moved)} class="record">
		<h3>{moved.was}</h3>
		<dl class="record-fields">
			<dt>It became</dt>
			<dd>{moved.became}</dd>
			<dt>Held now by</dt>
			<dd>{moved.to.map((rung_id) => rungs[rung_id].label).join(', ')}</dd>
			{#if record_projects(moved).length > 0}
				<dt>Names</dt>
				<dd><small><ProjectLinks record={moved} /></small></dd>
			{/if}
			<dt>Source</dt>
			<dd><Mdz content={moved.source} inline /></dd>
		</dl>
	</article>
{/each}
