<script lang="ts">
	import { resolve } from '$app/paths';

	import PageSections from '#routes/PageSections.svelte';
	import {
		approved_lists,
		third_party_is_listed,
		third_party_unlisted
	} from '#routes/projects/approved_deps.ts';
	import { project_view } from '#routes/projects/project_views.ts';
	import { stack_snapshot, stack_third_party } from '#routes/projects/stack_data.ts';
	import {
		dep_kind_labels,
		dep_kinds,
		snapshot_notes,
		type StackRepo
	} from '#routes/projects/stack_snapshot.ts';

	const view = project_view('third-party');

	const uses = stack_third_party();

	// the repos that declare nothing from outside the stack, outside their dev tables
	const without = stack_snapshot.repos.filter((repo) => repo.third_party.length === 0);
	const declaring = stack_snapshot.repos.filter((repo) => repo.third_party.length > 0);

	// the declarations the skill's lists of approved dependencies do not name
	const unlisted = third_party_unlisted();
	const unlisted_names = new Set(unlisted.map((dep) => `${dep.manifest}|${dep.name}`));
	// by the repo that declares them, each repo once with why it is left to a list of its own
	const unlisted_repos = [...new Set(unlisted.map((dep) => dep.repo))].map((repo) => {
		const deps = unlisted.filter((dep) => dep.repo === repo);
		return { repo, names: deps.map((dep) => dep.name), exempt: deps[0]?.exempt };
	});
</script>

<svelte:head>
	<title>third-party code - projects - docs.fuz.dev</title>
</svelte:head>

{#snippet repo_link(repo: StackRepo)}
	<a href={resolve('/projects/[name]', { name: repo.project })}>{repo.repo}</a>
{/snippet}

<PageSections sections={view.sections}>
	<header>
		<h1>What the stack declares from outside itself</h1>
		<p class="width_atmost_md">
			Every package and crate that a stack repo's manifests declare outside their dev tables and
			that is no stack project's, read on
			<time datetime={stack_snapshot.checked}>{stack_snapshot.checked}</time>. This page is computed
			and makes no claim of its own.
		</p>
		<p class="width_atmost_md">{snapshot_notes.third_party}</p>
		<p class="width_atmost_md"><small>{snapshot_notes.tables} {snapshot_notes.main}</small></p>
		<ul class="unstyled row_wrap gap_md">
			{#each dep_kinds.filter((kind) => kind !== 'dev') as kind (kind)}
				<li>
					<small>
						<strong>{dep_kind_labels[kind].label}</strong>
						<span class="text_70">{dep_kind_labels[kind].meaning}</span>
					</small>
				</li>
			{/each}
		</ul>
	</header>

	<section>
		<h2 id="packages">{view.sections.packages}</h2>
		<p class="width_atmost_md">
			The most declared first. The last column says whether the fuz-stack skill names the package or
			crate in its list of approved dependencies, for
			<a href={resolve(approved_lists.cargo.route)}>Rust</a> or for
			<a href={resolve(approved_lists.npm.route)}>npm</a>: of {uses.length} names,
			{unlisted_names.size} {unlisted_names.size === 1 ? 'is' : 'are'} not
			named{#if unlisted_repos.length > 0}
				:
				{#each unlisted_repos as group, index (group.repo)}
					{#if index > 0};{' '}{/if}
					{#each group.names as name, name_index (name)}
						{#if name_index > 0},{' '}{/if}<code>{name}</code>
					{/each}
					<span class="text_70">
						({group.repo}{#if group.exempt}, {group.exempt}{/if})
					</span>
				{/each}
			{/if}.
		</p>
		<p class="width_atmost_md">
			<small class="text_70">
				Named means the list's section gives the name in backticks, which catches a dependency the
				list has never heard of and not one it argues against. The Rust list says it mirrors the
				manifests, so a test of this site fails on a crate it does not name; the npm list says it
				leaves out what only one repo's domain needs.
			</small>
		</p>
		<div class="overflow-x:auto">
			<table>
				<thead>
					<tr>
						<th scope="col">Name</th>
						<th scope="col">From</th>
						<th scope="col">Declared by</th>
						<th scope="col">In the skill's list</th>
					</tr>
				</thead>
				<tbody>
					{#each uses as use (`${use.manifest}|${use.name}`)}
						<tr>
							<th scope="row" class="text-align:left"><code>{use.name}</code></th>
							<td><small>{use.manifest === 'npm' ? 'npm' : 'crates'}</small></td>
							<td>
								{#each dep_kinds as kind (kind)}
									{@const group = use.repos.filter((r) => r.kind === kind)}
									{#if group.length > 0}
										<div>
											<small class="text_70">{dep_kind_labels[kind].label}:</small>
											{#each group as { repo }, index (repo.repo)}
												{#if index > 0},{' '}{/if}{@render repo_link(repo)}
											{/each}
										</div>
									{/if}
								{/each}
							</td>
							<td>
								{#if third_party_is_listed(use)}
									<small class="text_70">named</small>
								{:else}
									<small><strong>not named</strong></small>
								{/if}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section>
		<h2 id="repos">{view.sections.repos}</h2>
		{#if without.length > 0}
			<p class="width_atmost_md">
				<span class="text_70">
					Declaring nothing from outside the stack, outside the dev tables:
				</span>
				{#each without as repo, index (repo.repo)}
					{#if index > 0},{' '}{/if}{@render repo_link(repo)}
				{/each}.
			</p>
		{/if}
		<dl class="record-fields">
			{#each declaring as repo (repo.repo)}
				<dt>{@render repo_link(repo)}</dt>
				<dd>
					{#each dep_kinds as kind (kind)}
						{@const group = repo.third_party.filter((dep) => dep.kind === kind)}
						{#if group.length > 0}
							<div>
								<small class="text_70">{dep_kind_labels[kind].label}:</small>
								<small>{group.map((dep) => dep.name).join(', ')}</small>
							</div>
						{/if}
					{/each}
				</dd>
			{/each}
		</dl>
	</section>
</PageSections>

<style>
	td,
	th {
		vertical-align: top;
	}
</style>
