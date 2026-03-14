import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	// Add security headers (Defense in Depth)
	response.headers.set('X-Frame-Options', 'DENY'); // Prevent clickjacking
	response.headers.set('X-Content-Type-Options', 'nosniff'); // Prevent MIME-sniffing
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin'); // Control referrer information
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()'); // Restrict powerful features
	response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload'); // Enforce HTTPS

	return response;
};
