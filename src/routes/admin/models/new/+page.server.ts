import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { models, pricingRules, colorSurcharges } from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';
import slugify from 'slugify';

export const load: PageServerLoad = async () => ({ });

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();

		const name = (data.get('name') as string).trim();
		const description = data.get('description') as string;
		const shortDesc = data.get('shortDesc') as string;
		const imagesRaw = data.get('images') as string;
		const isActive = data.get('isActive') === 'on';
		const isFeatured = data.get('isFeatured') === 'on';

		if (!name) return fail(400, { error: 'Name ist erforderlich' });

		const slug = slugify(name, { lower: true, strict: true });
		const images = imagesRaw ? imagesRaw.split('\n').map(s => s.trim()).filter(Boolean) : [];

		const prices = {
			50: parseInt(data.get('price_50') as string, 10) || 0,
			100: parseInt(data.get('price_100') as string, 10) || 0,
			300: parseInt(data.get('price_300') as string, 10) || 0,
			500: parseInt(data.get('price_500') as string, 10) || 0
		};

		const basePriceCents = Math.min(...Object.values(prices).filter(p => p > 0)) || 0;

		const [model] = await db.insert(models).values({
			name, slug, description: description || null, shortDesc: shortDesc || null,
			images, basePriceCents, isActive, isFeatured
		}).returning();

		const rulesToInsert = Object.entries(prices)
			.filter(([, price]) => price > 0)
			.map(([qty, price]) => ({ modelId: model.id, quantity: parseInt(qty), priceCents: price }));

		if (rulesToInsert.length > 0) {
			await db.insert(pricingRules).values(rulesToInsert);
		}

		const colors = ['white', 'gold', 'black', 'other'];
		const surcharges = colors.map(color => ({
			modelId: model.id,
			color,
			surchargeCents: parseInt(data.get(`surcharge_${color}`) as string, 10) || 0
		}));
		await db.insert(colorSurcharges).values(surcharges);

		throw redirect(302, `/admin/models/${model.id}`);
	}
};
