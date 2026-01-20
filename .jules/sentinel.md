## 2025-02-20 - DOM-based XSS in Text Highlighting
**Vulnerability:** Found `innerHTML` usage in `highlightTextInline` where text content (potentially containing user input or page content mimicking HTML) was being replaced with HTML tags and then assigned to `innerHTML`.
**Learning:** Even if the source text comes from `textContent` (safe), transforming it with `replace()` and putting it into `innerHTML` allows safe text like `<img ...>` to become executable HTML.
**Prevention:** Avoid `innerHTML` for text highlighting. Use `DocumentFragment`, `createTextNode`, and `createElement` to construct the DOM tree manually.
