import { describe, test, assert } from 'vitest';

import { failures, oracle_kind_ids, rung_ids } from '#routes/coherence/coherence.ts';
import {
	claims_checked,
	glossary_entries,
	glossary_group_ids,
	glossary_group_terms,
	glossary_terms,
	intro
} from '#routes/glossary/glossary.ts';
import { value_kinds } from '#routes/values/values.ts';

// an mdz link or code span, which a field the page prints as plain text would show raw
const MDZ_MARKUP = /`|\]\(/;

const term = (id: string) => {
	const found = glossary_terms.find((t) => t.id === id);
	assert.ok(found, `no term ${id}`);
	return found;
};

describe('glossary_terms', () => {
	test('each id is usable as an anchor and appears once, and so does each term', () => {
		for (const t of glossary_terms) assert.match(t.id, /^[a-z]+(-[a-z]+)*$/, t.id);
		const ids = glossary_terms.map((t) => t.id);
		assert.strictEqual(new Set(ids).size, ids.length);
		const terms = glossary_terms.map((t) => t.term);
		assert.strictEqual(new Set(terms).size, terms.length);
	});

	// the page also anchors each group's heading
	test('no term shares an anchor with a group', () => {
		for (const t of glossary_terms) {
			assert.ok(!(glossary_group_ids as Array<string>).includes(t.id), t.id);
		}
	});

	test('every text field is filled', () => {
		assert.ok(intro.trim());
		for (const t of glossary_terms) {
			assert.ok(t.term.trim() && t.definition.trim(), t.id);
			for (const field of ['also', 'source'] as const) {
				const value = t[field];
				assert.ok(value === undefined || value.trim(), `${t.id}: empty ${field}`);
			}
		}
	});

	// the page renders only `source` as mdz
	test('the fields printed as plain text carry no mdz markup', () => {
		assert.notMatch(intro, MDZ_MARKUP);
		for (const t of glossary_terms) {
			for (const text of [t.term, t.definition, t.also ?? '']) {
				assert.notMatch(text, MDZ_MARKUP, t.id);
			}
		}
	});

	test('a definition is one or two sentences', () => {
		for (const t of glossary_terms) {
			const sentences = t.definition.split(/[.?!]["']?\s+/);
			assert.ok(sentences.length <= 2, `${t.id}: ${sentences.length} sentences`);
		}
	});

	test("every group has a term, and the terms are written a group at a time, in the groups' order", () => {
		for (const id of glossary_group_ids) {
			assert.ok(glossary_group_terms(id).length > 0, `${id}: no terms`);
		}
		const indexes = glossary_terms.map((t) => glossary_group_ids.indexOf(t.group));
		assert.deepEqual(
			indexes,
			indexes.toSorted((a, b) => a - b)
		);
	});

	// each source's single link is checked with the rest of the evidence in `evidence.test.ts`
	test("some terms cite a source and some are this site's own usage", () => {
		assert.ok(glossary_entries().length > 0);
		assert.ok(glossary_entries().length < glossary_terms.length);
	});
});

// an entry that lists what another page's data holds goes stale when that data changes,
// so each list is held here: a change there fails until the entry is read again
describe("the entries that restate this site's own data", () => {
	test('rung lists the ladder top to bottom, and session names one of its rungs', () => {
		assert.deepEqual(rung_ids, ['person', 'session', 'written', 'tool', 'shape']);
		assert.match(term('rung').definition, /person.*session.*written.*tool.*shape/);
		assert.match(term('session').also ?? '', /rung/);
	});

	test('oracle lists every kind of oracle', () => {
		assert.deepEqual(oracle_kind_ids, ['reference', 'suite', 'twin', 'build', 'law', 'previous']);
		assert.match(
			term('oracle').definition,
			/independent implementation.*outside suite.*twin.*another build.*property.*earlier version/
		);
	});

	test('gate names the kind of value the values page has', () => {
		assert.ok('gate' in value_kinds);
		assert.match(term('gate').also ?? '', /values page/);
	});

	// each quotes a name off the grid, which a rename there would leave quoted here
	test('mutant and maintainer quote a row and a hold the grid has', () => {
		const quoted = (id: string): string => /"([^"]+)"/.exec(term(id).also ?? '')?.[1] ?? '';
		assert.include(
			failures.map((f) => f.name),
			quoted('mutant')
		);
		assert.include(
			failures.flatMap((f) => Object.values(f.holds).map((hold) => hold.label)),
			quoted('maintainer')
		);
	});
});

test('the checked date is an ISO date', () => {
	assert.match(claims_checked, /^\d{4}-\d{2}-\d{2}$/);
	assert.ok(!Number.isNaN(Date.parse(claims_checked)));
});
