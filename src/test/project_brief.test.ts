import { describe, test, assert } from 'vitest';

import {
	project_brief_markdown,
	project_brief_path,
	project_facets_text
} from '#routes/projects/project_brief.ts';
import { project_counts_text, project_pages } from '#routes/projects/project_page.ts';
import { reads_place_count } from '#routes/projects/site_reads.ts';
import { stack_facets } from '#routes/projects/stack_data.ts';

const ORIGIN = 'https://example.com';

const briefs = project_pages.map((page) => ({
	page,
	text: project_brief_markdown(page, { origin: `${ORIGIN}/` })
}));

describe('project_brief_markdown', () => {
	test('every project has a brief that opens with its name and ends with one newline', () => {
		assert.ok(briefs.length > 0);
		for (const { page, text } of briefs) {
			assert.ok(text.startsWith(`# ${page.project.name}\n`), page.project.name);
			assert.ok(text.endsWith('\n') && !text.endsWith('\n\n'), page.project.name);
			assert.notMatch(text, /\n{3,}/, page.project.name);
		}
	});

	// the brief and the page are built from one `ProjectPage`, so a section of one is a section of the other
	test('a brief has a heading for every section its page lists, in page order, and no other', () => {
		for (const { page, text } of briefs) {
			const headings = Array.from(text.matchAll(/^## (.+)$/gm), (match) => match[1]!);
			assert.deepEqual(headings, Object.values(page.sections), page.project.name);
		}
	});

	// the file is read apart from the site, where a root-relative link leads nowhere
	test('every link to this site is absolute, the origin given once', () => {
		let linked = 0;
		for (const { page, text } of briefs) {
			assert.notInclude(text, '](/', page.project.name);
			assert.notInclude(text, `${ORIGIN}//`, page.project.name);
			linked += text.split(`](${ORIGIN}/`).length - 1;
		}
		assert.ok(linked > 0);
	});

	test('a brief says what its page counts', () => {
		for (const { page, text } of briefs) {
			const counts = project_counts_text(page.counts);
			if (counts) assert.include(text, `Listed below: ${counts}.`, page.project.name);
		}
	});

	// the page's brief falls back from the commented command to the script, and so must this
	test("a brief opens with a check line for each of its project's repos", () => {
		for (const { page, text } of briefs) {
			const opening = text.slice(0, text.indexOf('\n## '));
			const checks = opening.split('\n').filter((line) => line.startsWith('- Check'));
			assert.ok(checks.length >= page.repos.length, page.project.name);
			for (const repo of page.repos) {
				if (page.repos.length > 1) {
					assert.ok(
						checks.some((line) => line.startsWith(`- Check (${repo.repo}):`)),
						`${page.project.name}: ${repo.repo}`
					);
				}
			}
		}
	});

	test('a list of what a repo declares from outside the stack says which manifest', () => {
		const declaring = briefs.filter(({ page }) => page.sections.third_party !== undefined);
		assert.ok(declaring.length > 0);
		for (const { page, text } of declaring) {
			// each line of the lists, as the names it gives under its manifest
			const listed: Record<string, Set<string>> = {
				'package.json': new Set(),
				'Cargo.toml': new Set()
			};
			for (const line of text.split('\n')) {
				const match = /^- [a-z ]+, in (package\.json|Cargo\.toml): (.+)$/.exec(line);
				if (match) for (const name of match[2]!.split(', ')) listed[match[1]!]!.add(name);
			}
			for (const repo of page.repos) {
				for (const dep of repo.third_party) {
					const manifest = dep.manifest === 'npm' ? 'package.json' : 'Cargo.toml';
					assert.ok(listed[manifest]!.has(dep.name), `${page.project.name}: ${dep.name}`);
				}
			}
		}
	});

	test('a project the site reads something of has its cited places and probes listed', () => {
		const read = briefs.filter(({ page }) => page.reads.length > 0);
		assert.ok(read.length > 0);
		for (const { page, text } of read) {
			for (const reads of page.reads) {
				for (const file of reads.files)
					assert.include(text, `- \`${file.path}\``, page.project.name);
			}
			const section = text.slice(text.indexOf(`\n## ${page.sections.reads}\n`));
			const [lists, listed] = section.split('\nRecords:\n');
			const count = (pattern: RegExp): number => lists!.match(pattern)?.length ?? 0;
			assert.strictEqual(
				count(/^ {2}- cited/gm),
				page.reads.reduce((sum, reads) => sum + reads_place_count(reads), 0),
				page.project.name
			);
			assert.strictEqual(
				count(/^ {2}- probed, /gm),
				page.reads.reduce((sum, reads) => sum + reads.probes.length, 0),
				page.project.name
			);
			// each record is linked once, and every number leads to one
			const links = Array.from(listed!.matchAll(/^\d+\. (.+)$/gm), (match) => match[1]!);
			assert.strictEqual(new Set(links).size, links.length, page.project.name);
			const used = new Set(
				Array.from(lists!.matchAll(/^ {2}- .*: ([\d, ]+)$/gm), (match) =>
					match[1]!.split(', ')
				).flat()
			);
			assert.deepEqual(
				[...used].map(Number).sort((a, b) => a - b),
				links.map((_, index) => index + 1),
				page.project.name
			);
		}
	});

	test('a brief lists every doc of its repos by path', () => {
		for (const { page, text } of briefs) {
			for (const repo of page.repos) {
				for (const doc of repo.docs) assert.include(text, `- \`${doc.path}\``, page.project.name);
			}
		}
	});
});

describe('project_facets_text', () => {
	test('names the layer, the status by its label, the languages by theirs, and the site', () => {
		const facets = stack_facets.projects.find((p) => p.site !== null && p.languages.length > 0);
		assert.ok(facets);
		const text = project_facets_text(facets);
		assert.ok(text.startsWith(`${facets.layer} · `));
		assert.ok(text.endsWith(facets.site!));
		const status = stack_facets.statuses.find((s) => s.id === facets.status);
		assert.ok(status);
		assert.include(text, status.label);
	});

	test('leaves out what a project has none of', () => {
		assert.strictEqual(
			project_facets_text(
				{ name: 'x', layer: 'tooling', status: 'ready', languages: [], site: null },
				{ ...stack_facets, statuses: [{ id: 'ready', label: 'ready', description: '' }] }
			),
			'tooling · ready'
		);
	});
});

test('a brief is served beside its page, under the same name', () => {
	assert.strictEqual(project_brief_path('tsv'), '/projects/tsv.md');
});
