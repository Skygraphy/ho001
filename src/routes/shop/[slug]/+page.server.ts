import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { models } from '$lib/server/db/schema';
import { eq, and } from 'drizzle-orm';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
	const model = await db.query.models.findFirst({
		where: and(eq(models.slug, params.slug), eq(models.isActive, true)),
		with: {
			pricingRules: true,
			colorSurcharges: true
		}
	});

	if (!model) throw error(404, 'Modell nicht gefunden');

	return { model };
};
