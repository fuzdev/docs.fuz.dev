<script lang="ts">
	import { resolve } from '$app/paths';
	import Mdz from '@fuzdev/mdz/Mdz.svelte';
	import Svg from '@fuzdev/fuz_ui/Svg.svelte';

	import {
		gate_id,
		hold_id,
		hold_statuses,
		kept_action_id,
		mechanisms,
		moved_rule_id,
		oracle_comparison_id,
		oracle_kinds,
		passages,
		rungs,
		run_whens
	} from '#routes/coherence/coherence.ts';
	import {
		coherence_family_paths,
		coherence_inventory_pages
	} from '#routes/coherence/coherence_pages.ts';
	import HoldMark from '#routes/coherence/HoldMark.svelte';
	import PageSections from '#routes/PageSections.svelte';
	import DepEdges from '#routes/projects/DepEdges.svelte';
	import {
		class_gate_groups,
		dep_side_projects,
		label_in_sentence,
		project_pages
	} from '#routes/projects/project_page.ts';
	import { BRIEF_SCRIPT_LENGTH, PASSAGE_LABELS } from '#routes/projects/project_brief.ts';
	import { layer_garden } from '#routes/projects/layer_garden.ts';
	import LayerGarden from '#routes/projects/LayerGarden.svelte';
	import { project_lens_size } from '#routes/projects/project_lens.ts';
	import ProjectFacets from '#routes/projects/ProjectFacets.svelte';
	import { stack_icons, to_stack_color_class } from '@fuzdev/fuz_ui/stack_logos.ts';
	import RepoChecks from '#routes/projects/RepoChecks.svelte';
	import RepoDocs from '#routes/projects/RepoDocs.svelte';
	import RepoReadsList from '#routes/projects/RepoReadsList.svelte';
	import { reads_place_count } from '#routes/projects/site_reads.ts';
	import { repo_file_url, stack_facets, stack_snapshot } from '#routes/projects/stack_data.ts';
	import { stack_doc_groups } from '#routes/projects/stack_docs.ts';
	import { dep_kind_labels, dep_kinds, snapshot_notes } from '#routes/projects/stack_snapshot.ts';
	import { STACK_OWNER } from '#routes/stack_projects.ts';
	import { terms } from '#routes/values/values.ts';

	import type { PageProps } from './$types.ts';

	const { data }: PageProps = $props();

	// `load` has already refused a name off the stack's list
	const project_page = $derived(project_pages.find((p) => p.project.name === data.name));
	const lens = $derived(project_page?.lens);
	const sections = $derived(project_page?.sections ?? {});

	// who a change to the project has to be carried through, for the brief
	const consumers = $derived(dep_side_projects(project_page?.used_by ?? [], 'from'));
	const cited_count = $derived(
		(project_page?.reads ?? []).reduce((sum, reads) => sum + reads_place_count(reads), 0)
	);
	const probe_count = $derived(
		(project_page?.reads ?? []).reduce((sum, reads) => sum + reads.probes.length, 0)
	);

	const garden = layer_garden(stack_facets);

	// the brief names the docs a reader opens a repo by, its README and CLAUDE.md, and counts the rest
	const BRIEF_DOCS = 2;

	const gates_href = resolve(coherence_inventory_pages.gates.path);
	const oracles_href = resolve(coherence_inventory_pages.oracles.path);
	const actions_href = resolve(coherence_inventory_pages.actions.path);
	const moved_href = resolve(coherence_inventory_pages.moved.path);
</script>

<svelte:head>
	<title>{data.name} - projects - docs.fuz.dev</title>
</svelte:head>

