import z from 'zod';

// Product schemas
export const getProductSchema = z.object({
	id: z.uuid()
});

export const createProductSchema = z.object({
	name: z.string().min(1),
	slug: z.string().min(1),
	description: z.string().optional(),
	price: z.coerce.number().min(0),
	unit: z.enum(['lb', 'kg', 'each']).default('each').optional(),
	weight: z.coerce.number().positive().optional(),
	isAvailable: z.boolean().default(true).optional(),
	ownerId: z
		.string()
		.min(1)
		.refine((id) => id !== 'undefined', {
			message: 'Owner ID is required'
		})
});

export const updateProductSchema = z.object({
	name: z.string().min(1).optional(),
	slug: z.string().min(1).optional(),
	description: z.string().optional(),
	price: z.coerce.number().min(0).optional(),
	unit: z.enum(['lb', 'kg', 'each']).optional(),
	weight: z.coerce.number().positive().optional(),
	isAvailable: z.boolean().optional()
});

// ProductImage schemas
export const getProductImageSchema = z.object({
	id: z.uuid()
});

export const createProductImageSchema = z.object({
	productId: z.uuid(),
	url: z.url().min(1),
	isPrimary: z.boolean().default(false).optional()
});

export const updateProductImageSchema = z.object({
	url: z.url().min(1).optional(),
	isPrimary: z.boolean().optional()
});

// Category schemas
export const getCategorySchema = z.object({
	id: z.uuid()
});

export const createCategorySchema = z.object({
	name: z.string().min(1),
	description: z.string().optional()
});

export const updateCategorySchema = z.object({
	name: z.string().min(1).optional(),
	description: z.string().optional()
});

// ProductCategory schemas (junction table)
export const createProductCategorySchema = z.object({
	productId: z.uuid(),
	categoryId: z.uuid()
});

export const deleteProductCategorySchema = z.object({
	productId: z.uuid(),
	categoryId: z.uuid()
});
