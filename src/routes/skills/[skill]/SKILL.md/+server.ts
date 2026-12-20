import { error } from '@sveltejs/kit';

import { skill_file_text, SKILL_FILE_HEADERS } from '#routes/skills/skill_files.ts';
import { skills } from '#routes/skills/skills_manifest.ts';

import type { EntryGenerator, RequestHandler } from './$types.ts';

export const prerender = true;

export const entries: EntryGenerator = () => skills.map((skill) => ({ skill: skill.name }));

/** Serves a skill's `SKILL.md` as the file it is, so its relative links resolve from here. */
export const GET: RequestHandler = ({ params }) => {
	const text = skill_file_text(`skills/${params.skill}/SKILL.md`);
	if (text === undefined) error(404, `no skill named ${params.skill}`);
	return new Response(text, { headers: SKILL_FILE_HEADERS });
};
