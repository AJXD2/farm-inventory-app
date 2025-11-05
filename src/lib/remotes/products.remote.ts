import { command, query } from '$app/server';
import { db } from '$lib/server/db';
import { eq } from 'drizzle-orm';
import { product } from '../server/db/schema';
import { getProductSchema, createProductSchema } from '../schemas';
import { chechAuth } from './utils.remote';

export const getProducts = query(async () => {
	return db.query.product.findMany({
		with: {
			images: true,
			owner: true,
			productCategories: true
		}
	});
});

export const getProduct = query(getProductSchema, async ({ id }) => {
	return await db.query.product.findFirst({
		where: eq(product.id, id),
		with: {
			images: true,
			owner: true,
			productCategories: true
		}
	});
});

export const createProduct = command(createProductSchema, async (input) => {
	const session = await chechAuth();
	if (!session) {
		throw new Error('Unauthorized');
	}
	return await db.insert(product).values({
		name: input.name,
		slug: input.slug,
		price: input.price.toString(),
		ownerId: input.ownerId,
		...(input.description && { description: input.description }),
		...(input.unit && { unit: input.unit as 'lb' | 'kg' | 'each' }),
		...(input.weight !== undefined && { weight: input.weight.toString() }),
		...(input.isAvailable !== undefined && { isAvailable: input.isAvailable })
	});
});
