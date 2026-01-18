
/**
 * Security utilities for AIPex
 */

/**
 * Safely opens a URL in a new window/tab.
 * Prevents Reverse Tabnabbing by ensuring the opener is not set.
 * Blocks unsafe protocols like javascript:.
 *
 * @param url The URL to open
 * @param target The target attribute (default: '_blank')
 * @returns The new window object or null if blocked/failed
 */
export function safeOpen(url: string, target: string = "_blank"): Window | null {
  // Allow empty string for about:blank
  if (url === "") {
    const win = window.open("", target);
    if (win) {
      win.opener = null;
    }
    return win;
  }

  // Block unsafe protocols
  // We want to allow http, https, mailto, chrome-extension, chrome
  // But definitely block javascript:
  // Using a URL parser is safer, but might fail for relative URLs or specific schemes.
  // A simple check for javascript: at the start is a good first line of defense.
  // We also should handle cases where there are spaces or control characters.

  const trimmedUrl = url.trim();

  if (/^javascript:/i.test(trimmedUrl)) {
    console.error("Security: Blocked attempt to open javascript: URL");
    return null;
  }

  // For other schemes, we generally rely on the browser, but we can be stricter if needed.
  // For now, blocking javascript: is the main concern.

  const win = window.open(url, target);

  // Prevent Reverse Tabnabbing
  if (win) {
    win.opener = null;
  }

  return win;
}
