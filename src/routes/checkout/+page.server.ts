import type { Actions, PageServerLoad } from './$types';
import { stripe } from '$lib/server/stripe';
import { STRIPE_PUBLISHABLE_KEY } from '$env/static/private';
import { fail, redirect } from '@sveltejs/kit';
import { PUBLIC_BASE_URL } from '$env/static/public';

export const load: PageServerLoad = async () => {
	return { stripeKey: STRIPE_PUBLISHABLE_KEY };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();

		const cartJson = data.get('cart') as string;
		const customerName = data.get('customerName') as string;
		const customerEmail = data.get('customerEmail') as string;
		const customerPhone = data.get('customerPhone') as string;
		const shippingLine1 = data.get('shippingLine1') as string;
		const shippingLine2 = data.get('shippingLine2') as string;
		const shippingCity = data.get('shippingCity') as string;
		const shippingState = data.get('shippingState') as string;
		const shippingPostalCode = data.get('shippingPostalCode') as string;
		const shippingCountry = data.get('shippingCountry') as string;
		const subtotalCents = parseInt(data.get('subtotalCents') as string, 10);
		const shippingCents = parseInt(data.get('shippingCents') as string, 10);
		const totalCents = subtotalCents + shippingCents;

		if (!customerName || !customerEmail || !shippingLine1 || !shippingCity || !shippingPostalCode) {
			return fail(400, { error: 'Bitte füllen Sie alle Pflichtfelder aus.' });
		}

		const paymentIntent = await stripe.paymentIntents.create({
			amount: totalCents,
			currency: 'eur',
			automatic_payment_methods: { enabled: true },
			metadata: {
				customerName,
				customerEmail,
				customerPhone: customerPhone || '',
				shippingLine1,
				shippingLine2: shippingLine2 || '',
				shippingCity,
				shippingState: shippingState || '',
				shippingPostalCode,
				shippingCountry: shippingCountry || 'DE',
				subtotalCents: subtotalCents.toString(),
				shippingCents: shippingCents.toString(),
				cartJson
			},
			receipt_email: customerEmail
		});

		return {
			clientSecret: paymentIntent.client_secret,
			paymentIntentId: paymentIntent.id
		};
	}
};
