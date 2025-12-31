## Security Journal

### 2024-03-22 - DOM-based XSS in Text Highlighting
**Vulnerability:** The text highlighting logic in `src/mcp-servers/page-content.ts` was using `innerHTML` to inject highlighted text spans. The `searchText` was injected into a `data-highlight-text` attribute without HTML escaping, and the text content was being upgraded to HTML without proper escaping, allowing potentially malicious text nodes to become executable HTML.
**Learning:** Even when operating on text nodes, upgrading them to HTML via `innerHTML` is dangerous if the original text content is not properly escaped or if the construction of the HTML string is not robust against injection.
**Prevention:** Always use safe DOM APIs like `document.createTextNode`, `document.createElement`, `element.dataset`, and `Node.appendChild`/`replaceChild` instead of string concatenation and `innerHTML` when manipulating DOM based on user input or existing page content.
