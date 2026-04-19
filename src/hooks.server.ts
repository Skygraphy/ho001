import type { Handle } from '@sveltejs/kit';
import { getAdminFromCookies } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.adminUserId = await getAdminFromCookies(event.cookies);
	return resolve(event);
};