{#if project_page && lens}
	{@const project = project_page.project}
	{@const icon = stack_icons[project.name]}
	<PageSections {sections}>
		<header>
			{#if project_page.facets}
				<!-- before the heading so it floats beside it; a narrow screen orders the heading first -->
				<a
					class="locator"
					href={resolve('/projects/layers')}
					aria-label="{project.name} in the layers of the stack"
				>
					<LayerGarden {garden} active={project.name} compact />
				</a>
			{/if}
			<h1 class="row gap_md">
				<span class="row" aria-hidden="true">
					{#if typeof icon === 'string'}
						{icon}
					{:else if icon}
						<Svg data={icon} size="var(--icon_size_lg)" />
					{/if}
				</span>
				<span class={to_stack_color_class(project.name)}>{project.name}</span>
			</h1>
			{#if project_page.facets}
				<p><ProjectFacets facets={project_page.facets} layer /></p>
			{/if}
			<p class="width_atmost_md">
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href="https://github.com/{STACK_OWNER}/{project.repos[0]}">{project.name}</a> as this
				site sees it: what the stack repos' own files declare, and every record on the
				<a href={resolve('/coherence')}>coherence</a>, <a href={resolve('/values')}>values</a> and
				<a href={resolve('/verify')}>verify</a> pages that names it or links it. This page is
				computed and adds nothing of its own. For what the project is, see the
				<a href="https://www.fuz.dev/stack">Fuz stack page</a>.
				<small>
					<a href={resolve('/projects/[name].md', { name: project.name })}>
						This page as Markdown
					</a>, for an agent to load.
				</small>
			</p>
			{#if project_lens_size(lens) === 0}
				<p class="width_atmost_md">
					<small>
						{#if project_page.class_gates.length > 0}
							No record on the coherence, values or verify pages names this project or links it: the
							gates below reach it through a class of repos.
						{:else}
							No record on the coherence, values or verify pages names this project or links it.
						{/if}
					</small>
				</p>
			{/if}
		</header>

		<section class="brief panel p_md width_atmost_md" aria-label="in brief">
			<dl class="record-fields">
				{#each project_page.repos as repo (repo.repo)}
					<dt>
						Check{#if project_page.repos.length > 1}
							<span class="display:block">{repo.repo}</span>
						{/if}
					</dt>
					<dd>
						{#if repo.check_lines && repo.check_lines.length > 0}
							{#each repo.check_lines as line (line.line)}
								<div><code>{line.command}</code> <small class="text_70">{line.comment}</small></div>
							{/each}
						{:else if repo.check_script !== null}
							{#if repo.check_script.length <= BRIEF_SCRIPT_LENGTH}
								<code>{repo.check_script}</code>
								<small class="text_70">its <code>check</code> script</small>
							{:else}
								A <code>check</code> script of {repo.check_script.split(' && ').length} commands.
							{/if}
						{:else}
							{repo.npm ? 'No check script.' : 'No package.json, so no check script.'}
						{/if}
						<small><a href="#commands">its check script and CI</a></small>
					</dd>
				{/each}
				{#each project_page.repos as repo (repo.repo)}
					{#if repo.docs.length > 0}
						{@const opening = stack_doc_groups(repo.docs)[0]!.docs.slice(0, BRIEF_DOCS)}
						<dt>
							Docs{#if project_page.repos.length > 1}
								<span class="display:block">{repo.repo}</span>
							{/if}
						</dt>
						<dd>
							{#each opening as doc, index (doc.path)}
								{#if index > 0}
									,{' '}
								{/if}<!-- eslint-disable-next-line svelte/no-navigation-without-resolve --><a
									href={repo_file_url(repo, doc.path)}
								>
									<code>{doc.path}</code>
								</a>
							{/each}
							{#if repo.docs.length > opening.length}
								<small>
									<span class="text_70">and {repo.docs.length - opening.length} more</span>
									<a href="#docs">its own docs</a>
								</small>
							{/if}
						</dd>
					{/if}
				{/each}
				<dt>Used by</dt>
				<dd>
					{#if consumers.declared.length + consumers.dev.length === 0}
						No stack repo declares a dependency on it.
					{:else}
						{#each consumers.declared as name, index (name)}
							{#if index > 0},{' '}{/if}<a href={resolve('/projects/[name]', { name })}>{name}</a>
						{/each}
						{#if consumers.dev.length > 0}
							<small class="text_70">
								{consumers.declared.length > 0 ? 'and' : ''} {consumers.dev.length}
								{consumers.declared.length > 0 ? 'more' : ''} for development or a build
							</small>
						{/if}
						<small><a href="#used_by">every consumer</a></small>
					{/if}
				</dd>
				{#if lens.kept_actions.length > 0}
					<dt>Kept with a person</dt>
					<dd>
						<ul class="unstyled">
							{#each lens.kept_actions as kept (kept.action)}
								<li><a href="{actions_href}#{kept_action_id(kept)}">{kept.action}</a></li>
							{/each}
						</ul>
					</dd>
				{/if}
				{#if lens.gate_gaps.length > 0}
					<dt>CI gaps</dt>
					<dd>
						<ul class="unstyled">
							{#each lens.gate_gaps as gap (gap)}
								<li><Mdz content={gap} inline /></li>
							{/each}
						</ul>
					</dd>
				{/if}
				{#if project_page.reads.length > 0}
					<dt>Read by this site</dt>
					<dd>
						{cited_count} {cited_count === 1 ? 'place' : 'places'} in its files cited, and
						{probe_count} {probe_count === 1 ? 'probe' : 'probes'}:
						<a href="#reads">what a change there would break here</a>
					</dd>
				{/if}
			</dl>
		</section>

		{#if project_page.repos.length > 0}
			<section>
				<h2 id="commands">{sections.commands}</h2>
				{#each project_page.repos as repo (repo.repo)}
					{#if project_page.repos.length > 1}<h3>{repo.repo}</h3>{/if}
					<RepoChecks {repo} />
				{/each}
				<p class="width_atmost_md">
					<small>
						Read from the repo on
						<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>. What is quoted,
						and what is left out: <a href={resolve('/projects/checks')}>every repo's checks</a>.
					</small>
				</p>
			</section>
		{/if}

		{#if sections.docs}
			<section>
				<h2 id="docs">{sections.docs}</h2>
				{#each project_page.repos as repo (repo.repo)}
					{#if repo.docs.length > 0}
						{#if project_page.repos.length > 1}<h3>{repo.repo}</h3>{/if}
						<RepoDocs {repo} />
					{/if}
				{/each}
				<p class="width_atmost_md">
					<small>
						Read from the repo on
						<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>.
						{snapshot_notes.docs}
					</small>
				</p>
			</section>
		{/if}

		{#if project_page.used_by.length > 0}
			<section>
				<h2 id="used_by">{sections.used_by}</h2>
				<DepEdges edges={project_page.used_by} side="from" />
				{#if project_page.reached.length > 0}
					<h3>Through another project</h3>
					<ul class="unstyled mb_md">
						{#each project_page.reached as reached (reached.name)}
							<li>
								<a href={resolve('/projects/[name]', { name: reached.name })}>{reached.name}</a>
								<span class="text_70">
									through
									{reached.through.join(', then ')}{reached.optional
										? ', by an optional dependency'
										: ''}
								</span>
							</li>
						{/each}
					</ul>
					<p class="width_atmost_md">
						<small>{snapshot_notes.reach}</small>
					</p>
				{/if}
			</section>
		{/if}

		{#if project_page.uses.length > 0}
			<section>
				<h2 id="uses">{sections.uses}</h2>
				<DepEdges edges={project_page.uses} side="to" />
			</section>
		{/if}

		{#if project_page.used_by.length > 0 || project_page.uses.length > 0}
			<p class="width_atmost_md">
				<small>
					Read from the repos' manifests on
					<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>. What is read, and
					what a kind means:
					<a href={resolve('/projects/dependencies')}>every dependency in the stack</a>.
				</small>
			</p>
		{/if}

		{#if sections.third_party}
			<section>
				<h2 id="third_party">{sections.third_party}</h2>
				{#each project_page.repos as repo (repo.repo)}
					{#if repo.third_party.length > 0}
						{#if project_page.repos.length > 1}<h3>{repo.repo}</h3>{/if}
						<dl class="record-fields">
							{#each dep_kinds as kind (kind)}
								{@const group = repo.third_party.filter((dep) => dep.kind === kind)}
								{#if group.length > 0}
									<dt title={dep_kind_labels[kind].meaning}>{dep_kind_labels[kind].label}</dt>
									<dd>
										{#each [...new Set(group.map((dep) => dep.manifest))] as manifest (manifest)}
											<div>
												<small class="text_70">
													{manifest === 'npm' ? 'package.json' : 'Cargo.toml'}:
												</small>
												{group
													.filter((dep) => dep.manifest === manifest)
													.map((dep) => dep.name)
													.join(', ')}
											</div>
										{/each}
									</dd>
								{/if}
							{/each}
						</dl>
					{/if}
				{/each}
				<p class="width_atmost_md">
					<small>
						Read from the repo on
						<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>. What the list
						leaves out:
						<a href={resolve('/projects/third-party')}>what the stack declares from outside it</a>.
					</small>
				</p>
			</section>
		{/if}

		{#if lens.intro.length > 0}
			<section>
				<h2 id="opening">{sections.opening}</h2>
				{#each lens.intro as paragraph (paragraph)}
					<p class="width_atmost_md"><Mdz content={paragraph} inline /></p>
				{/each}
				<p>
					<small>From the <a href={resolve('/coherence')}>coherence</a> section's index.</small>
				</p>
			</section>
		{/if}

		{#if lens.failures.length > 0 || lens.holds.length > 0}
			<section>
				<h2 id="holds">{sections.holds}</h2>
				<ul class="unstyled">
					{#each lens.failures as failure (failure.id)}
						<li class="mb_sm">
							<a href="{resolve(coherence_family_paths[failure.family])}#{failure.id}">
								{failure.name}
							</a>
							<span class="text_70">— {failure.summary}</span>
						</li>
					{/each}
					{#each lens.holds as { failure, rung, hold } (hold_id(failure, rung))}
						<li class="mb_sm">
							<HoldMark status={hold.status} /><span class="sr_only">
								{hold_statuses[hold.status].label}:
							</span>
							<a href="{resolve(coherence_family_paths[failure.family])}#{hold_id(failure, rung)}">
								{rungs[rung].label}: {hold.label}
							</a>
							<span class="text_70">— {failure.name}</span>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if lens.comparisons.length > 0}
			<section>
				<h2 id="oracles">{sections.oracles}</h2>
				<ul class="unstyled">
					{#each lens.comparisons as comparison (oracle_comparison_id(comparison))}
						<li class="mb_sm">
							<a href="{oracles_href}#{oracle_comparison_id(comparison)}">
								{comparison.project} against {comparison.against}
							</a>
							<span class="text_70">
								({label_in_sentence(oracle_kinds[comparison.kind].label)})
							</span>:
							{#each comparison.runs as run, index (run.when)}
								{#if index > 0}<span class="text_70">;</span>{' '}{/if}{label_in_sentence(
									run_whens[run.when].label
								)}{#if run.what}<span class="text_70">, {run.what}</span>{/if}
							{/each}.
							<Mdz content={comparison.source} inline />
						</li>
					{/each}
				</ul>
				<p>
					<small>
						From
						<a href={resolve(coherence_inventory_pages.oracles.path)}>
							{coherence_inventory_pages.oracles.title}
						</a>.
					</small>
				</p>
			</section>
		{/if}

		{#if sections.gates}
			<section>
				<h2 id="gates">{sections.gates}</h2>
				{#if lens.gates.length > 0}
					<ul class="unstyled">
						{#each lens.gates as gate (gate.gate)}
							<li class="mb_sm">
								<a href="{gates_href}#{gate_id(gate)}">{gate.gate}</a>
								<span class="text_70">({label_in_sentence(run_whens[gate.runs].label)})</span>:
								{gate.catches}. <span class="text_70">Where:</span>
								{gate.where}.
							</li>
						{/each}
					</ul>
				{/if}
				{#each class_gate_groups(project_page.class_gates) as group (group.gates[0]!.gate)}
					<p class="width_atmost_md">
						<span class="text_70">
							{group.repos.map((repo) => repo.repo).join(' and ')}, by the classes of repos above:
						</span>
						{#each group.gates as gate, index (gate.gate)}
							{#if index > 0}<span class="text_70">;</span>{' '}{/if}<a
								href="{gates_href}#{gate_id(gate)}"
								title={gate.catches}
							>
								{gate.gate}
							</a>
							<span class="text_70">({label_in_sentence(run_whens[gate.runs].label)})</span>
						{/each}.
					</p>
				{/each}
				{#if lens.gate_gaps.length > 0}
					<p class="width_atmost_md"><small class="text_70">{passages.gate_gaps}</small></p>
					<ul>
						{#each lens.gate_gaps as gap (gap)}
							<li><Mdz content={gap} inline /></li>
						{/each}
					</ul>
				{/if}
				<p>
					<small>
						From
						<a href={resolve(coherence_inventory_pages.gates.path)}>
							{coherence_inventory_pages.gates.title}
						</a>.
					</small>
				</p>
			</section>
		{/if}

		{#if lens.kept_actions.length > 0}
			<section>
				<h2 id="actions">{sections.actions}</h2>
				<ul class="unstyled">
					{#each lens.kept_actions as kept (kept.action)}
						<li class="mb_sm">
							<a href="{actions_href}#{kept_action_id(kept)}">{kept.action}</a>
							<span class="text_70">
								({kept.held_by.map((id) => label_in_sentence(mechanisms[id].label)).join(', ')})
							</span>: {kept.how}.
						</li>
					{/each}
				</ul>
				<p>
					<small>
						From
						<a href={resolve(coherence_inventory_pages.actions.path)}>
							{coherence_inventory_pages.actions.title}
						</a>.
					</small>
				</p>
			</section>
		{/if}

		{#if lens.moved_rules.length > 0}
			<section>
				<h2 id="moved">{sections.moved}</h2>
				<ul class="unstyled">
					{#each lens.moved_rules as moved (moved.was)}
						<li class="mb_sm">
							<a href="{moved_href}#{moved_rule_id(moved)}">{moved.was}</a>
							<span class="text_70">became:</span>
							{moved.became}.
						</li>
					{/each}
				</ul>
				<p>
					<small>
						From
						<a href={resolve(coherence_inventory_pages.moved.path)}>
							{coherence_inventory_pages.moved.title}
						</a>.
					</small>
				</p>
			</section>
		{/if}

		{#if sections.values}
			<section>
				<h2 id="values">{sections.values}</h2>
				{#each lens.stated_orders as order (order.project)}
					<p class="width_atmost_md">
						The order {order.project} states its priorities in, highest first
						(<Mdz content={order.source} inline />):
					</p>
					<ol>
						{#each order.ranks as rank (rank.map((item) => item.label).join('|'))}
							<li>{rank.map((item) => item.label).join(', ')}</li>
						{/each}
					</ol>
					{#if order.overarching}
						<p class="width_atmost_md">
							<span class="text_70">Over every choice:</span>
							{order.overarching.label}.
						</p>
					{/if}
				{/each}
				<ul class="unstyled">
					{#each lens.decisions as decision, index (index)}
						<li class="mb_sm">
							<span class="text_70">A decision:</span>
							<strong>{terms[decision.won].label} over {terms[decision.lost].label}</strong>.
							{decision.chose}. <span class="text_70">Cost:</span>
							{decision.cost}. <Mdz content={decision.source} inline />
						</li>
					{/each}
					{#each lens.passes as { value, pass } (`${value.id}|${pass}`)}
						<li class="mb_sm">
							<span class="text_70">Passes the question of</span>
							<strong>{label_in_sentence(value.name)}</strong>: <Mdz content={pass} inline />
						</li>
					{/each}
					{#each lens.shortfalls as { value, shortfall } (`${value.id}|${shortfall.text}`)}
						<li class="mb_sm">
							<span class="text_70">Where the stack falls short of</span>
							<strong>{label_in_sentence(value.name)}</strong>:
							<Mdz content={shortfall.text} inline />
						</li>
					{/each}
					{#each lens.contexts as context (context.id)}
						<li class="mb_sm">
							<span class="text_70">A context:</span>
							<strong>{context.name}</strong>. {context.why}
							<Mdz content={context.source} inline />
						</li>
					{/each}
					{#each lens.passage_evidence as { passage, evidence } (`${passage}|${evidence}`)}
						<li class="mb_sm">
							<span class="text_70">{PASSAGE_LABELS[passage]}:</span>
							<Mdz content={evidence} inline />
						</li>
					{/each}
				</ul>
				<p>
					<small>From the <a href={resolve('/values')}>values</a> page.</small>
				</p>
			</section>
		{/if}

		{#if sections.verify}
			<section>
				<h2 id="verify">{sections.verify}</h2>
				<ul class="unstyled">
					{#each lens.verifications as { check, entry, limit } (
						`${check.id}|${limit}|${entry.text}`
					)}
						<li class="mb_sm">
							<span class="text_70">{limit ? 'What it leaves out' : 'Where it is built'},</span>
							<strong>{label_in_sentence(check.name)}</strong>: <Mdz content={entry.text} inline />
						</li>
					{/each}
				</ul>
				<p>
					<small>From the <a href={resolve('/verify')}>verify</a> page.</small>
				</p>
			</section>
		{/if}

		{#if project_page.reads.length > 0}
			<section>
				<h2 id="reads">{sections.reads}</h2>
				<p class="width_atmost_md">
					The files and headings of its repos that a record of this site cites, and the probes this
					site holds them to, each with the records that rest on it. A record names a heading by its
					fragment and a probe names a string, so renaming the heading or changing the string breaks
					the record beside it. Across every repo:
					<a href={resolve('/projects/evidence')}>what this site reads of the stack</a>.
				</p>
				{#each project_page.reads as reads (reads.repo)}
					{@const named = project_page.reads.length > 1 || reads.repo !== project.name}
					{#if named}<h3>{reads.repo}</h3>{/if}
					<RepoReadsList {reads} />
				{/each}
			</section>
		{/if}
	</PageSections>
{/if}

<style>
	header {
		margin-bottom: var(--space_md);
	}
	.brief {
		margin-bottom: var(--space_xl);
	}
	@media (max-width: 699px) {
		header {
			display: flex;
			flex-direction: column;
		}
		header > h1 {
			order: -1;
		}
	}
	/* where the project sits in the stack, beside the page's opening on a wide screen */
	.locator {
		display: block;
		width: 240px;
		max-width: 100%;
		margin-bottom: var(--space_md);
	}
	@media (min-width: 700px) {
		.locator {
			float: right;
			margin-left: var(--space_lg);
		}
		/* a formatting context of its own, so the brief narrows beside the drawing and does not run under it */
		.brief {
			display: flow-root;
		}
	}
</style>
