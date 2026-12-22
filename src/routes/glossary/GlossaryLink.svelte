<script lang="ts">
	/**
	 * A word linked to its entry on the glossary page, with the definition as
	 * the link's title. The term's id is typed, so a link to a term the
	 * glossary lacks fails the typecheck. It is drawn as a dotted underline in
	 * the text's own color, apart from a link to evidence.
	 *
	 * @module
	 */

	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';

	import { glossary_term, type GlossaryTermId } from './glossary.ts';

	const {
		term,
		children
	}: {
		term: GlossaryTermId;
		/** The words to link, when they are not the term as the glossary writes it. */
		children?: Snippet;
	} = $props();

	const entry = $derived(glossary_term(term));
</script>

<a class="glossary-link" href="{resolve('/glossary')}#{term}" title={entry.definition}>
	{#if children}{@render children()}{:else}{entry.term}{/if}
</a>

<style>
	.glossary-link {
		color: inherit;
		font-weight: inherit;
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
	}
</style>
