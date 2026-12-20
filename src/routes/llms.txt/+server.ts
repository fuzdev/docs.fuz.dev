import pkg_json from 'virtual:pkg.json';

import { site_sections } from '#routes/site_sections.ts';
import { skills } from '#routes/skills/skills_manifest.ts';

import type { RequestHandler } from './$types.ts';
import { llms_txt } from './llms_txt.ts';

export const prerender = true;

/**
 * Serves the site's index for agents: its name, description and origin from
 * `package.json`, the skills from their manifest, and the site's sections.
 */
export const GET: RequestHandler = () => {
	const { name, description, homepage } = pkg_json;
	if (!description || !homepage) {
		throw new Error('package.json needs a description and a homepage for llms.txt');
	}
	return new Response(
		llms_txt({ name, description, origin: homepage, skills, sections: site_sections }),
		{ headers: { 'content-type': 'text/plain; charset=utf-8' } }
	);
};
