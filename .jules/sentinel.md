## 2024-03-21 - [DOM XSS in Text Highlighting]
**Vulnerability:** A DOM-based XSS vulnerability was found in `src/mcp-servers/page-content.ts` where `innerHTML` was used to inject highlighted text. The original text content was not sanitized before being wrapped in spans, allowing malicious HTML in text nodes to be executed.
**Learning:** Even when operating on `textContent` (which is safe), modifying it with string concatenation and re-injecting it via `innerHTML` re-introduces XSS risks.
**Prevention:** Always use `document.createDocumentFragment()` and `textContent` / `createTextNode` when manipulating DOM text, especially for features like highlighting. Avoid `innerHTML` entirely for text processing.
