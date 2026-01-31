## 2024-10-24 - Data URI File Extension Validation
**Vulnerability:** File downloads originating from Data URIs in `src/background.ts` blindly trusted the MIME subtype from the URI to generate the file extension.
**Learning:** Data URIs are user-controlled input. Malicious subtypes (e.g., `image/html`, `image/x-exe`) can be used to generate dangerous file extensions, bypassing assumed file type restrictions.
**Prevention:** Always validate extracted MIME types against a strict whitelist (e.g., `['png', 'jpeg', 'jpg', 'gif', 'webp']`) before using them to generate file extensions.
