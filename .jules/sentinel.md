# Sentinel Journal

This journal documents CRITICAL security learnings and patterns discovered during security reviews.

## 2025-02-26 - Shadow DOM innerHTML Usage
**Vulnerability:** Usage of `innerHTML` in Shadow DOM (`shadowRoot.innerHTML = ...`) is a potential XSS sink if not handled carefully, similar to regular DOM.
**Learning:** While Shadow DOM provides encapsulation, it does not prevent XSS via `innerHTML` injection.
**Prevention:** Use `textContent` for text, `createElement` for structure, or a sanitizer like DOMPurify if HTML must be used.
