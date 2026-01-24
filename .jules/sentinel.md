## 2025-02-19 - Safe DOM Manipulation for Highlighting
**Vulnerability:** XSS in `highlightTextInline` via `innerHTML` injection.
**Learning:** Even when processing `textContent` (which is safe), wrapping it in HTML tags and re-injecting it via `innerHTML` opens up XSS if the original text contained escaped HTML entities that the browser re-interprets.
**Prevention:** Always use `document.createElement`, `document.createTextNode`, and `DocumentFragment` when constructing DOM elements from text content. Avoid `innerHTML` for partial updates.
