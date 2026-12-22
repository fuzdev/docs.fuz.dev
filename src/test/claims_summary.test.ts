import { describe, test, assert } from 'vitest';

import { about_data_pages, about_sections } from '#routes/about/about_sections.ts';
import { claim_holds } from '#routes/about/claim_holds.ts';
import { claim_hold_of, claim_sections, claim_totals } from '#routes/about/claims_summary.ts';
import { failures, failure_holds } from '#routes/coherence/coherence.ts';
import { glossary_terms } from '#routes/glossary/glossary.ts';
import { site_sections } from '#routes/site_sections.ts';
import { values } from '#routes/values/values.ts';
import { checks } from '#routes/verify/verify.ts';

describe('claim_hold_of', () => {
	test('a probe anywhere in a record counts first', () => {
		assert.strictEqual(
			claim_hold_of({
				text: 'a [link](https://example.com)',
				runs: [{ probes: [{ kind: 'check_script', repo: 'tsv', has: 'x' }] }]
			}),
			'probe'
		);
	});

	test('a link in any string counts next, and an empty list of probes is none', () => {
		assert.strictEqual(claim_hold_of({ does: 'x', evidence: ['a [link](/skills)'] }), 'link');
		assert.strictEqual(claim_hold_of({ text: 'a [link](/skills)', probes: [] }), 'link');
	});

	test('a record with neither is held by nothing', () => {
		assert.strictEqual(claim_hold_of('a sentence'), 'none');
		assert.strictEqual(claim_hold_of({ label: 'x', why: 'y' }), 'none');
	});
});

describe('claim_sections', () => {
	test('each is a section of the site, in the site order', () => {
		const names = claim_sections.map((section) => section.name);
		const order = site_sections.map((section) => section.name as string);
		assert.deepEqual(
			names,
			order.filter((name) => names.includes(name))
		);
		assert.strictEqual(new Set(names).size, names.length);
	});

	test("a kind's counts add up to its total, and a section's to its kinds'", () => {
		for (const section of claim_sections) {
			assert.ok(section.kinds.length > 0, section.name);
			let total = 0;
			for (const kind of section.kinds) {
				assert.ok(kind.total > 0, `${section.name}: ${kind.label}`);
				assert.strictEqual(
					claim_holds.reduce((sum, hold) => sum + kind.counts[hold], 0),
					kind.total,
					`${section.name}: ${kind.label}`
				);
				total += kind.total;
			}
			assert.strictEqual(section.total, total, section.name);
			assert.strictEqual(
				claim_holds.reduce((sum, hold) => sum + section.counts[hold], 0),
				total,
				section.name
			);
			const labels = section.kinds.map((kind) => kind.label);
			assert.strictEqual(new Set(labels).size, labels.length, section.name);
		}
	});

	const section_of = (name: string) => claim_sections.find((section) => section.name === name)!;
	const kind_total = (name: string, label: string): number =>
		section_of(name).kinds.find((kind) => kind.label === label)?.total ?? 0;

	// counted a second way, from the data, so a kind that drops records fails here
	test('the records counted are the ones the data pages show', () => {
		const holds = failures.flatMap((failure) => failure_holds(failure));
		assert.strictEqual(
			kind_total('coherence', 'Holds') + kind_total('coherence', 'Rungs out of reach'),
			holds.length
		);
		assert.strictEqual(
			kind_total('values', 'Where the stack falls short'),
			values.reduce((sum, value) => sum + value.shortfalls.length, 0)
		);
		assert.strictEqual(
			kind_total('verify', 'Where a check is built') +
				kind_total('verify', 'What a check leaves out'),
			checks.reduce((sum, check) => sum + check.built.length + check.limits.length, 0)
		);
		assert.strictEqual(section_of('glossary').total, glossary_terms.length);
	});

	test('the totals are the sum of the sections, with review as the grid counts it', () => {
		const totals = claim_totals();
		assert.strictEqual(
			totals.total,
			claim_sections.reduce((sum, section) => sum + section.total, 0)
		);
		for (const hold of claim_holds) {
			assert.strictEqual(
				totals.counts[hold],
				claim_sections.reduce((sum, section) => sum + section.counts[hold], 0),
				hold
			);
		}
		assert.strictEqual(totals.reviewed.of, failures.length);
	});

	// the sidebar lists the page's sections from a module that loads no data, so its names are held here
	test("the about page's sections are the claims, each data page counted, and the unheld records", () => {
		const names = claim_sections.map((section) => section.name);
		assert.deepEqual([...about_data_pages], names);
		assert.deepEqual(Object.keys(about_sections), ['claims', ...names, 'unheld']);
	});

	test('review of the pages with one flag each is counted apart from the grid rows', () => {
		const totals = claim_totals();
		const whole = claim_sections.filter((section) => section.reviewed.of === 1);
		assert.strictEqual(totals.pages_reviewed.of, whole.length);
		assert.strictEqual(
			totals.pages_reviewed.done,
			whole.filter((section) => section.reviewed.done === 1).length
		);
		assert.strictEqual(totals.pages_reviewed.of + 1, claim_sections.length);
	});

	test('every record that nothing holds is listed by a name of plain words', () => {
		let listed = 0;
		for (const section of claim_sections) {
			for (const kind of section.kinds) {
				assert.strictEqual(kind.unheld.length, kind.counts.none, `${section.name}: ${kind.label}`);
				for (const record of kind.unheld) {
					listed++;
					assert.ok(record.label.trim(), kind.label);
					assert.notInclude(record.label, '](', kind.label);
					assert.notInclude(record.label, '`', kind.label);
					if (record.anchor !== undefined) assert.match(record.anchor, /^[\w-]+$/, record.label);
				}
			}
		}
		assert.strictEqual(listed, claim_totals().counts.none);
	});

	test('review is counted in the units the page keeps its flags in', () => {
		const coherence = section_of('coherence').reviewed;
		assert.strictEqual(coherence.of, failures.length);
		assert.strictEqual(coherence.done, failures.filter((failure) => failure.reviewed).length);
		for (const section of claim_sections) {
			assert.ok(section.reviewed.done <= section.reviewed.of, section.name);
			assert.match(section.claims_checked, /^\d{4}-\d{2}-\d{2}$/, section.name);
		}
	});
});
