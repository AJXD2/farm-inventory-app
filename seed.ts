import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { category, product, productCategory, productImage } from './src/lib/server/db/schema';

// Set the userId here - this should be an existing user ID from your auth system
// Can be set via SEED_USER_ID environment variable
const USER_ID = process.env.SEED_USER_ID || 'w700m9MmzihGDRgEHXCcKyVOfwq3pG22';

if (!process.env.DATABASE_URL) {
	throw new Error('DATABASE_URL is not set');
}

const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client);

async function main() {
	console.log('🌱 Starting database seed...');

	// Create categories
	console.log('📁 Creating categories...');
	const categories = await db
		.insert(category)
		.values([
			{
				name: 'Vegetables',
				description: 'Fresh farm vegetables'
			},
			{
				name: 'Fruits',
				description: 'Fresh farm fruits'
			},
			{
				name: 'Grains',
				description: 'Farm grains and cereals'
			},
			{
				name: 'Dairy',
				description: 'Dairy products'
			},
			{
				name: 'Meat',
				description: 'Fresh meat products'
			}
		])
		.returning();

	console.log(`✅ Created ${categories.length} categories`);

	// Map category names to IDs for easy reference
	const categoryMap = new Map<string, string>();
	categories.forEach((cat) => {
		categoryMap.set(cat.name.toLowerCase(), cat.id);
	});

	// Create products
	console.log('📦 Creating products...');
	const products = await db
		.insert(product)
		.values([
			{
				slug: 'organic-tomatoes',
				name: 'Organic Tomatoes',
				description: 'Fresh organic tomatoes, harvested daily',
				price: '4.99',
				unit: 'lb',
				weight: '1.5',
				isAvailable: true,
				ownerId: USER_ID
			},
			{
				slug: 'farm-fresh-carrots',
				name: 'Farm Fresh Carrots',
				description: 'Sweet and crisp carrots, locally grown',
				price: '3.49',
				unit: 'lb',
				weight: '2.0',
				isAvailable: true,
				ownerId: USER_ID
			},
			{
				slug: 'crisp-apples',
				name: 'Crisp Apples',
				description: 'Fresh crunchy apples, variety pack',
				price: '5.99',
				unit: 'lb',
				weight: '3.0',
				isAvailable: true,
				ownerId: USER_ID
			},
			{
				slug: 'whole-wheat-flour',
				name: 'Whole Wheat Flour',
				description: 'Organic whole wheat flour, 5lb bag',
				price: '8.99',
				unit: 'each',
				weight: '5.0',
				isAvailable: true,
				ownerId: USER_ID
			},
			{
				slug: 'fresh-milk',
				name: 'Fresh Whole Milk',
				description: 'Farm fresh whole milk, 1 gallon',
				price: '6.99',
				unit: 'each',
				weight: '8.6',
				isAvailable: true,
				ownerId: USER_ID
			},
			{
				slug: 'free-range-eggs',
				name: 'Free Range Eggs',
				description: 'Farm fresh free range eggs, dozen',
				price: '7.49',
				unit: 'each',
				isAvailable: true,
				ownerId: USER_ID
			},
			{
				slug: 'pasture-raised-chicken',
				name: 'Pasture Raised Chicken',
				description: 'Whole pasture-raised chicken, ~4lbs',
				price: '18.99',
				unit: 'each',
				weight: '4.0',
				isAvailable: true,
				ownerId: USER_ID
			}
		])
		.returning();

	console.log(`✅ Created ${products.length} products`);

	// Map product slugs to IDs for easy reference
	const productMap = new Map<string, string>();
	products.forEach((prod) => {
		productMap.set(prod.slug, prod.id);
	});

	// Create product images
	console.log('📸 Creating product images...');
	const productImages = await db
		.insert(productImage)
		.values([
			{
				productId: productMap.get('organic-tomatoes')!,
				url: 'https://images.unsplash.com/photo-1546470427-e26207bfd241?w=800',
				isPrimary: true
			},
			{
				productId: productMap.get('organic-tomatoes')!,
				url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800',
				isPrimary: false
			},
			{
				productId: productMap.get('farm-fresh-carrots')!,
				url: 'https://images.unsplash.com/photo-1598170845056-4b1f0c54b9e5?w=800',
				isPrimary: true
			},
			{
				productId: productMap.get('crisp-apples')!,
				url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b27c42?w=800',
				isPrimary: true
			},
			{
				productId: productMap.get('whole-wheat-flour')!,
				url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800',
				isPrimary: true
			},
			{
				productId: productMap.get('fresh-milk')!,
				url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800',
				isPrimary: true
			},
			{
				productId: productMap.get('free-range-eggs')!,
				url: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=800',
				isPrimary: true
			},
			{
				productId: productMap.get('pasture-raised-chicken')!,
				url: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800',
				isPrimary: true
			}
		])
		.returning();

	console.log(`✅ Created ${productImages.length} product images`);

	// Create product category relationships
	console.log('🔗 Creating product category relationships...');
	const productCategories = await db
		.insert(productCategory)
		.values([
			{
				productId: productMap.get('organic-tomatoes')!,
				categoryId: categoryMap.get('vegetables')!
			},
			{
				productId: productMap.get('farm-fresh-carrots')!,
				categoryId: categoryMap.get('vegetables')!
			},
			{
				productId: productMap.get('crisp-apples')!,
				categoryId: categoryMap.get('fruits')!
			},
			{
				productId: productMap.get('whole-wheat-flour')!,
				categoryId: categoryMap.get('grains')!
			},
			{
				productId: productMap.get('fresh-milk')!,
				categoryId: categoryMap.get('dairy')!
			},
			{
				productId: productMap.get('free-range-eggs')!,
				categoryId: categoryMap.get('dairy')!
			},
			{
				productId: productMap.get('pasture-raised-chicken')!,
				categoryId: categoryMap.get('meat')!
			}
		])
		.returning();

	console.log(`✅ Created ${productCategories.length} product category relationships`);

	console.log('✨ Seed completed successfully!');
	console.log(`\n📊 Summary:`);
	console.log(`   - Categories: ${categories.length}`);
	console.log(`   - Products: ${products.length}`);
	console.log(`   - Product Images: ${productImages.length}`);
	console.log(`   - Product-Category Links: ${productCategories.length}`);
}

main()
	.catch((e) => {
		console.error('❌ Seed failed:', e);
		process.exit(1);
	})
	.finally(() => {
		process.exit(0);
	});
