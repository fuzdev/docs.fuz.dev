/**
 * The text of the site's index for agents, in the `llms.txt` form: a title
 * and a summary, the skills as the Markdown files an agent loads, each with
 * its description, and then the site's sections.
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
	sections: ReadonlyArray<SiteSection>;
}

/** Builds the index. A skill with no references gets no list of them. */
export const llms_txt = ({
	name,
	description,
	origin,
	skills,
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
	lines.push('', '## Pages', '');
	for (const section of sections) {
		lines.push(link(section.name, `/${section.name}`, section.summary));
	}
	return `${lines.join('\n')}\n`;
};
