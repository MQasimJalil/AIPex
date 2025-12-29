## 2024-05-24 - Avoid innerHTML in Text Highlighting
**Vulnerability:** The `highlightTextInline` function used `innerHTML` to inject highlighted text, allowing XSS if page text contains HTML-like strings.
**Learning:** Even when processing `textContent`, treating it as HTML (via `innerHTML`) re-introduces XSS risks if the original text contained characters like `<` or `>`.
**Prevention:** Use `document.createTextNode` and `createElement` to build the DOM tree safely, ensuring all text content is treated as text, not markup.
