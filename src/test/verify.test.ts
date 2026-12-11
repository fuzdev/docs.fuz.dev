import { describe, test, assert } from 'vitest';

import { checks, intro, verify_sections } from '#routes/verify/verify.ts';

describe('checks', () => {
	test('each check says what it shows, where it is built and what it leaves out', () => {
		assert.ok(intro.trim());
		for (const c of checks) {
			assert.match(c.id, /^[a-z]+(-[a-z]+)*$/, c.id);
			assert.ok(c.name.trim() && c.shows.trim(), c.id);
			for (const field of ['built', 'limits'] as const) {
				assert.ok(c[field].length > 0, `${c.id}: ${field}`);
				// the page keys each list by its entries
				assert.strictEqual(new Set(c[field]).size, c[field].length, `${c.id}: ${field} twice`);
			}
		}
	});

	test('ids are distinct, and each is a section of the page', () => {
		const ids = checks.map((c) => c.id);
		assert.strictEqual(new Set(ids).size, ids.length);
		assert.deepEqual(Object.keys(verify_sections), ids);
	});
});
