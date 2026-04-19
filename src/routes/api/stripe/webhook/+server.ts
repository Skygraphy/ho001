import type { RequestHandler } from './$types';
import { stripe } from '$lib/server/stripe';
import { STRIPE_WEBHOOK_SECRET } from '$env/static/private';
import { db } from '$lib/server/db';
import { orders } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

export const POST: RequestHandler = async ({ request }) => {
	const body = await request.text();
	const signature = request.headers.get('stripe-signature') ?? '';

	let event;
	try {
		event = stripe.webhooks.constructEvent(body, signature, STRIPE_WEBHOOK_SECRET);
	} catch {
		return new Response('Invalid signature', { status: 400 });
	}

	if (event.type === 'payment_intent.succeeded') {
		const pi = event.data.object as { id: string };
		await db.update(orders).set({ status: 'paid', updatedAt: new Date() })
			.where(eq(orders.stripePaymentIntentId, pi.id));
	}

	if (event.type === 'charge.succeeded') {
		const charge = event.data.object as { payment_intent: string; id: string };
		if (charge.payment_intent) {
			await db.update(orders).set({ stripeChargeId: charge.id })
				.where(eq(orders.stripePaymentIntentId, charge.payment_intent as string));
		}
	}

	return new Response('OK', { status: 200 });
};
