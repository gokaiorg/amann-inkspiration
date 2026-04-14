## 2024-04-14 - Add Security Headers
**Vulnerability:** The application lacks global HTTP security headers, which leaves it vulnerable to several common web attacks like clickjacking, MIME-type sniffing, and man-in-the-middle attacks (if SSL strips).
**Learning:** In SvelteKit applications, global security headers should be implemented using the `handle` hook in `src/hooks.server.ts` rather than setting them in individual routes or relying solely on the web server (which might be bypassed during local dev/SSR). The project was missing this hook.
**Prevention:** Always implement a custom `handle` hook to enforce global security headers (X-Frame-Options, Strict-Transport-Security, Permissions-Policy, X-Content-Type-Options) early in the request lifecycle.
