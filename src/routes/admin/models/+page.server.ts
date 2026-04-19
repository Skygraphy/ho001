import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { models } from '$lib/server/db/schema';

export const load: PageServerLoad = async () => {
	const allModels = await db.query.models.findMany({
		orderBy: models.sortOrder,
		with: { pricingRules: true }
	});
	return { models: allModels };
};
