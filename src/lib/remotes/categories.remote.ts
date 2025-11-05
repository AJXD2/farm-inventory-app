import { command, query } from '$app/server';
import { eq } from 'drizzle-orm';
import { db } from '../server/db';
import { category } from '$lib/server/db/schema';
import { createCategorySchema, getCategorySchema } from '$lib/schemas';
import { chechAuth } from './utils.remote';

export const getCategories = query(async () => {
	return await db.query.category.findMany({ with: { productCategories: true } });
});

export const getCategory = query(getCategorySchema, async ({ id }) => {
	return await db.query.category.findFirst({
		where: eq(category.id, id),
		with: { productCategories: true }
	});
});

export const createCategory = command(createCategorySchema, async (input) => {
	const session = await chechAuth();
	if (!session) {
		throw new Error('Unauthorized');
	}
	return await db.insert(category).values({ ...input });
});
