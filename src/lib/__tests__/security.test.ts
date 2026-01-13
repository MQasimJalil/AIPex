import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { safeOpen } from '../security';

describe('safeOpen', () => {
  // Mock window.open
  const mockOpen = vi.fn();
  const mockClose = vi.fn();

  beforeEach(() => {
    // Setup window mock
    vi.stubGlobal('window', {
      open: mockOpen,
      close: mockClose,
    });

    // Reset mocks
    mockOpen.mockReset();
    mockOpen.mockReturnValue({
      opener: {}, // Simulate opener being present initially
      close: mockClose,
    });

    // Mock console.error to keep output clean during expected errors
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    // vi.unstubGlobal is available in recent Vitest, but let's use the object cleanup instead if needed
    // or just rely on restoreAllMocks if we used spies.
    // However, since we used stubGlobal, we should un-stub it.
    // If unstubGlobal is missing (version mismatch?), we can set it to undefined or rely on the next test setup.
    // Let's try just skipping unstubGlobal if it causes issues, or check the version.
    // For now, I'll comment it out as stubGlobal should be enough if we reset in beforeEach.
    // vi.unstubGlobal('window');
  });

  it('should open http urls with noopener and return window object', () => {
    const url = "http://example.com";
    const win = safeOpen(url);

    expect(mockOpen).toHaveBeenCalledWith(url, "_blank", expect.stringContaining("noopener"));
    expect(mockOpen).toHaveBeenCalledWith(url, "_blank", expect.stringContaining("noreferrer"));
    expect(win).toBeDefined();
    expect(win?.opener).toBeNull();
  });

  it('should open https urls with noopener', () => {
    const url = "https://google.com";
    const win = safeOpen(url);

    expect(mockOpen).toHaveBeenCalledWith(url, "_blank", expect.stringContaining("noopener"));
    expect(win).toBeDefined();
    expect(win?.opener).toBeNull();
  });

  it('should block javascript: URLs', () => {
    const url = "javascript:alert(1)";
    const win = safeOpen(url);

    expect(mockOpen).not.toHaveBeenCalled();
    expect(win).toBeNull();
  });

  it('should block data: URLs', () => {
    const url = "data:text/html,<b>Hi</b>";
    const win = safeOpen(url);

    expect(mockOpen).not.toHaveBeenCalled();
    expect(win).toBeNull();
  });

  it('should allow empty URLs (about:blank)', () => {
    const url = "";
    const win = safeOpen(url);

    expect(mockOpen).toHaveBeenCalledWith(url, "_blank", expect.stringContaining("noopener"));
    expect(win).toBeDefined();
    expect(win?.opener).toBeNull();
  });

  it('should allow chrome-extension: URLs', () => {
    const url = "chrome-extension://abcd/index.html";
    const win = safeOpen(url);

    expect(mockOpen).toHaveBeenCalledWith(url, "_blank", expect.stringContaining("noopener"));
    expect(win).toBeDefined();
  });

  it('should be case insensitive for blocking protocols', () => {
    const url = "JaVaScRiPt:alert(1)";
    const win = safeOpen(url);

    expect(mockOpen).not.toHaveBeenCalled();
    expect(win).toBeNull();
  });

  it('should handle whitespace in blocked protocols', () => {
    const url = "  javascript:alert(1)  ";
    const win = safeOpen(url);

    expect(mockOpen).not.toHaveBeenCalled();
    expect(win).toBeNull();
  });
});
