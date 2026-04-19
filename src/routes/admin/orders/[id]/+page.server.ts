import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { orders } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { fail, error } from '@sveltejs/kit';
import { sendShippingNotification } from '$lib/server/email';
import { PUBLIC_BASE_URL } from '$env/static/public';

export const load: PageServerLoad = async ({ params }) => {
	const order = await db.query.orders.findFirst({
		where: eq(orders.id, params.id),
		with: { items: true }
	});
	if (!order) throw error(404, 'Bestellung nicht gefunden');
	return { order };
};

export const actions: Actions = {
	updateStatus: async ({ request, params }) => {
		const data = await request.formData();
		const status = data.get('status') as string;
		const trackingNumber = data.get('trackingNumber') as string;
		const trackingUrl = data.get('trackingUrl') as string;
		const notes = data.get('notes') as string;

		const [updated] = await db.update(orders).set({
			status,
			trackingNumber: trackingNumber || null,
			trackingUrl: trackingUrl || null,
			notes: notes || null,
			updatedAt: new Date()
		}).where(eq(orders.id, params.id)).returning();

		if (status === 'shipped' && trackingNumber) {
			try {
				await sendShippingNotification({
					to: updated.customerEmail,
					orderNumber: updated.orderNumber,
					customerName: updated.customerName,
					trackingNumber,
					trackingUrl: trackingUrl || '#'
				});
			} catch (e) {
				console.error('Shipping email error:', e);
			}
		}

		return { success: true };
	}
};
