import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { orders, models } from '$lib/server/db/schema';
import { sql, eq } from 'drizzle-orm';

export const load: PageServerLoad = async () => {
	const [totalOrders] = await db.select({ count: sql<number>`count(*)` }).from(orders);
	const [paidOrders] = await db.select({ count: sql<number>`count(*)` }).from(orders).where(eq(orders.status, 'paid'));
	const [revenue] = await db.select({ sum: sql<number>`coalesce(sum(total_cents), 0)` }).from(orders).where(sql`status not in ('pending', 'cancelled')`);
	const [modelCount] = await db.select({ count: sql<number>`count(*)` }).from(models).where(eq(models.isActive, true));

	const recentOrders = await db.query.orders.findMany({
		orderBy: sql`created_at desc`,
		limit: 5,
		with: { items: true }
	});

	return {
		stats: {
			totalOrders: Number(totalOrders.count),
			paidOrders: Number(paidOrders.count),
			revenueCents: Number(revenue.sum),
			modelCount: Number(modelCount.count)
		},
		recentOrders
	};
};
