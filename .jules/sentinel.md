## 2024-05-23 - [DOM XSS in Extension Context]
**Vulnerability:** Found `document.write` used to render user-controlled content (image data) into a new tab. This could allow execution of arbitrary scripts if the image data contained malicious HTML (e.g., closing the img tag and opening a script tag).
**Learning:** `document.write` is a dangerous sink, especially when combined with string interpolation. In browser extensions, this is even more critical as it might execute in a privileged context.
**Prevention:** Always use safe DOM APIs like `document.createElement` and `element.setAttribute` or property assignment (`img.src = ...`) instead of `document.write` or `innerHTML`.
