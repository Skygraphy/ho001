import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { models } from '$lib/server/db/schema';
import { eq, and } from 'drizzle-orm';

export const load: PageServerLoad = async () => {
	const featured = await db.query.models.findMany({
		where: and(eq(models.isActive, true), eq(models.isFeatured, true)),
		orderBy: models.sortOrder,
		limit: 6
	});

	return { featured };
};
