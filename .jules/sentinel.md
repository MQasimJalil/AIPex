## 2026-01-29 - Arbitrary File Download via Data URI
**Vulnerability:** The `downloadImageInBackground` function extracted file extensions from Data URIs without validation, allowing malicious files (e.g., executables) to be downloaded with unsafe extensions if the MIME type was spoofed (e.g., `image/exe`).
**Learning:** Browser extensions with `downloads` permission must strictly validate filenames and extensions, especially when generating them from user-controlled or AI-generated content (like Data URIs). Trusting the input MIME type for extension generation is dangerous.
**Prevention:** Always whitelist allowed MIME types and enforce the corresponding file extension in the filename generation logic.
