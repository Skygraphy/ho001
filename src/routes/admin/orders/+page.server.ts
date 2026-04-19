import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { orders } from '$lib/server/db/schema';
import { sql } from 'drizzle-orm';

export const load: PageServerLoad = async () => {
	const allOrders = await db.query.orders.findMany({
		orderBy: sql`created_at desc`,
		with: { items: true }
	});
	return { orders: allOrders };
};
