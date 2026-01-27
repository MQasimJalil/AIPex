## 2025-05-22 - Critical DOM-based XSS in Text Highlighting
**Vulnerability:** DOM-based XSS in `src/mcp-servers/page-content.ts` via `innerHTML` usage in `highlightTextInline` function.
**Learning:** `innerHTML` allows script execution when processing page content that includes HTML tags, even if the content comes from `textContent` of the page itself (if the page renders sensitive strings).
**Prevention:** Avoid `innerHTML` for highlighting or text manipulation. Use `DocumentFragment`, `createTextNode`, and `createElement` to manipulate the DOM safely.
