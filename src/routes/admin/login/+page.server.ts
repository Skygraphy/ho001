import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { adminUsers } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { createSession, setSessionCookie } from '$lib/server/auth';
import { fail, redirect } from '@sveltejs/kit';
import bcrypt from 'bcryptjs';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.adminUserId) throw redirect(302, '/admin');
	return {};
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const email = data.get('email') as string;
		const password = data.get('password') as string;

		const user = await db.query.adminUsers.findFirst({ where: eq(adminUsers.email, email) });
		if (!user) return fail(401, { error: 'Ungültige Anmeldedaten' });

		const valid = await bcrypt.compare(password, user.passwordHash);
		if (!valid) return fail(401, { error: 'Ungültige Anmeldedaten' });

		const token = await createSession(user.id);
		setSessionCookie(cookies, token);
		throw redirect(302, '/admin');
	}
};
