## 2025-02-18 - Fix DOM-based XSS in Text Highlighting
**Vulnerability:** DOM-based XSS in `highlightTextInline` function in `src/mcp-servers/page-content.ts`.
**Learning:** Taking `textContent` from a DOM node and using it to construct an HTML string (even for simple wrapping) creates an XSS vulnerability if that string is then assigned to `innerHTML`. The browser parses the text content as HTML markup.
**Prevention:** Always use `document.createTextNode`, `createElement`, and `DocumentFragment` when manipulating text content derived from the DOM, instead of string concatenation and `innerHTML`.
