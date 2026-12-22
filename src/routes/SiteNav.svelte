<script lang="ts">
	/**
	 * The site's sidebar nav: each section of `site_sections` with its emoji,
	 * the skills and tools always listed under theirs, and, under the current
	 * section, the current skill's references, the coherence section's pages,
	 * or the stack-wide project pages and the projects. The coherence pages,
	 * the projects, and the sections of the verify and glossary pages come
	 * from a generated manifest, so the layout does not load the data files.
	 * A page's own sections are listed too, which wide screens show in the
	 * page's own column instead.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import MenuLink from '@fuzdev/fuz_ui/MenuLink.svelte';
	import { href_contains_current_page } from '@fuzdev/fuz_ui/page_helpers.ts';

	import { about_sections } from './about/about_sections.ts';
	import {
		nav_coherence_families,
		nav_coherence_rungs,
		nav_coherence_tables,
		nav_glossary_sections,
		nav_projects,
		nav_verify_sections
	} from './site_nav_manifest.ts';
	import { project_views } from './projects/project_views.ts';
	import { site_sections, type SiteSectionName } from './site_sections.ts';
	import { skill_page_sections } from './skills/skill_cited.ts';
	import { resolve_skill_route } from './skills/skill_routes.ts';
	import { skills } from './skills/skills_manifest.ts';
	import { tools } from './tools/tools_manifest.ts';
	import { values_sections } from './values/values_sections.ts';

	// the single pages that list their own sections
	const page_sections: Partial<Record<SiteSectionName, Record<string, string>>> = {
		values: values_sections,
		verify: nav_verify_sections,
		glossary: nav_glossary_sections,
		about: about_sections
	};
</script>

<!-- a skill document's sections, which wide screens show in the page's own column -->
{#snippet doc_sections(href: string, sections: Record<string, string>)}
	<ul class="unstyled sub narrow-only">
		{#each Object.entries(sections) as [id, title] (id)}
			<li>
				<!-- the caller passes a path it has resolved -->
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a class={['menuitem', { selected: id === page.url.hash.slice(1) }]} href="{href}#{id}">
					{title}
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<nav aria-label="site" class="p_md">
	<ul class="unstyled">
		{#each site_sections as section (section.name)}
			{@const section_href = resolve(`/${section.name}`)}
			{@const sections = page_sections[section.name]}
			<li>
				<!-- a section with pages of its own is selected only on its index -->
				<MenuLink
					class="menuitem"
					href={section_href}
					exact={section.name === 'skills' ||
						section.name === 'tools' ||
						section.name === 'coherence' ||
						section.name === 'projects'}
				>
					{section.icon}
					{section.name}
				</MenuLink>
				{#if section.name === 'skills'}
					<ul class="unstyled sub">
						{#each skills as skill (skill.name)}
							{@const skill_href = resolve_skill_route(skill.path)}
							<li>
								<MenuLink class="menuitem" href={skill_href} exact>{skill.name}</MenuLink>
								{#if page.url.pathname === skill_href}
									{@render doc_sections(
										skill_href,
										skill_page_sections(skill.path, skill.sections)
									)}
								{/if}
								{#if skill.references.length > 0 &&
									href_contains_current_page(skill_href, page.url)
								}
									<ul class="unstyled sub">
										{#each skill.references as ref (ref.slug)}
											{@const ref_href = resolve_skill_route(ref.path)}
											<li>
												<MenuLink class="menuitem" href={ref_href}>
													{ref.title}
												</MenuLink>
												{#if page.url.pathname === ref_href}
													{@render doc_sections(
														ref_href,
														skill_page_sections(ref.path, ref.sections)
													)}
												{/if}
											</li>
										{/each}
									</ul>
								{/if}
							</li>
						{/each}
					</ul>
				{:else if section.name === 'tools'}
					<ul class="unstyled sub">
						{#each tools as tool (tool.name)}
							<li>
								<MenuLink class="menuitem" href={resolve(`/tools/${tool.name}`)}>
									{tool.name}
								</MenuLink>
							</li>
						{/each}
					</ul>
				{:else if section.name === 'coherence' &&
					href_contains_current_page(section_href, page.url)
				}
					<ul class="unstyled sub">
						{#each nav_coherence_families as family (family.path)}
							{@const family_href = resolve(family.path)}
							<li>
								<MenuLink class="menuitem" href={family_href}>{family.label}</MenuLink>
								{#if href_contains_current_page(family_href, page.url)}
									<ul class="unstyled sub narrow-only">
										{#each family.failures as failure (failure.id)}
											<li>
												<a
													class={['menuitem', { selected: failure.id === page.url.hash.slice(1) }]}
													href="{family_href}#{failure.id}"
												>
													{failure.name}
												</a>
											</li>
										{/each}
									</ul>
								{/if}
							</li>
						{/each}
						<li>
							<MenuLink class="menuitem" href={resolve(nav_coherence_rungs.path)} exact>
								{nav_coherence_rungs.title}
							</MenuLink>
							{#if href_contains_current_page(resolve(nav_coherence_rungs.path), page.url)}
								<ul class="unstyled sub">
									{#each nav_coherence_rungs.rungs as rung (rung.id)}
										{@const rung_href = resolve('/coherence/rungs/[rung]', { rung: rung.id })}
										<li>
											<MenuLink class="menuitem" href={rung_href}>{rung.label}</MenuLink>
											{#if page.url.pathname === rung_href}
												<ul class="unstyled sub narrow-only">
													{#each Object.entries(rung.sections) as [id, title] (id)}
														<li>
															<a
																class={['menuitem', { selected: id === page.url.hash.slice(1) }]}
																href="{rung_href}#{id}"
															>
																{title}
															</a>
														</li>
													{/each}
												</ul>
											{/if}
										</li>
									{/each}
								</ul>
							{/if}
						</li>
						{#each nav_coherence_tables as table (table.path)}
							{@const table_href = resolve(table.path)}
							<li>
								<MenuLink class="menuitem" href={table_href}>{table.title}</MenuLink>
								{#if page.url.pathname === table_href}
									<ul class="unstyled sub narrow-only">
										{#each Object.entries(table.sections) as [id, title] (id)}
											<li>
												<a
													class={['menuitem', { selected: id === page.url.hash.slice(1) }]}
													href="{table_href}#{id}"
												>
													{title}
												</a>
											</li>
										{/each}
									</ul>
								{/if}
							</li>
						{/each}
					</ul>
				{:else if section.name === 'projects' && href_contains_current_page(section_href, page.url)}
					<ul class="unstyled sub">
						{#each project_views as view (view.path)}
							{@const view_href = resolve(view.path)}
							<li>
								<MenuLink class="menuitem" href={view_href}>{view.title}</MenuLink>
								{#if page.url.pathname === view_href}
									<ul class="unstyled sub narrow-only">
										{#each Object.entries(view.sections) as [id, title] (id)}
											<li>
												<a
													class={['menuitem', { selected: id === page.url.hash.slice(1) }]}
													href="{view_href}#{id}"
												>
													{title}
												</a>
											</li>
										{/each}
									</ul>
								{/if}
							</li>
						{/each}
						{#each nav_projects as project (project.name)}
							{@const project_href = resolve('/projects/[name]', { name: project.name })}
							<li>
								<MenuLink class="menuitem" href={project_href}>{project.name}</MenuLink>
								{#if page.url.pathname === project_href}
									<ul class="unstyled sub narrow-only">
										{#each Object.entries(project.sections) as [id, title] (id)}
											<li>
												<a
													class={['menuitem', { selected: id === page.url.hash.slice(1) }]}
													href="{project_href}#{id}"
												>
													{title}
												</a>
											</li>
										{/each}
									</ul>
								{/if}
							</li>
						{/each}
					</ul>
				{:else if sections && href_contains_current_page(section_href, page.url)}
					<ul class="unstyled sub narrow-only">
						{#each Object.entries(sections) as [id, title] (id)}
							<li>
								<a
									class={['menuitem', { selected: id === page.url.hash.slice(1) }]}
									href="{section_href}#{id}"
								>
									{title}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</li>
		{/each}
	</ul>
</nav>

<style>
	/* a sub-item's text sits under its section's label, past the emoji, while
	the link itself spans the sidebar's width: the indent is the link's padding */
	.sub :global(.menuitem) {
		padding-left: calc(var(--space_xs) + var(--space_xl4));
	}
	.sub .sub :global(.menuitem) {
		padding-left: calc(var(--space_xs) + 2 * var(--space_xl4));
	}
	.sub .sub .sub :global(.menuitem) {
		padding-left: calc(var(--space_xs) + 3 * var(--space_xl4));
	}
	.narrow-only {
		display: none;
	}
	/* the page's own column shows these on wide screens: sync with `PageSections` */
	@media (max-width: 1000px) {
		.narrow-only {
			display: block;
		}
	}
</style>
