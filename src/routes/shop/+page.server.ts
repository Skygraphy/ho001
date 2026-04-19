import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { models } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

export const load: PageServerLoad = async () => {
	const allModels = await db.query.models.findMany({
		where: eq(models.isActive, true),
		orderBy: models.sortOrder
	});

	return { models: allModels };
};
