## 2025-02-12 - [DOM XSS in Text Highlighting]
**Vulnerability:** Found a DOM-based XSS in `highlightInTextNode` where `textContent` containing HTML-like strings was interpolated into a string and assigned to `innerHTML`.
**Learning:** Even when starting with "safe" `textContent`, treating it as an HTML string for manipulation and re-injection via `innerHTML` introduces XSS if the original text contained escaped HTML characters.
**Prevention:** Always use `DocumentFragment`, `createElement`, and `textContent` for text manipulation and highlighting. Avoid `innerHTML` entirely for this purpose.
