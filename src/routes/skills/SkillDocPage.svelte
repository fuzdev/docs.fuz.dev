<script lang="ts">
	/**
	 * One skill document as a page: its title, the Markdown rendered with
	 * mdz, a column of its sections, the records of this site's data pages
	 * that cite it, the documents before and after it in its skill, and links
	 * to the source file and to the Markdown as a file.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';
	import Mdz from '@fuzdev/mdz/Mdz.svelte';
	import MdzRoot from '@fuzdev/mdz/MdzRoot.svelte';
	import Code from '@fuzdev/fuz_code/Code.svelte';
	import { site_context } from '@fuzdev/fuz_ui/site.svelte.ts';

	import PageSections from '#routes/PageSections.svelte';

	import { skill_backlinks } from './skill_backlinks.ts';
	import {
		SKILL_CITED_ID,
		SKILL_CITED_TITLE,
		skill_backlinks_in_order,
		skill_page_sections
	} from './skill_cited.ts';
	import { skill_doc_sections, skill_docs_in_order, type SkillDoc } from './skill_doc.ts';
	import { resolve_skill_route } from './skill_routes.ts';
	import { skills } from './skills_manifest.ts';

	const {
		doc,
		skill,
		base
	}: {
		doc: SkillDoc;
		/** The skill's name. */
		skill: string;
		/** The route the document's relative links resolve against. */
		base: string;
	} = $props();

	const site = site_context.get();

	// the skill's documents in reading order, and this one's place among them
	const docs = $derived(skill_docs_in_order(skills.find((s) => s.name === skill)));
	const index = $derived(docs.findIndex((d) => d.slug === doc.slug));
	const current = $derived(docs[index]);
	const previous = $derived(index > 0 ? docs[index - 1] : undefined);
	const next = $derived(index === -1 ? undefined : docs[index + 1]);

	// what cites the document, in the order of its headings
	const backlinks = $derived(
		skill_backlinks_in_order(
			(current && skill_backlinks[current.path]) ?? [],
			doc.headings.map((heading) => heading.id)
		)
	);

	// the document as the file it is, which the site serves beside its page
	const markdown_href = $derived(
		current?.file === undefined
			? resolve('/skills/[skill]/SKILL.md', { skill })
			: resolve('/skills/[skill]/references/[reference].md', { skill, reference: current.file })
	);

	const heading_title = (fragment: string): string =>
		doc.headings.find((h) => h.id === fragment)?.title ?? fragment;

	const sections = $derived(
		skill_page_sections(current?.path ?? '', skill_doc_sections(doc.headings))
	);
</script>

<svelte:head>
	<title>{doc.title} - {skill} - docs.fuz.dev</title>
</svelte:head>

<PageSections {sections}>
	<div class="width_atmost_md">
		<MdzRoot codeblock={Code}>
			<Mdz content={doc.content} {base} />
		</MdzRoot>
		{#if backlinks.length > 0}
			<section>
				<h2 id={SKILL_CITED_ID}>{SKILL_CITED_TITLE}</h2>
				<p>
					The records of this site's data pages that cite this document, under the heading each
					cites.
				</p>
				<ul class="unstyled">
					{#each backlinks as { fragment, citations } (fragment)}
						<li class="mb_md">
							{#if fragment === null}
								<strong>The document</strong>
							{:else}
								<a href="#{fragment}"><strong>{heading_title(fragment)}</strong></a>
							{/if}
							<ul>
								{#each citations as citation (
									`${citation.path}#${citation.anchor}|${citation.label}`
								)}
									<li>
										<a
											href="{resolve(citation.path)}{citation.anchor === null
												? ''
												: `#${citation.anchor}`}"
										>
											{citation.label}
										</a>
									</li>
								{/each}
							</ul>
						</li>
					{/each}
				</ul>
			</section>
		{/if}
		{#if previous || next}
			<nav
				aria-label="the documents of the {skill} skill"
				class="display:flex justify-content:space-between gap_lg mt_xl5"
			>
				<div>
					{#if previous}
						<small class="text_70">previous</small>
						<div><a href={resolve_skill_route(previous.path)}>{previous.title}</a></div>
					{/if}
				</div>
				<div class="text-align:right">
					{#if next}
						<small class="text_70">next</small>
						<div><a href={resolve_skill_route(next.path)}>{next.title}</a></div>
					{/if}
				</div>
			</nav>
		{/if}
		<footer class="mt_xl">
			<small>
				source:
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href="{site.repo_url}/blob/main/{doc.source}">{doc.source}</a>
				<span class="text_70">·</span>
				<a href={markdown_href}>as Markdown</a>
			</small>
		</footer>
	</div>
</PageSections>
