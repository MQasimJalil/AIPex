## 2025-02-19 - Insecure Window Opening Pattern
**Vulnerability:** Reverse Tabnabbing risk in `src/content.tsx` due to `window.open(url, "_blank")` without `noopener,noreferrer`.
**Learning:** React components in content scripts interact directly with the DOM and `window` object, making them susceptible to standard web vulnerabilities even within an extension.
**Prevention:** Use the `safeOpen` utility from `~/lib/security` which enforces `noopener,noreferrer` and validates protocols.
