import { describe, test, assert } from 'vitest';

import { coherence_entries } from '#routes/coherence/coherence.ts';
import { glossary_entries } from '#routes/glossary/glossary.ts';
import { skill_backlinks } from '#routes/skills/skill_backlinks.ts';
import {
	SKILL_CITED_ID,
	skill_backlinks_in_order,
	skill_page_sections
} from '#routes/skills/skill_cited.ts';
import { skill_cited_routes } from '#routes/skills/skill_cited_routes.ts';
import {
	skill_doc_sections,
	skill_docs_in_order,
	type SkillDoc
} from '#routes/skills/skill_doc.ts';
import { skills } from '#routes/skills/skills_manifest.ts';
import { values_entries } from '#routes/values/values.ts';
import { verify_entries } from '#routes/verify/verify.ts';

// every skill's generated documents, by the skill's directory
const skill_data: Record<string, { skill_main: SkillDoc; skill_references: Array<SkillDoc> }> =
	import.meta.glob('../routes/skills/*/skill_data.ts', { eager: true });

// each skill document by its route
const docs: Map<string, SkillDoc> = new Map(
	skills.flatMap((skill) => {
		const data = skill_data[`../routes/skills/${skill.name}/skill_data.ts`]!;
		return [
			[skill.path, data.skill_main] as [string, SkillDoc],
			...skill.references.map(
				(reference) =>
					[reference.path, data.skill_references.find((doc) => doc.slug === reference.slug)!] as [
						string,
						SkillDoc
					]
			)
		];
	})
);

describe('skill documents', () => {
	test('every document of the manifest has its generated data', () => {
		assert.ok(docs.size > 0);
		for (const [route, doc] of docs) assert.ok(doc, route);
	});

	test("a document's sections are its second-level headings, as the manifest lists them", () => {
		for (const skill of skills) {
			assert.deepEqual(skill_doc_sections(docs.get(skill.path)!.headings), skill.sections);
			for (const reference of skill.references) {
				assert.deepEqual(
					skill_doc_sections(docs.get(reference.path)!.headings),
					reference.sections,
					reference.path
				);
			}
		}
	});

	// a reference's Markdown is served under its file's name, which its page's slug may respell
	test("a reference's file is the one its document was read from", () => {
		for (const skill of skills) {
			for (const reference of skill.references) {
				assert.strictEqual(
					docs.get(reference.path)!.source,
					`skills/${skill.name}/references/${reference.file}.md`
				);
			}
		}
	});
});

describe('skill_backlinks', () => {
	const entries = [
		...coherence_entries(),
		...values_entries(),
		...verify_entries(),
		...glossary_entries()
	];

	test('the data pages cite the skills', () => {
		assert.ok(Object.keys(skill_backlinks).length > 0);
	});

	test('every route cited is a skill document, and every fragment a heading of it', () => {
		for (const [route, groups] of Object.entries(skill_backlinks)) {
			const doc = docs.get(route);
			assert.ok(doc, route);
			const ids = new Set(doc.headings.map((heading) => heading.id));
			for (const { fragment, citations } of groups) {
				if (fragment !== null) assert.ok(ids.has(fragment), `${route}#${fragment}`);
				assert.ok(citations.length > 0, `${route}#${fragment}`);
			}
			const fragments = groups.map((group) => group.fragment);
			assert.strictEqual(new Set(fragments).size, fragments.length, route);
		}
	});

	// counted a second way, from the entries, so a citation the gen drops fails here
	test('every entry that links a skill document is one of its citations', () => {
		const cited = (route: string, fragment: string | null, label: string): boolean =>
			(skill_backlinks[route] ?? []).some(
				(group) =>
					group.fragment === fragment &&
					group.citations.some((citation) => citation.label === label)
			);
		let links = 0;
		for (const entry of entries) {
			for (const match of entry.content.matchAll(/\]\((\/skills\/[^)\s#]*)(?:#([^)\s]*))?\)/g)) {
				links++;
				assert.ok(cited(match[1]!, match[2] ?? null, entry.label), `${entry.record}: ${match[0]}`);
			}
		}
		assert.ok(links > 0);
	});

	test('the routes the sidebar reads are the ones with citations', () => {
		assert.deepEqual([...skill_cited_routes], Object.keys(skill_backlinks));
	});
});

describe('skill_page_sections', () => {
	test('a cited document lists what cites it last, and another has its own sections alone', () => {
		const cited_route = skill_cited_routes[0]!;
		assert.deepEqual(Object.keys(skill_page_sections(cited_route, { a: 'A', b: 'B' })), [
			'a',
			'b',
			SKILL_CITED_ID
		]);
		assert.deepEqual(skill_page_sections('/skills/none', { a: 'A' }), { a: 'A' });
	});
});

describe('skill_backlinks_in_order', () => {
	test('follows the headings, the whole document first and an unknown heading last', () => {
		const groups = [
			{ fragment: 'gone' },
			{ fragment: 'second' },
			{ fragment: null },
			{ fragment: 'first' }
		];
		assert.deepEqual(
			skill_backlinks_in_order(groups, ['first', 'second']).map((group) => group.fragment),
			[null, 'first', 'second', 'gone']
		);
		// the list it was given is left as it was
		assert.strictEqual(groups[0]!.fragment, 'gone');
	});
});

describe('skill_docs_in_order', () => {
	test("a skill's documents are its SKILL.md and then its references, as listed", () => {
		for (const skill of skills) {
			const ordered = skill_docs_in_order(skill);
			assert.deepEqual(
				ordered.map((doc) => doc.path),
				[skill.path, ...skill.references.map((reference) => reference.path)]
			);
			assert.strictEqual(ordered[0]!.slug, 'overview');
			assert.strictEqual(ordered[0]!.file, undefined);
			for (const doc of ordered.slice(1)) assert.ok(doc.file, doc.path);
		}
	});

	test('a skill the manifest lacks has no documents', () => {
		assert.deepEqual(skill_docs_in_order(undefined), []);
	});
});
