import { describe, test, assert } from 'vitest';

import { oracle_comparisons } from '#routes/coherence/coherence.ts';
import { evidence_target_parse, mdz_references } from '#routes/evidence.ts';
import { record_mentions_project, record_strings } from '#routes/projects/project_mention.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';
import {
	claims_checked,
	contexts,
	decision_pairs,
	decisions,
	efficiency,
	headword,
	method,
	passages,
	stated_orders,
	term_ids,
	terms,
	value_kind_ids,
	value_kinds,
	values,
	values_entries,
	type TermId
} from '#routes/values/values.ts';
import { values_sections } from '#routes/values/values_sections.ts';

// a record about one project cites that project's own document
const cites_own_project = (name: string, source: string): boolean => {
	const project: StackProject = stack_projects.find((p) => p.name === name)!;
	return mdz_references(source).every((reference) => {
		const target = evidence_target_parse(reference);
		if (target.kind === 'repo_file') return project.repos.includes(target.repo);
		if (target.kind === 'route') {
			return (project.routes ?? []).some(
				(route) => target.path === route || target.path.startsWith(`${route}/`)
			);
		}
		return false;
	});
};

// the page writes the date into a `<time>`, and says the claims were checked on it
test('claims_checked is a calendar date', () => {
	assert.match(claims_checked, /^\d{4}-\d{2}-\d{2}$/);
	const day = new Date(`${claims_checked}T00:00:00Z`);
	assert.strictEqual(day.toISOString().slice(0, 10), claims_checked);
});

describe('evidence and prose', () => {
	const entries = values_entries().map((e) => e.content);
	// every string the page prints, which leaves out a probe's: those are paths and code
	const data = record_strings([
		headword,
		method,
		efficiency,
		value_kinds,
		terms,
		values,
		stated_orders,
		contexts,
		decisions
	]);

	// a link outside `values_entries` is one the evidence task never resolves, and the
	// page prints every other field as plain text, where mdz syntax would show as written
	test('a string carries a link only as an evidence entry, and no other mdz', () => {
		for (const text of data) {
			if (entries.includes(text)) continue;
			assert.deepEqual(mdz_references(text), [], `a link outside the entries: "${text}"`);
			assert.ok(!text.includes('`') && !text.includes(']('), `mdz in a plain field: "${text}"`);
		}
		for (const entry of entries) assert.ok(data.includes(entry), `not in the data: "${entry}"`);
	});

	// the pages end an entry, a choice and a cost themselves, and print the rest as written
	test('a sentence is closed, and an entry, a choice and a cost are left open', () => {
		const closed = [
			headword.text,
			method.text,
			efficiency.text,
			...Object.values(value_kinds).map((k) => k.meaning),
			...values.flatMap((v) => [v.means, v.question]),
			...contexts.map((c) => c.why)
		];
		for (const text of closed) assert.match(text, /[.?]$/, text);
		const open = [
			...entries,
			...contexts.map((c) => c.name),
			...decisions.flatMap((d) => [d.chose, d.cost])
		];
		for (const text of open) assert.match(text, /[^.?!:;,\s]$/, text);
	});
});

// the page keys each list by these, so a repeat would fail the render and not a test
test('each list of evidence has distinct entries', () => {
	for (const passage of [method, efficiency]) {
		assert.strictEqual(new Set(passage.evidence).size, passage.evidence.length);
	}
});

describe('terms and kinds', () => {
	test('each term has a color of its own', () => {
		const palettes = Object.values(terms).map((t) => t.palette);
		assert.strictEqual(new Set(palettes).size, palettes.length);
	});

	test('every kind is used', () => {
		const used = new Set(Object.values(terms).map((t) => t.kind));
		assert.deepEqual([...used].toSorted(), value_kind_ids.toSorted());
	});

	// the legend and a decided pair follow `terms`, the cards follow `values`: one order for both
	test('every term belongs to exactly one value, in the order of the values', () => {
		const owned = values.flatMap((v) => v.terms);
		assert.deepEqual(owned, term_ids);
	});
});

