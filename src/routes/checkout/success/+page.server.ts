import type { PageServerLoad } from './$types';
import { stripe } from '$lib/server/stripe';
import { db } from '$lib/server/db';
import { orders, orderItems } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { generateOrderNumber, generateAccessToken } from '$lib/utils/pricing';
import { sendOrderConfirmation } from '$lib/server/email';
import { PUBLIC_BASE_URL } from '$env/static/public';
import { redirect } from '@sveltejs/kit';
import { formatCents } from '$lib/utils/pricing';

export const load: PageServerLoad = async ({ url }) => {
	const paymentIntentId = url.searchParams.get('payment_intent');
	if (!paymentIntentId) throw redirect(302, '/');

	const pi = await stripe.paymentIntents.retrieve(paymentIntentId);
	if (pi.status !== 'succeeded') throw redirect(302, '/checkout');

	const existing = await db.query.orders.findFirst({
		where: eq(orders.stripePaymentIntentId, paymentIntentId),
		with: { items: true }
	});

	if (existing) {
		return { order: existing };
	}

	const meta = pi.metadata;
	const cartItems: any[] = JSON.parse(meta.cartJson || '[]');
	const subtotalCents = parseInt(meta.subtotalCents, 10);
	const shippingCents = parseInt(meta.shippingCents, 10);
	const totalCents = subtotalCents + shippingCents;
	const accessToken = generateAccessToken();
	const orderNumber = generateOrderNumber();

	const [order] = await db.insert(orders).values({
		orderNumber,
		status: 'paid',
		customerEmail: meta.customerEmail,
		customerName: meta.customerName,
		customerPhone: meta.customerPhone || null,
		shippingName: meta.customerName,
		shippingLine1: meta.shippingLine1,
		shippingLine2: meta.shippingLine2 || null,
		shippingCity: meta.shippingCity,
		shippingState: meta.shippingState || null,
		shippingPostalCode: meta.shippingPostalCode,
		shippingCountry: meta.shippingCountry || 'DE',
		subtotalCents,
		shippingCents,
		totalCents,
		stripePaymentIntentId: paymentIntentId,
		accessToken
	}).returning();

	if (cartItems.length > 0) {
		await db.insert(orderItems).values(
			cartItems.map((item: any) => ({
				orderId: order.id,
				modelId: item.modelId,
				modelName: item.modelName,
				modelSlug: item.modelSlug,
				quantity: item.quantity,
				sizeMm: item.sizeMm,
				color: item.color,
				unitPriceCents: item.unitPriceCents,
				lineTotalCents: item.lineTotalCents
			}))
		);
	}

	try {
		await sendOrderConfirmation({
			to: meta.customerEmail,
			orderNumber,
			customerName: meta.customerName,
			items: cartItems.map((i: any) => ({
				name: i.modelName,
				quantity: i.quantity,
				sizeMm: i.sizeMm,
				color: i.colorLabel || i.color,
				lineTotal: formatCents(i.lineTotalCents)
			})),
			subtotal: formatCents(subtotalCents),
			shipping: shippingCents === 0 ? 'Kostenlos' : formatCents(shippingCents),
			total: formatCents(totalCents),
			accessToken,
			orderId: order.id,
			baseUrl: PUBLIC_BASE_URL
		});
	} catch (e) {
		console.error('Email error:', e);
	}

	const fullOrder = await db.query.orders.findFirst({
		where: eq(orders.id, order.id),
		with: { items: true }
	});

	return { order: fullOrder };
};
