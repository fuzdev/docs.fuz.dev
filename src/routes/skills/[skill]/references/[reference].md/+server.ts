import { error } from '@sveltejs/kit';

import { skill_file_text, SKILL_FILE_HEADERS } from '#routes/skills/skill_files.ts';
import { skills } from '#routes/skills/skills_manifest.ts';

import type { EntryGenerator, RequestHandler } from './$types.ts';

export const prerender = true;

// a reference's file name, which its page's slug may spell differently
export const entries: EntryGenerator = () =>
	skills.flatMap((skill) =>
		skill.references.map((reference) => ({ skill: skill.name, reference: reference.file }))
	);

/** Serves one reference of a skill as the Markdown file it is. */
export const GET: RequestHandler = ({ params }) => {
	const text = skill_file_text(`skills/${params.skill}/references/${params.reference}.md`);
	if (text === undefined) error(404, `no reference named ${params.reference}`);
	return new Response(text, { headers: SKILL_FILE_HEADERS });
};
