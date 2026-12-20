import { error } from '@sveltejs/kit';

import { stack_projects } from '#routes/stack_projects.ts';

import type { EntryGenerator, PageLoad } from './$types.ts';

/** A page for each project of the stack. */
export const entries: EntryGenerator = () =>
	stack_projects.map((project) => ({ name: project.name }));

/** A name off the list is not found, so a link to one fails the build that prerenders it. */
export const load: PageLoad = ({ params }) => {
	if (!stack_projects.some((project) => project.name === params.name)) {
		error(404, `the stack has no project "${params.name}"`);
	}
	return { name: params.name };
};
