import {
	pgTable,
	text,
	timestamp,
	boolean,
	numeric,
	pgEnum,
	primaryKey,
	index
} from 'drizzle-orm/pg-core';

const timestampColumns = {
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at')
		.defaultNow()
		.$onUpdate(() => new Date())
		.notNull()
};

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	emailVerified: boolean('email_verified').default(false).notNull(),
	image: text('image'),
	...timestampColumns
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	expiresAt: timestamp('expires_at').notNull(),
	token: text('token').notNull().unique(),
	...timestampColumns,
	ipAddress: text('ip_address'),
	userAgent: text('user_agent'),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' })
});

export const account = pgTable('account', {
	id: text('id').primaryKey(),
	accountId: text('account_id').notNull(),
	providerId: text('provider_id').notNull(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	accessToken: text('access_token'),
	refreshToken: text('refresh_token'),
	idToken: text('id_token'),
	accessTokenExpiresAt: timestamp('access_token_expires_at'),
	refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
	scope: text('scope'),
	password: text('password'),
	...timestampColumns
});

export const verification = pgTable('verification', {
	id: text('id').primaryKey(),
	identifier: text('identifier').notNull(),
	value: text('value').notNull(),
	expiresAt: timestamp('expires_at').notNull(),
	...timestampColumns
});

// App tables

export const unitType = pgEnum('unit_type', ['lb', 'kg', 'each']);

export const product = pgTable(
	'product',
	{
		id: text('id').primaryKey(),
		slug: text('slug').unique().notNull(),
		name: text('name').notNull(),
		description: text('description'),
		price: numeric('price', { precision: 10, scale: 2 }).notNull(),
		unit: unitType('unit').default('each').notNull(),
		weight: numeric('weight', { precision: 10, scale: 2 }),
		isAvailable: boolean('is_available').default(true).notNull(),
		ownerId: text('owner_id')
			.references(() => user.id, { onDelete: 'cascade' })
			.notNull(),
		...timestampColumns
	},
	(table) => [
		index('product_owner_idx').on(table.ownerId),
		index('product_name_idx').on(table.name),
		index('product_available_idx').on(table.isAvailable)
	]
);

export const productImage = pgTable('product_image', {
	id: text('id').primaryKey(),
	productId: text('product_id')
		.references(() => product.id, { onDelete: 'cascade' })
		.notNull(),
	url: text('url').notNull(),
	isPrimary: boolean('is_primary').default(false).notNull(),
	...timestampColumns
});

export const category = pgTable('category', {
	id: text('id').primaryKey(),
	name: text('name').notNull().unique(),
	description: text('description')
});

export const productCategory = pgTable(
	'product_category',
	{
		productId: text('product_id')
			.references(() => product.id, { onDelete: 'cascade' })
			.notNull(),
		categoryId: text('category_id')
			.references(() => category.id, { onDelete: 'cascade' })
			.notNull()
	},
	(table) => [primaryKey({ columns: [table.productId, table.categoryId] })]
);

export const inventory = pgTable('inventory', {
	id: text('id').primaryKey(),
	productId: text('product_id')
		.references(() => product.id, { onDelete: 'cascade' })
		.notNull(),
	quantityAvailable: numeric('quantity_available', { precision: 10, scale: 2 }).notNull(),
	lastRestockedAt: timestamp('last_restocked_at').defaultNow().notNull()
});
