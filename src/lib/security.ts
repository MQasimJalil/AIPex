
/**
 * Security utility functions for the extension.
 */

/**
 * Safely opens a URL in a new tab or window, preventing Reverse Tabnabbing
 * and blocking unsafe protocols like 'javascript:'.
 *
 * @param url The URL to open
 * @param target The target window name (default: '_blank')
 * @returns The WindowProxy object if successful, null otherwise
 */
export function safeOpen(url: string, target: string = "_blank"): Window | null {
  // Allow empty string for about:blank
  if (url === null || url === undefined) return null;

  // 1. Protocol Validation
  // Allow http, https, ftp, chrome-extension, chrome
  // Block javascript:, data:, vbscript:, etc.
  try {
    // Only validate protocol if url is not empty
    if (url.trim() !== "") {
        // We can use a regex to check for the start of the string for dangerous protocols
        const dangerousProtocolRegex = /^(javascript|data|vbscript|file):/i;
        if (dangerousProtocolRegex.test(url.trim())) {
        console.error(`[Security] Blocked unsafe URL protocol: ${url}`);
        return null;
        }
    }
  } catch (e) {
    console.error(`[Security] URL validation error:`, e);
    return null;
  }

  // 2. Prevent Reverse Tabnabbing
  // When opening a new tab, the new page can access window.opener
  // and change the location of the original page (e.g., to a phishing site).
  // We must set opener to null.

  const features = "noopener,noreferrer";

  // Note: 'noopener' in features string handles the opener = null part in modern browsers.
  // We also explicitly set it to null if we get a reference back, just to be sure for older envs (though unlikely in modern Chrome).

  const newWindow = window.open(url, target, target === "_blank" ? features : undefined);

  if (newWindow) {
    newWindow.opener = null;
  }

  return newWindow;
}
