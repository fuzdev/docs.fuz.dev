<script lang="ts">
	/**
	 * The stack projects a record names, each linked to its page: the same
	 * projects whose pages list the record, since both ask `record_projects`.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';

	import { record_projects } from './project_mention.ts';

	const {
		record
	}: {
		/** A string, or any record of a data page, searched whole. */
		record: unknown;
	} = $props();

	const projects = $derived(record_projects(record));
</script>

{#each projects as project, index (project.name)}
	{#if index > 0}{' '}{/if}<a href={resolve('/projects/[name]', { name: project.name })}>
		{project.name}
	</a>
{/each}
