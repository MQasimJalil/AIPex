## 2026-01-26 - DOM-based XSS in Text Highlighting
**Vulnerability:** The `highlightTextInline` function used `innerHTML` to inject highlighted text spans. The text content was extracted from the DOM but then processed with `replace` and re-injected as HTML. If the original text contained HTML tags (like `<img ...>`), they would be rendered and executed when assigned to `innerHTML`.
**Learning:** Even if the source text comes from `textContent` (which is safe), constructing an HTML string from it and assigning to `innerHTML` re-introduces XSS vulnerabilities if the text mimics HTML tags.
**Prevention:** Avoid `innerHTML` for highlighting. Use `DocumentFragment` and `createTextNode` to build the structure programmatically, ensuring all user content remains as text nodes.
