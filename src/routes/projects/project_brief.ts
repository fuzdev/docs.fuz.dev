/**
 * A project's page as Markdown, for an agent to load before it works in the
 * project's repo: how the repo is checked, what consumes it, the actions kept
 * with a person, and every record of the data pages that names it, each
 * linked back to this site. It says what the page says and adds nothing: the
 * same `ProjectPage` feeds both, and it leaves out only what the page folds
 * away, the steps of each CI workflow.
 *
 * @module
 */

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
import { probe_label } from '#routes/probe.ts';
import { STACK_OWNER } from '#routes/stack_projects.ts';
import { terms } from '#routes/values/values.ts';

import type { ValuesPassageId } from './project_lens.ts';
import {
	dep_side_projects,
	label_in_sentence,
	project_counts_text,
	type ProjectPage,
	type ProjectSectionId
} from './project_page.ts';
import { repo_classes } from './repo_classes.ts';
import { cited_place_url, type SiteRecord } from './site_reads.ts';
import { repo_class_ids_of, stack_facets, stack_snapshot } from './stack_data.ts';
import type { StackFacets, StackProjectFacets } from './stack_facets.ts';
import {
	dep_kind_labels,
	dep_kinds,
	trigger_label,
	type StackDepEdge,
	type StackRepo
} from './stack_snapshot.ts';

/** What each of the values page's passages cites its evidence for, as a project's page says it. */
export const PASSAGE_LABELS: Record<ValuesPassageId, string> = {
	method: 'Cited for how a claim is made',
	efficiency: 'Cited for what efficiency means'
};

/** A check script up to this long is quoted where a project is given in brief, and a longer one is counted. */
export const BRIEF_SCRIPT_LENGTH = 80;

/** The headers a brief is served with. */
export const PROJECT_BRIEF_HEADERS = { 'content-type': 'text/markdown; charset=utf-8' };

/** The route that serves a project's brief. */
export const project_brief_path = (name: string): string => `/projects/${name}.md`;

/** How the stack page files a project, as one line: its layer, status, languages and site. */
export const project_facets_text = (
	facets: StackProjectFacets,
	all: StackFacets = stack_facets
): string =>
	[
		facets.layer,
		all.statuses.find((status) => status.id === facets.status)?.label ?? facets.status,
		facets.languages.map((id) => all.languages.find((l) => l.id === id)?.label ?? id).join(', '),
		facets.site
	]
		.filter((part) => part)
		.join(' · ');

export interface ProjectBriefOptions {
	/** The site's origin, which every link to this site starts with. A trailing slash is dropped. */
	origin: string;
}

/**
 * Builds a project's brief. Every link is absolute, since the file is read apart from
 * the site: a link of the data to a page of this site gains the origin.
 */
