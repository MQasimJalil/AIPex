## 2025-02-18 - DOM-based XSS in Text Highlighting
**Vulnerability:** Found `innerHTML` being used to insert highlighted text in `src/mcp-servers/page-content.ts`. The code replaced text matches in `textContent` with HTML spans and then assigned the result to `innerHTML`.
**Learning:** Even when starting with `textContent` (which is safe), modifying it with string replacement and then feeding it to `innerHTML` re-introduces XSS risks if the original text contained HTML-like characters (e.g., `<script>`).
**Prevention:** Avoid `innerHTML` for text manipulation. Use `DocumentFragment`, `createTextNode`, and `createElement` to build the DOM structure programmatically.
