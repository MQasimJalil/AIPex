## 2024-03-21 - [CRITICAL] DOM-based XSS in Text Highlighting
**Vulnerability:** Found `innerHTML` usage in `highlightTextInline` which directly injected `searchText` into the DOM via string interpolation of a `data-highlight-text` attribute. This allowed XSS payloads in `searchText` to execute if they contained double quotes and script tags.
**Learning:** Even when `searchText` is escaped for RegExp usage, it is NOT safe to inject into an HTML string attribute without attribute-specific escaping.
**Prevention:** Avoid `innerHTML` for DOM manipulation involving user or dynamic content. Use `document.createElement`, `setAttribute`, and `textContent` to ensure the browser handles escaping automatically.