export const project_brief_markdown = (
	page: ProjectPage,
	{ origin }: ProjectBriefOptions
): string => {
	const base = origin.replace(/\/+$/, '');
	const { project, lens, sections } = page;
	/** A string of the data, its links to this site made absolute. */
	const mdz = (text: string): string => text.replaceAll('](/', `](${base}/`);
	const site_link = (label: string, path: string, anchor?: string): string =>
		`[${label}](${base}${path}${anchor === undefined ? '' : `#${anchor}`})`;
	const record_link = (record: SiteRecord): string =>
		site_link(record.label, record.path, record.anchor);
	const out: Array<string> = [];
	const heading = (id: ProjectSectionId): boolean => {
		const title = sections[id];
		if (title === undefined) return false;
		out.push('', `## ${title}`, '');
		return true;
	};

	out.push(`# ${project.name}`, '');
	if (page.facets) out.push(`> ${project_facets_text(page.facets)}`, '');
	out.push(
		`[${project.name}](https://github.com/${STACK_OWNER}/${project.repos[0]}) as ${site_link('this site', '')} sees it: ` +
			`what the stack repos' own files declare, read on ${stack_snapshot.checked}, and every record of its ` +
			`${site_link('coherence', '/coherence')}, ${site_link('values', '/values')} and ${site_link('verify', '/verify')} ` +
			`pages that names the project or links it. It is computed and adds no claim of its own. ` +
			`For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). ` +
			`The same as a page: ${base}/projects/${project.name}`
	);
	const counts = project_counts_text(page.counts);
	if (counts) out.push('', `Listed below: ${counts}.`);

	// what a session about to change the repo needs first, as the page's own brief gives it
	const brief: Array<string> = [];
	for (const repo of page.repos) {
		const of_repo = page.repos.length > 1 ? ` (${repo.repo})` : '';
		if (repo.check_lines && repo.check_lines.length > 0) {
			for (const line of repo.check_lines) {
				brief.push(
					`- Check${of_repo}: \`${line.command}\`, which its \`CLAUDE.md\` comments: ${line.comment}`
				);
			}
		} else if (repo.check_script !== null) {
			brief.push(
				repo.check_script.length <= BRIEF_SCRIPT_LENGTH
					? `- Check${of_repo}: \`${repo.check_script}\`, its \`check\` script`
					: `- Check${of_repo}: a \`check\` script of ${repo.check_script.split(' && ').length} commands, below`
			);
		} else {
			brief.push(
				`- Check${of_repo}: ${repo.npm ? 'no check script' : 'no package.json, so no check script'}`
			);
		}
	}
	const consumers = dep_side_projects(page.used_by, 'from');
	if (consumers.declared.length + consumers.dev.length > 0) {
		const dev =
			consumers.dev.length === 0
				? ''
				: `${consumers.declared.length > 0 ? '; and ' : ''}${consumers.dev.length} ${consumers.declared.length > 0 ? 'more ' : ''}for development or a build`;
		brief.push(`- Used by: ${consumers.declared.join(', ')}${dev}`);
	} else {
		brief.push('- Used by: no stack repo declares a dependency on it');
	}
	if (lens.kept_actions.length > 0) {
		brief.push(
			`- Kept with a person: ${lens.kept_actions.map((kept) => site_link(kept.action, coherence_inventory_pages.actions.path, kept_action_id(kept))).join('; ')}`
		);
	}
	for (const gap of lens.gate_gaps) brief.push(`- CI gap: ${mdz(gap)}`);
	out.push('', 'In brief:', '', ...brief);

	if (heading('commands')) {
		for (const repo of page.repos) {
			if (page.repos.length > 1) out.push(`### ${repo.repo}`, '');
			out.push(...repo_checks_lines(repo), '');
		}
		out.push(
			`Quoted from the repo's own files. Nothing here says which command is the gate: ` +
				`where this site says that, it is on its ${site_link('gates', coherence_inventory_pages.gates.path)} page.`
		);
	}

	const edge_line = (edge: StackDepEdge, side: 'from' | 'to'): string => {
		const other = side === 'from' ? edge.from : edge.to;
		const declared_by =
			edge.from_repo === edge.from
				? ''
				: side === 'from'
					? ` (${edge.from_repo})`
					: ` (declared by ${edge.from_repo})`;
		const manifest = edge.manifest === 'npm' ? 'package.json' : 'Cargo.toml';
		const source = edge.source ? ` (${edge.source})` : '';
		return `- ${site_link(other, `/projects/${other}`)}${declared_by}: ${dep_kind_labels[edge.kind].label}, in ${manifest}${source}, through ${edge.via.join(', ')}`;
	};
	if (heading('used_by')) out.push(...page.used_by.map((edge) => edge_line(edge, 'from')));
	if (heading('uses')) out.push(...page.uses.map((edge) => edge_line(edge, 'to')));

	if (heading('third_party')) {
		for (const repo of page.repos) {
			if (repo.third_party.length === 0) continue;
			if (page.repos.length > 1) out.push(`### ${repo.repo}`, '');
			for (const kind of dep_kinds) {
				const group = repo.third_party.filter((dep) => dep.kind === kind);
				// a manifest at a time, as the page lists them
				for (const manifest of new Set(group.map((dep) => dep.manifest))) {
					const names = group.filter((dep) => dep.manifest === manifest).map((dep) => dep.name);
					out.push(
						`- ${dep_kind_labels[kind].label}, in ${manifest === 'npm' ? 'package.json' : 'Cargo.toml'}: ${names.join(', ')}`
					);
				}
			}
		}
	}

	if (heading('opening')) out.push(...lens.intro.flatMap((paragraph) => [mdz(paragraph), '']));

	if (heading('holds')) {
		for (const failure of lens.failures) {
			out.push(
				`- ${site_link(failure.name, coherence_family_paths[failure.family], failure.id)}: ${failure.summary}`
			);
		}
		for (const { failure, rung, hold } of lens.holds) {
			out.push(
				`- ${site_link(`${rungs[rung].label}: ${hold.label}`, coherence_family_paths[failure.family], hold_id(failure, rung))} ` +
					`(${label_in_sentence(hold_statuses[hold.status].label)}), for the failure "${failure.name}"`
			);
		}
	}

	if (heading('oracles')) {
		for (const comparison of lens.comparisons) {
			const runs = comparison.runs
				.map(
					(run) => label_in_sentence(run_whens[run.when].label) + (run.what ? `, ${run.what}` : '')
				)
				.join('; ');
			out.push(
				`- ${site_link(`${comparison.project} against ${comparison.against}`, coherence_inventory_pages.oracles.path, oracle_comparison_id(comparison))} ` +
					`(${label_in_sentence(oracle_kinds[comparison.kind].label)}): ${comparison.how}. Runs: ${runs}. ${mdz(comparison.source)}`
			);
		}
	}

	if (heading('gates')) {
		const gates_path = coherence_inventory_pages.gates.path;
		for (const { gate, repos } of page.class_gates) {
			const among = gate.where_class ? repo_classes[gate.where_class].label : '';
			out.push(
				`- ${site_link(gate.gate, gates_path, gate_id(gate))} (${label_in_sentence(run_whens[gate.runs].label)}): ${gate.catches}. ` +
					`${repos.map((repo) => repo.repo).join(', ')} ${repos.length === 1 ? 'is' : 'are'} among the repos ${among}.`
			);
		}
		for (const gate of lens.gates) {
			out.push(
				`- ${site_link(gate.gate, gates_path, gate_id(gate))} (${label_in_sentence(run_whens[gate.runs].label)}): ${gate.catches}. Where: ${gate.where}.`
			);
		}
		if (lens.gate_gaps.length > 0) {
			out.push('', passages.gate_gaps, '', ...lens.gate_gaps.map((gap) => `- ${mdz(gap)}`));
		}
	}

	if (heading('actions')) {
		for (const kept of lens.kept_actions) {
			const held_by = kept.held_by.map((id) => label_in_sentence(mechanisms[id].label)).join(', ');
			out.push(
				`- ${site_link(kept.action, coherence_inventory_pages.actions.path, kept_action_id(kept))} (${held_by}): ${kept.how}.`
			);
		}
	}

	if (heading('moved')) {
		for (const moved of lens.moved_rules) {
			out.push(
				`- ${site_link(moved.was, coherence_inventory_pages.moved.path, moved_rule_id(moved))} became: ${moved.became}.`
			);
		}
	}

	if (heading('values')) {
		for (const order of lens.stated_orders) {
			out.push(
				`The order ${order.project} states its priorities in, highest first (${mdz(order.source)}):`,
				'',
				...order.ranks.map(
					(rank, index) => `${index + 1}. ${rank.map((item) => item.label).join(', ')}`
				),
				''
			);
			if (order.overarching) out.push(`Over every choice: ${order.overarching.label}.`, '');
		}
		for (const decision of lens.decisions) {
			out.push(
				`- A decision: ${terms[decision.won].label} over ${terms[decision.lost].label}. ${decision.chose}. Cost: ${decision.cost}. ${mdz(decision.source)}`
			);
		}
		for (const { value, pass } of lens.passes) {
			out.push(`- Passes the question of ${label_in_sentence(value.name)}: ${mdz(pass)}`);
		}
		for (const { value, shortfall } of lens.shortfalls) {
			out.push(
				`- Where the stack falls short of ${label_in_sentence(value.name)}: ${mdz(shortfall.text)}`
			);
		}
		for (const context of lens.contexts) {
			out.push(`- A context: ${context.name}. ${context.why} ${mdz(context.source)}`);
		}
		for (const { passage, evidence } of lens.passage_evidence) {
			out.push(`- ${PASSAGE_LABELS[passage]}: ${mdz(evidence)}`);
		}
		out.push('', `From the ${site_link('values', '/values')} page.`);
	}

	if (heading('verify')) {
		for (const { check, entry, limit } of lens.verifications) {
			out.push(
				`- ${limit ? 'What it leaves out' : 'Where it is built'}, ${site_link(label_in_sentence(check.name), '/verify', check.id)}: ${mdz(entry.text)}`
			);
		}
	}

	if (heading('reads')) {
		out.push(
			'The files and headings of its repos that a record of this site cites, and the probes this site ' +
				'holds them to. Renaming a heading or changing a string below breaks the record beside it.',
			''
		);
		for (const reads of page.reads) {
			if (page.reads.length > 1 || reads.repo !== project.name) out.push(`### ${reads.repo}`, '');
			for (const file of reads.files) {
				for (const place of file.places) {
					const where = `${file.path}${place.fragment === null ? '' : `#${place.fragment}`}`;
					out.push(
						`- cited: [\`${where}\`](${cited_place_url(reads.repo, file.path, place.fragment)}), by ${place.records.map(record_link).join('; ')}`
					);
				}
			}
			for (const probed of reads.probes) {
				out.push(
					`- probed: ${probe_label(probed.probe)}, by ${probed.records.map(record_link).join('; ')}`
				);
			}
			out.push('');
		}
	}

	return (
		out
			.join('\n')
			.replace(/\n{3,}/g, '\n\n')
			.trimEnd() + '\n'
	);
};

