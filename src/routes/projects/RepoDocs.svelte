<script lang="ts">
	/**
	 * A repo's own docs as links, grouped by where they are: each by its path,
	 * with the title the file gives itself where that says more.
	 *
	 * @module
	 */

	import Mdz from '@fuzdev/mdz/Mdz.svelte';

	import { repo_file_url } from './stack_data.ts';
	import { stack_doc_groups, stack_doc_title } from './stack_docs.ts';
	import type { StackRepo } from './stack_snapshot.ts';

	const { repo }: { repo: StackRepo } = $props();
</script>

<dl class="record-fields mb_md">
	{#each stack_doc_groups(repo.docs) as group (group.label)}
		<dt>{group.label}</dt>
		<dd>
			<ul class="unstyled">
				{#each group.docs as doc (doc.path)}
					{@const title = stack_doc_title(doc, repo.repo)}
					<li>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a href={repo_file_url(repo, doc.path)}><code>{doc.path}</code></a>
						{#if title !== null}
							<small class="text_70"><Mdz content={title} inline /></small>
						{/if}
					</li>
				{/each}
			</ul>
		</dd>
	{/each}
</dl>

<style>
	code {
		overflow-wrap: anywhere;
	}
	@media (max-width: 699px) {
		.record-fields {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
