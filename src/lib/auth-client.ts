import { createAuthClient } from 'better-auth/svelte';
import type { auth } from '$lib/server/auth';
import { inferAdditionalFields } from 'better-auth/client/plugins';
import { env } from '$env/dynamic/public';

export const authClient = createAuthClient({
	baseURL: env.PUBLIC_BETTER_AUTH_URL,
	plugins: [inferAdditionalFields<typeof auth>()]
});
