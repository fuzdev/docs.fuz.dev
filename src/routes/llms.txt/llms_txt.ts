/**
 * The text of the site's index for agents, in the `llms.txt` form: a title
 * and a summary, the skills as the Markdown files an agent loads, each with
 * its description, each project's brief as Markdown, and then the site's
 * sections.
 *
 * @module
 */

import type { SiteSection } from '#routes/site_sections.ts';
import { skill_markdown_path, skill_reference_markdown_path } from '#routes/skills/skill_doc.ts';
import type { SkillMeta } from '#routes/skills/skills_manifest.ts';

export interface LlmsTxtOptions {
	/** The site's name, for the title. */
	name: string;
	/** One line saying what the site is. */
	description: string;
	/** The site's origin, which every link starts with. A trailing slash is dropped. */
	origin: string;
	skills: ReadonlyArray<SkillMeta>;
	/** Each project with a brief: its name, the brief's path, and how the stack page files it, in a line. */
	projects: ReadonlyArray<{ name: string; path: string; summary: string }>;
	sections: ReadonlyArray<SiteSection>;
}

/** Builds the index. A skill with no references gets no list of them. */
export const llms_txt = ({
	name,
	description,
	origin,
	skills,
	projects,
	sections
}: LlmsTxtOptions): string => {
	const base = origin.replace(/\/+$/, '');
	const link = (label: string, path: string, text: string): string =>
		`- [${label}](${base}${path}): ${text}`;
	const lines = [
		`# ${name}`,
		'',
		`> ${description}`,
		'',
		"Each skill is served as the Markdown files an agent loads. A skill's `SKILL.md` lists its references by task, and its relative paths resolve from its own URL.",
		'',
		'## Skills',
		'',
		...skills.map((skill) => link(skill.name, skill_markdown_path(skill.name), skill.description))
	];
	for (const skill of skills) {
		if (skill.references.length === 0) continue;
		lines.push('', `## ${skill.name} references`, '');
		for (const reference of skill.references) {
			lines.push(
				link(
					reference.title,
					skill_reference_markdown_path(skill.name, reference.file),
					reference.description
				)
			);
		}
	}
	if (projects.length > 0) {
		lines.push(
			'',
			'## Projects',
			'',
			"Each project of the stack as this site sees it, as Markdown: how its repo is checked, what consumes it, the actions kept with a person, every record of the pages below that names it, and what this site reads of its files. Computed from the repos' own files and this site's data.",
			''
		);
		for (const project of projects) {
			lines.push(link(project.name, project.path, project.summary));
		}
	}
	lines.push('', '## Pages', '');
	for (const section of sections) {
		lines.push(link(section.name, `/${section.name}`, section.summary));
	}
	return `${lines.join('\n')}\n`;
};
