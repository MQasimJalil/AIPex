
/**
 * Security utilities for AIPex
 */

/**
 * Escapes HTML special characters in a string to prevent XSS.
 * @param str The string to escape
 * @returns The escaped string
 */
export function escapeHTML(str: string): string {
  return str.replace(/[&<>'"]/g,
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

/**
 * Safely opens a URL in a new tab/window, preventing Reverse Tabnabbing
 * and blocking unsafe protocols like javascript:.
 *
 * @param url The URL to open
 * @param target The target attribute (default: _blank)
 * @param features Window features string
 * @returns The Window object or null if blocked/failed
 */
export function safeOpen(url: string, target: string = '_blank', features?: string): Window | null {
  // Block javascript: URLs
  if (url.trim().toLowerCase().startsWith('javascript:')) {
    console.error('Blocked unsafe URL attempt:', url);
    return null;
  }

  const win = window.open(url, target, features);

  // Prevent reverse tabnabbing for _blank targets
  if (win && target === '_blank') {
    win.opener = null;
  }

  return win;
}