describe('values', () => {
	test('ids are distinct from each other and from the section anchors', () => {
		const anchors = [...Object.keys(values_sections), ...values.map((v) => v.id)];
		assert.strictEqual(new Set(anchors).size, anchors.length);
	});

	test('every field is filled', () => {
		for (const v of values) {
			for (const field of ['name', 'means', 'question'] as const) {
				assert.ok(v[field].trim(), `${v.id}: ${field}`);
			}
			assert.ok(v.passes.length > 0, `${v.id}: passes`);
			assert.strictEqual(new Set(v.passes).size, v.passes.length, `${v.id}: a pass twice`);
			for (const passes of v.passes) assert.ok(passes.trim(), `${v.id}: passes`);
		}
	});

	// a shortfall with no link is one nothing resolves
	test('each says where the stack falls short, a line for each place, each linking what shows it', () => {
		const entries = values_entries().map((e) => e.content);
		for (const v of values) {
			assert.ok(v.shortfalls.length > 0, `${v.id}: shortfalls`);
			const texts = v.shortfalls.map((line) => line.text);
			// the page keys the list by its lines
			assert.strictEqual(new Set(texts).size, texts.length, `${v.id}: a shortfall twice`);
			for (const text of texts) {
				assert.strictEqual(mdz_references(text).length, 1, `${v.id}: "${text}"`);
				assert.include(entries, text, `${v.id}: a shortfall the evidence task does not resolve`);
			}
		}
	});

	// the correctness line restates what another page's data shows, so a change there
	// fails here until the line is read again
	test('the oracle table shows what the correctness shortfall says of it', () => {
		const line = values
			.find((v) => v.id === 'correctness')
			?.shortfalls.find((s) => s.text.includes('](/coherence/oracles)'));
		assert.ok(line, 'no shortfall cites the oracle table');
		assert.match(line.text, /only some of the stack's projects/);
		assert.ok(
			stack_projects.some((p) => !oracle_comparisons.some((c) => record_mentions_project(c, p))),
			'every project has a comparison'
		);
		// a comparison none of whose parts runs on every change, at each of the times the line names
		assert.match(
			line.text,
			/run in CI on a push or on a timer, before a release or on demand, not on every change/
		);
		const later = new Set(
			oracle_comparisons
				.filter((c) => c.runs.every((run) => run.when !== 'every_change'))
				.flatMap((c) => c.runs.map((run) => run.when))
		);
		assert.ok(later.has('ci'), 'none runs in CI on a push alone');
		assert.ok(later.has('scheduled'), 'none runs on a timer alone');
		assert.ok(later.has('release'), 'none runs before a release alone');
		assert.ok(later.has('on_demand'), 'none runs on demand alone');
	});
});

describe('stated_orders', () => {
	// the type holds each `project` to the stack's list
	test('each names its project once, and ranks each term at most once', () => {
		const projects = stated_orders.map((o) => o.project);
		assert.strictEqual(new Set(projects).size, projects.length);
		for (const o of stated_orders) {
			assert.ok(o.ranks.length > 0, o.project);
			const items = [...o.ranks.flat(), ...(o.overarching ? [o.overarching] : [])];
			const ranked: Array<TermId> = [];
			for (const item of items) {
				assert.ok(item.label.trim(), `${o.project}: unlabelled item`);
				if (item.term !== null) ranked.push(item.term);
			}
			assert.strictEqual(new Set(ranked).size, ranked.length, `${o.project}: a term twice`);
			// the page keys a rank's items by their label
			const labels = items.map((i) => i.label);
			assert.strictEqual(new Set(labels).size, labels.length, `${o.project}: a label twice`);
		}
	});

	test("each is sourced from its project's own repo", () => {
		for (const o of stated_orders) assert.ok(cites_own_project(o.project, o.source), o.project);
	});
});

describe('contexts', () => {
	test('each orders two or more axes, each at most once', () => {
		const ids = contexts.map((c) => c.id);
		assert.strictEqual(new Set(ids).size, ids.length);
		for (const c of contexts) {
			assert.ok(c.name.trim() && c.why.trim(), c.id);
			const axes = c.order.flat();
			assert.ok(axes.length > 1, `${c.id}: an order needs two axes`);
			assert.strictEqual(new Set(axes).size, axes.length, `${c.id}: an axis twice`);
		}
	});
});

describe('decisions', () => {
	test('each names two different terms', () => {
		for (const d of decisions) {
			const owner = `${d.project}: ${d.won} over ${d.lost}`;
			assert.notStrictEqual(d.won, d.lost, owner);
			assert.ok(d.chose.trim() && d.cost.trim(), owner);
		}
	});

	test("each is sourced from its project's own repo", () => {
		for (const d of decisions) {
			assert.ok(cites_own_project(d.project, d.source), `${d.project}: ${d.won} over ${d.lost}`);
		}
	});
});

describe('decisions as rows', () => {
	// the page keys a pair's rows by these
	test('no two decisions of a project chose the same thing', () => {
		const keys = decisions.map((d) => `${d.project}|${d.chose}`);
		assert.strictEqual(new Set(keys).size, keys.length);
	});
});

describe('passages', () => {
	test('every section of the page has one, and each is filled', () => {
		for (const id of Object.keys(values_sections)) {
			assert.ok(passages[id as keyof typeof passages].trim(), id);
		}
		for (const [id, text] of Object.entries(passages)) assert.ok(text.trim(), id);
	});
});

describe('decision_pairs', () => {
	const pairs = decision_pairs();

	test('every decision is in the one pair of its two terms', () => {
		assert.deepEqual(
			pairs.flatMap((pair) => pair.decisions).toSorted((a, b) => a.chose.localeCompare(b.chose)),
			decisions.toSorted((a, b) => a.chose.localeCompare(b.chose))
		);
		const keys = pairs.map((pair) => pair.terms.join('|'));
		assert.strictEqual(new Set(keys).size, keys.length);
		for (const pair of pairs) {
			assert.ok(term_ids.indexOf(pair.terms[0]) < term_ids.indexOf(pair.terms[1]), keys.join());
			for (const d of pair.decisions) {
				assert.deepEqual(new Set([d.won, d.lost]), new Set(pair.terms), d.chose);
			}
		}
	});

	// the page says a pair decided both ways comes first
	test('a pair is decided both ways when each term won, and those pairs come first', () => {
		for (const pair of pairs) {
			const winners = new Set(pair.decisions.map((d) => d.won));
			assert.strictEqual(pair.both_ways, winners.size === 2, pair.terms.join('|'));
		}
		const flags = pairs.map((pair) => pair.both_ways);
		assert.deepEqual(
			flags,
			flags.toSorted((a, b) => Number(b) - Number(a))
		);
		assert.ok(flags.includes(true), 'no pair is decided both ways, so the order was not checked');
		assert.ok(flags.includes(false));
	});

	test('a list of its own is grouped the same way', () => {
		const [speed_first, size_first] = [
			{ ...decisions[0]!, won: 'speed' as const, lost: 'size' as const },
			{ ...decisions[0]!, won: 'size' as const, lost: 'speed' as const }
		];
		assert.deepEqual(decision_pairs([speed_first, size_first]), [
			{ terms: ['speed', 'size'], both_ways: true, decisions: [speed_first, size_first] }
		]);
		assert.deepEqual(decision_pairs([]), []);
	});
});
