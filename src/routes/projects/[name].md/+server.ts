import { error } from '@sveltejs/kit';
import pkg_json from 'virtual:pkg.json';

import { PROJECT_BRIEF_HEADERS, project_brief_markdown } from '#routes/projects/project_brief.ts';
import { project_pages } from '#routes/projects/project_page.ts';

import type { EntryGenerator, RequestHandler } from './$types.ts';

export const prerender = true;

export const entries: EntryGenerator = () =>
	project_pages.map((page) => ({ name: page.project.name }));

/** Serves a project's page as Markdown, for an agent to load before it works in the project's repo. */
export const GET: RequestHandler = ({ params }) => {
	const page = project_pages.find((p) => p.project.name === params.name);
	if (!page) error(404, `the stack has no project "${params.name}"`);
	const { homepage } = pkg_json;
	if (!homepage) throw new Error('package.json needs a homepage for a project brief');
	return new Response(project_brief_markdown(page, { origin: homepage }), {
		headers: PROJECT_BRIEF_HEADERS
	});
};
