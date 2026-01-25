## 2025-02-20 - DOM-based XSS in Text Highlighting
**Vulnerability:** Found `wrapper.innerHTML = highlightedText` in `page-content.ts` where `highlightedText` was constructed by string replacing parts of user-controlled text content. This allowed execution of HTML tags embedded in the text.
**Learning:** String manipulation of text content followed by `innerHTML` assignment is a critical anti-pattern, even if the source was originally safe text (e.g. from `textContent`). The context switch from Text to HTML re-enables the attack vector.
**Prevention:** Use `DocumentFragment` to build the new DOM structure. Use `document.createTextNode()` for text parts and `document.createElement()` for wrapper elements. Never serialize text to HTML string for the purpose of DOM manipulation.
