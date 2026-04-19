import type { Actions, PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { models, pricingRules, colorSurcharges } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { fail, redirect, error } from '@sveltejs/kit';
import slugify from 'slugify';

export const load: PageServerLoad = async ({ params }) => {
	const model = await db.query.models.findFirst({
		where: eq(models.id, params.id),
		with: { pricingRules: true, colorSurcharges: true }
	});
	if (!model) throw error(404, 'Modell nicht gefunden');
	return { model };
};

export const actions: Actions = {
	update: async ({ request, params }) => {
		const data = await request.formData();
		const name = (data.get('name') as string).trim();
		if (!name) return fail(400, { error: 'Name ist erforderlich' });

		const slug = slugify(name, { lower: true, strict: true });
		const imagesRaw = data.get('images') as string;
		const images = imagesRaw ? imagesRaw.split('\n').map(s => s.trim()).filter(Boolean) : [];

		await db.update(models).set({
			name, slug,
			description: (data.get('description') as string) || null,
			shortDesc: (data.get('shortDesc') as string) || null,
			images,
			isActive: data.get('isActive') === 'on',
			isFeatured: data.get('isFeatured') === 'on',
			updatedAt: new Date()
		}).where(eq(models.id, params.id));

		await db.delete(pricingRules).where(eq(pricingRules.modelId, params.id));
		const priceEntries = [50, 100, 300, 500]
			.map(qty => ({ qty, price: parseInt(data.get(`price_${qty}`) as string, 10) || 0 }))
			.filter(e => e.price > 0)
			.map(e => ({ modelId: params.id, quantity: e.qty, priceCents: e.price }));
		if (priceEntries.length > 0) await db.insert(pricingRules).values(priceEntries);

		await db.delete(colorSurcharges).where(eq(colorSurcharges.modelId, params.id));
		const colors = ['white', 'gold', 'black', 'other'];
		await db.insert(colorSurcharges).values(colors.map(color => ({
			modelId: params.id, color,
			surchargeCents: parseInt(data.get(`surcharge_${color}`) as string, 10) || 0
		})));

		return { success: true };
	},

	delete: async ({ params }) => {
		await db.delete(models).where(eq(models.id, params.id));
		throw redirect(302, '/admin/models');
	}
};
