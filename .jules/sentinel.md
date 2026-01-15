## 2024-05-22 - [DOM-based XSS in Text Highlighting]
**Vulnerability:** Found `innerHTML` being used to highlight text in `src/mcp-servers/page-content.ts` by concatenating strings. If the original text content contained HTML-like characters (e.g. `<img ...>`), they were parsed as HTML when re-inserted, leading to XSS.
**Learning:** `textContent` can contain strings that look like HTML tags. When building HTML strings from `textContent` and using `innerHTML`, these strings become active HTML.
**Prevention:** Avoid `innerHTML` for text manipulation. Use `document.createTextNode` and `document.createElement`, or `DocumentFragment` to reconstruct the DOM tree safely.
