import { describe, test, assert } from 'vitest';

import { llms_txt } from '#routes/llms.txt/llms_txt.ts';
import { site_sections } from '#routes/site_sections.ts';
import type { SkillMeta } from '#routes/skills/skills_manifest.ts';

const skill = (name: string, references: Array<string>): SkillMeta => ({
	name,
	path: `/skills/${name}`,
	references_path: references.length > 0 ? `/skills/${name}/references` : null,
	title: `The ${name} skill`,
	description: `when to load ${name}`,
	sections: {},
	references: references.map((file) => ({
		slug: file.replaceAll('_', '-'),
		path: `/skills/${name}/references/${file.replaceAll('_', '-')}`,
		file,
		title: `About ${file}`,
		description: `what ${file} covers`,
		sections: {}
	}))
});

describe('llms_txt', () => {
	const text = llms_txt({
		name: 'a site',
		description: 'what the site is',
		origin: 'https://example.com/',
		skills: [skill('first', ['one_two', 'three']), skill('second', [])],
		projects: [{ name: 'alpha', path: '/projects/alpha.md', summary: 'tooling · ready' }],
		sections: site_sections
	});
	const lines = text.split('\n');

	test('opens with the title and the summary, and ends with a newline', () => {
		assert.deepEqual(lines.slice(0, 3), ['# a site', '', '> what the site is']);
		assert.ok(text.endsWith('\n') && !text.endsWith('\n\n'));
	});

	test("links each skill's SKILL.md with its description, the origin's slash dropped", () => {
		assert.include(
			lines,
			'- [first](https://example.com/skills/first/SKILL.md): when to load first'
		);
		assert.include(
			lines,
			'- [second](https://example.com/skills/second/SKILL.md): when to load second'
		);
		assert.notInclude(text, 'example.com//');
	});

	// a reference is served under its file's name, which its page's slug respells
	test("links each reference by its file's name, under its skill", () => {
		assert.include(lines, '## first references');
		assert.include(
			lines,
			'- [About one_two](https://example.com/skills/first/references/one_two.md): what one_two covers'
		);
		assert.notInclude(text, 'one-two');
	});

	test('a skill with no references gets no list of them', () => {
		assert.notInclude(lines, '## second references');
	});

	test("links each project's brief with how the stack page files it, under one heading", () => {
		assert.include(lines, '## Projects');
		assert.include(lines, '- [alpha](https://example.com/projects/alpha.md): tooling · ready');
		assert.ok(lines.indexOf('## Projects') < lines.indexOf('## Pages'));
	});

	test('a site with no project briefs gets no heading for them', () => {
		const bare = llms_txt({
			name: 'a site',
			description: 'what the site is',
			origin: 'https://example.com',
			skills: [],
			projects: [],
			sections: site_sections
		});
		assert.notInclude(bare, '## Projects');
	});

	test('lists every section of the site with its summary', () => {
		for (const section of site_sections) {
			assert.include(
				lines,
				`- [${section.name}](https://example.com/${section.name}): ${section.summary}`
			);
		}
	});
});
