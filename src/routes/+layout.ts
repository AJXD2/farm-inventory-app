import type { LayoutLoad } from './$types';
import { defineBaseMetaTags } from 'svelte-meta-tags';

export const load = (async ({ url }) => {
	const baseTags = defineBaseMetaTags({
		title: 'Farm Inventory App',
		description: 'Farm Inventory App is a simple inventory management system for farms.',
		canonical: new URL(url.pathname, url.origin).href, // creates a cleaned up URL (without hashes or query params) from your current URL
		openGraph: {
			type: 'website',
			url: new URL(url.pathname, url.origin).href,
			locale: 'en_IE',
			title: 'Farm Inventory App',
			description: 'Farm Inventory App is a simple inventory management system for farms.',
			siteName: 'Farm Inventory App'
		}
	});

	return { ...baseTags };
}) satisfies LayoutLoad;
