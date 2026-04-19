import type { LayoutServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	if (!locals.adminUserId && !url.pathname.includes('/admin/login')) {
		throw redirect(302, '/admin/login');
	}
	return { adminUserId: locals.adminUserId };
};
