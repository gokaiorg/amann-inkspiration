## 2024-04-14 - Svelte {#each} block keyed iteration
**Learning:** In SvelteKit applications like this one, when `{#each}` blocks are used to iterate over heavy assets (e.g. `img` elements with `loading="lazy"` or `decoding="async"` attributes), using keys is critical to prevent expensive DOM recreation and asset re-decoding when state changes (like shuffle/filter operations).
**Action:** When working on Svelte components, ensure `{#each}` blocks iterating over complex DOM structures or heavy assets use unique keys (e.g. `(photo.url)`) instead of relying on array indices.
