## 2024-05-24 - [Add Global Security Headers]
**Vulnerability:** Missing default security headers (e.g., X-Frame-Options, X-Content-Type-Options) leaves the SvelteKit app vulnerable to clickjacking and MIME-sniffing.
**Learning:** SvelteKit does not inject strict security headers out of the box. Defense-in-depth requires explicitly overriding server responses using a `hooks.server.ts` file to globally apply standard security headers like `Permissions-Policy` and `Strict-Transport-Security`.
**Prevention:** Always implement a custom `handle` hook in new SvelteKit projects to ensure standard HTTP security headers are applied to all routes.
