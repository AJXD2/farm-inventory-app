import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db';
import { betterAuth } from 'better-auth';
import { env } from '$env/dynamic/private';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';

// Todo: Implement change email and delete user capabilities as well as add proper email verification
export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: 'pg'
	}),
	appName: 'farm-inventory-app',
	plugins: [sveltekitCookies(getRequestEvent)],
	baseURL: env.PUBLIC_BETTER_AUTH_URL,
	emailAndPassword: {
		enabled: true,
		maxPasswordLength: 128,
		minPasswordLength: 12
	},
	rateLimit: {
		enabled: true,
		max: 100
	},
	user: {
		changeEmail: {
			enabled: false
		},
		deleteUser: {
			enabled: false
		}
	}
});

export type Session = typeof auth.$Infer.Session.session;
export type User = typeof auth.$Infer.Session.user;
