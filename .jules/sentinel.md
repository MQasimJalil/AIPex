## 2024-03-24 - Unsafe URL Handling Pattern
**Vulnerability:** Reverse Tabnabbing and Protocol Injection in `window.open`.
**Learning:** Browser extensions with `<all_urls>` permission are high-value targets. Direct use of `window.open` allows attackers to exploit `opener` access or inject `javascript:` URIs if user input (e.g. bookmarks, history) is not sanitized.
**Prevention:** Enforced usage of centralized `safeOpen` helper which sanitizes protocols and nullifies `opener`.
