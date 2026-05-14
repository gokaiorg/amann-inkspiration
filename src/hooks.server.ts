import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	// Security Headers
	// Prevent clickjacking attacks
	response.headers.set('X-Frame-Options', 'DENY');
	// Prevent MIME type sniffing
	response.headers.set('X-Content-Type-Options', 'nosniff');
	// Control how much referrer information is sent
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	// Enforce secure connections (HSTS)
	response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
	// Restrict browser features to prevent access to sensitive APIs
	response.headers.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');

	return response;
};
