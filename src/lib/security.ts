/**
 * Security utilities for AIPex
 */

/**
 * Escapes HTML special characters to prevent XSS
 * @param str The string to escape
 * @returns The escaped string
 */
export function escapeHTML(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * safely opens a URL in a new tab, preventing reverse tabnabbing
 * @param url The URL to open
 */
export function safeOpen(url: string): Window | null {
  if (url.trim().toLowerCase().startsWith('javascript:')) {
    console.error('Security: Blocked attempt to open javascript: URL');
    return null;
  }

  const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
  if (newWindow) {
    newWindow.opener = null;
  }
  return newWindow;
}
