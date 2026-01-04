# Sentinel Journal

## 2025-02-21 - DOM XSS in Text Highlighting
**Vulnerability:** `innerHTML` usage in `highlightTextInline` allowed XSS when highlighting text containing HTML-like characters.
**Learning:** Even if `textContent` is safe, using it to construct a string for `innerHTML` re-introduces XSS if the original text contained escaped HTML tags.
**Prevention:** Always use `document.createTextNode` and `createElement` when handling text content, never `innerHTML`.
