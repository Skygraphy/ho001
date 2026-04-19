import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { orders } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params, url }) => {
	const token = url.searchParams.get('token');
	const order = await db.query.orders.findFirst({
		where: eq(orders.id, params.id),
		with: { items: true }
	});

	if (!order || order.accessToken !== token) {
		throw error(404, 'Bestellung nicht gefunden');
	}

	return { order };
};
