## 2024-05-15 - Svelte {#each} blocks missing unique keys
**Learning:** In SvelteKit components (e.g., `src/routes/+page.svelte`), missing unique keys in `{#each}` blocks iterating over heavy assets like images causes unnecessary DOM recreation and expensive asset re-decoding during state changes.
**Action:** Ensure `{#each}` blocks iterating over heavy assets like images use unique keys (e.g., `(photo.url)`) to prevent unnecessary DOM recreation and expensive asset re-decoding during state changes.
