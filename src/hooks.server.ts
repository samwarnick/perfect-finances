import type { Handle, ServerInit } from '@sveltejs/kit/hooks';
import { performMigration } from '#lib/server/db/migrate.js';

export const init: ServerInit = () => {
	performMigration();
};

/** Every page and API response shows data for "this month", so none of them may
 * ever be served from a cache. SvelteKit already sets immutable caching on
 * hashed assets (which carry their own cache-control); leave those alone and
 * only mark responses that declare nothing. */
export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	if (!response.headers.has('cache-control')) {
		response.headers.set('cache-control', 'no-store');
	}

	return response;
};
