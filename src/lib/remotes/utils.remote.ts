import { getRequestEvent, query } from '$app/server';
import { auth } from '../server/auth';

export const chechAuth = query(async () => {
	const event = getRequestEvent();
	const session = await auth.api.getSession({ headers: event.request.headers });
	if (!session) {
		return null;
	}
	return session;
});
