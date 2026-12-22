import { describe, test, assert } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { record_projects, text_mentions_project } from '#routes/projects/project_mention.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';
import {
	checks,
	claims_checked,
	intro,
	verify_index,
	verify_sections
} from '#routes/verify/verify.ts';

// an mdz link or code span, which a field the page prints as plain text would show raw
const MDZ_MARKUP = /`|\]\(/;

// the url of an mdz link, which is not the line's own words
const LINK_URL = /\]\([^)\s]*\)/g;

describe('checks', () => {
	test('each check says what it shows, where it is built and what it leaves out', () => {
		assert.ok(intro.trim());
		for (const c of checks) {
			assert.match(c.id, /^[a-z]+(-[a-z]+)*$/, c.id);
			assert.ok(c.name.trim() && c.shows.trim(), c.id);
			for (const field of ['built', 'limits'] as const) {
				assert.ok(c[field].length > 0, `${c.id}: ${field}`);
				// the page keys each list by its lines
				const texts = c[field].map((line) => line.text);
				assert.strictEqual(new Set(texts).size, texts.length, `${c.id}: ${field} twice`);
			}
		}
	});

	test('ids are distinct, and each is a section of the page', () => {
		const ids = checks.map((c) => c.id);
		assert.strictEqual(new Set(ids).size, ids.length);
		assert.deepEqual(Object.keys(verify_sections), ids);
	});

	// the page renders `built` and `limits` as mdz and the rest as text
	test('the fields printed as plain text carry no mdz markup', () => {
		for (const text of [intro, ...checks.flatMap((c) => [c.name, c.shows])]) {
			assert.notMatch(text, MDZ_MARKUP, text);
		}
	});

	// a project's page shows a line alone, under the project, so a line that leaves its
	// subject to the line before it, or only to its link, reads there as about nothing
	test('each line names a stack project in its own words', () => {
		for (const c of checks) {
			for (const { text } of [...c.built, ...c.limits]) {
				const words = text.replace(LINK_URL, ']()');
				assert.ok(
					stack_projects.some((p) => text_mentions_project(words, p)),
					`${c.id}: "${text}" names no project`
				);
			}
		}
	});
});

// the page opens with this, so a line it drops is a check that looks unbuilt
describe('verify_index', () => {
	const index = verify_index();

	test("its projects are the ones the lines name, in the stack page's order", () => {
		const projects: ReadonlyArray<StackProject> = stack_projects;
		const named = new Set(
			checks.flatMap((check) => [...check.built, ...check.limits].flatMap(record_projects))
		);
		assert.deepEqual(
			index.projects,
			projects.filter((project) => named.has(project))
		);
	});

	test('a row counts each line under every project it names, and no line is in none', () => {
		assert.deepEqual(
			index.rows.map((row) => row.check),
			checks
		);
		for (const { check, cells } of index.rows) {
			assert.strictEqual(cells.length, index.projects.length, check.name);
			const count = (lines: typeof check.built): number =>
				lines.reduce((total, line) => total + record_projects(line).length, 0);
			assert.strictEqual(
				cells.reduce((total, cell) => total + cell.built, 0),
				count(check.built),
				check.name
			);
			assert.strictEqual(
				cells.reduce((total, cell) => total + cell.limits, 0),
				count(check.limits),
				check.name
			);
			for (const line of [...check.built, ...check.limits]) {
				assert.ok(record_projects(line).length > 0, line.text);
			}
		}
	});
});

test('the checked date is an ISO date', () => {
	assert.match(claims_checked, /^\d{4}-\d{2}-\d{2}$/);
	assert.ok(!Number.isNaN(Date.parse(claims_checked)));
});

describe('tools', () => {
	// the hash tool's page links back to the check by its anchor
	test('the check a tool runs is the one the tool links back to', () => {
		const with_tool = checks.filter((check) => check.tool);
		assert.ok(with_tool.length > 0);
		for (const check of with_tool) {
			const source = readFileSync(
				join(process.cwd(), 'src/routes', check.tool!.path, '+page.svelte'),
				'utf8'
			);
			assert.include(source, `#${check.id}`, check.name);
			assert.ok(check.tool!.label.trim(), check.name);
		}
	});
});
