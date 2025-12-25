## 2024-03-24 - DOM XSS in Content Script
**Vulnerability:** DOM XSS in text highlighting feature (`page-content.ts`). `innerHTML` was used to insert highlighting spans, but the source text (from the page) was not sanitized, allowing existing text resembling HTML tags to be parsed as HTML.
**Learning:** Even when operating on "text nodes", re-injecting that content via `innerHTML` transforms it back into HTML. Extension content scripts running in the page context are vulnerable to the page's content.
**Prevention:** Always use `document.createTextNode` and `document.createElement` when manipulating text content from the page, or ensure rigorous HTML escaping before using `innerHTML`.