/** What the snapshot holds of how one repo is checked, as Markdown lines. */
const repo_checks_lines = (repo: StackRepo): Array<string> => {
	const lines: Array<string> = [];
	if (repo.check_script !== null) {
		lines.push(
			'The `check` script of its `package.json`:',
			'',
			'```',
			repo.check_script.replaceAll(' && ', ' &&\n'),
			'```'
		);
	} else {
		lines.push(
			repo.npm ? 'Its `package.json` has no `check` script.' : 'It has no `package.json`.'
		);
	}
	if (repo.check_lines && repo.check_lines.length > 0) {
		lines.push('', 'How its `CLAUDE.md` comments its check command:', '');
		for (const line of repo.check_lines) {
			lines.push(
				`- \`${line.command}\`: ${line.comment} (line ${line.line}${line.before_committing ? ', marked as the command to run before committing' : ''})`
			);
		}
	}
	const class_ids = repo_class_ids_of(repo).filter((id) => id !== 'no_ci');
	if (class_ids.length > 0) {
		lines.push(
			'',
			`It is among the repos ${class_ids.map((id) => repo_classes[id].label).join('; ')}.`
		);
	}
	if (repo.workflows.length === 0) {
		lines.push('', 'It has no CI workflow.');
	} else {
		lines.push('', 'Its CI workflows:', '');
		for (const workflow of repo.workflows) {
			lines.push(
				`- \`.github/workflows/${workflow.file}\` runs on ${workflow.on.map(trigger_label).join(', ')}`
			);
		}
	}
	return lines;
};
