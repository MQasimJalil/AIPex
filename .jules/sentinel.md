## 2024-03-24 - [Reverse Tabnabbing Mitigation]
**Vulnerability:** Reverse Tabnabbing via `window.open(url, "_blank")`
**Learning:** Browser extensions opening user-provided URLs in new tabs are vulnerable to the opened page manipulating `window.opener.location`. This allows malicious sites to redirect the extension's context (if valid) or the user's previous page.
**Prevention:** Created a `safeOpen` utility in `src/lib/security.ts` that explicitly sets `opener` to `null` and blocks `javascript:` protocols. All `window.open` calls should use this helper.
