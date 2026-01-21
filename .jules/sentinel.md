# Sentinel's Journal

## 2025-02-23 - DOM-Based XSS in Text Highlighting
**Vulnerability:** Found `innerHTML` being used to highlight text in `src/mcp-servers/page-content.ts`. User-controlled text on a webpage could contain HTML tags that would be executed when highlighted by the extension.
**Learning:** Even when processing text from the DOM (`textContent`), converting it to a string, manipulating it (highlighting), and putting it back via `innerHTML` is dangerous because the original text might contain HTML characters that become executable markup.
**Prevention:** Always use `DocumentFragment`, `createElement`, and `createTextNode` for text manipulation. Avoid `innerHTML` unless absolutely necessary and with strict sanitization (which was not present here).
