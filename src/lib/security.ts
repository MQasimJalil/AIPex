/**
 * Security utilities for AIPex
 */

/**
 * Validates if a URL is safe to open.
 * Blocks javascript: protocol.
 */
export const isValidUrl = (url: string): boolean => {
  if (url === undefined || url === null) return false;
  const trimmedUrl = url.trim().toLowerCase();
  if (trimmedUrl.startsWith("javascript:")) {
    return false;
  }
  return true;
};

/**
 * Safely opens a URL in a new window/tab.
 * Prevents Reverse Tabnabbing and blocks unsafe protocols.
 *
 * @param url The URL to open
 * @param target The target attribute (e.g., "_blank")
 * @param features Window features
 * @returns The Window object of the new window, or null if blocked/failed
 */
export const safeOpen = (url: string, target?: string, features?: string): Window | null => {
  if (!isValidUrl(url)) {
    console.error("Sentinel: Blocked unsafe URL attempt", url);
    return null;
  }

  let finalFeatures = features || "";

  // Enforce noopener and noreferrer for _blank to prevent Reverse Tabnabbing
  if (target === "_blank") {
    const lowerFeatures = finalFeatures.toLowerCase();
    if (!lowerFeatures.includes("noopener")) {
      finalFeatures += (finalFeatures ? "," : "") + "noopener";
    }
    if (!lowerFeatures.includes("noreferrer")) {
      finalFeatures += (finalFeatures ? "," : "") + "noreferrer";
    }
  }

  try {
    return window.open(url, target, finalFeatures);
  } catch (error) {
    console.error("Sentinel: Failed to open URL", error);
    return null;
  }
};
