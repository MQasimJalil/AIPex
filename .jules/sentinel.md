## 2025-02-18 - DOM XSS in Content Script Highlighting

**Vulnerability:** Detected usage of `innerHTML` with user-influenced text in `highlightTextInline` within `src/mcp-servers/page-content.ts`. The function extracted matching text (potentially containing HTML tags like `<img onerror=...>`) and injected it back into the DOM using `innerHTML` wrapped in a span. This allows arbitrary JavaScript execution in the context of any page the user visits.

**Learning:** Extensions operating in the context of the page (`chrome.scripting.executeScript`) have full access to the DOM. Using `innerHTML` to highlight text is a common pitfall. Even if the search term is escaped, the *content* of the page (which is matched) is not necessarily safe to treat as HTML.

**Prevention:** Always use `document.createTextNode`, `textContent`, or `DocumentFragment` when manipulating text content. Avoid `innerHTML` unless absolutely necessary and used with a strict sanitizer (like DOMPurify). For text highlighting, splitting text nodes and inserting elements is the safe pattern.
