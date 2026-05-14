
## 2024-05-14 - Semantic State and Focus Indicators on Custom Tabs
**Learning:** Custom tab interfaces using `<button>` elements often lack `aria-pressed` or `aria-selected` semantic states, making it difficult for screen reader users to identify the active filter. Furthermore, the absence of `:focus-visible` styles on interactive elements like these filter tabs and global links hinders keyboard navigation.
**Action:** Always ensure that custom toggle or tab buttons include `aria-pressed` or `aria-selected` to convey state to assistive technologies, and enforce visible focus indicators (e.g., using `:focus-visible`) for all interactive elements to support keyboard-only users.
