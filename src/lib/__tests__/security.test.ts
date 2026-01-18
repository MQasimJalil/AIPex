
import { describe, it, expect, vi, afterEach } from 'vitest';
import { safeOpen } from '../security';

describe('safeOpen', () => {
  const originalWindowOpen = window.open;

  afterEach(() => {
    window.open = originalWindowOpen;
    vi.restoreAllMocks();
  });

  it('should open a valid HTTPS URL', () => {
    const mockWindow = { opener: {} };
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(mockWindow as unknown as Window);

    const url = 'https://example.com';
    const result = safeOpen(url);

    expect(openSpy).toHaveBeenCalledWith(url, '_blank');
    expect(mockWindow.opener).toBeNull();
    expect(result).toBe(mockWindow);
  });

  it('should block javascript: URLs', () => {
    const openSpy = vi.spyOn(window, 'open');
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const url = 'javascript:alert(1)';
    const result = safeOpen(url);

    expect(openSpy).not.toHaveBeenCalled();
    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Blocked attempt to open javascript: URL'));
  });

  it('should block javascript: URLs with different casing', () => {
    const openSpy = vi.spyOn(window, 'open');

    const url = 'JavaScript:alert(1)';
    const result = safeOpen(url);

    expect(openSpy).not.toHaveBeenCalled();
    expect(result).toBeNull();
  });

  it('should allow mailto: URLs', () => {
    const mockWindow = { opener: {} };
    vi.spyOn(window, 'open').mockReturnValue(mockWindow as unknown as Window);

    const url = 'mailto:test@example.com';
    safeOpen(url);

    expect(window.open).toHaveBeenCalledWith(url, '_blank');
  });

  it('should handle empty string correctly', () => {
    const mockWindow = { opener: {} };
    vi.spyOn(window, 'open').mockReturnValue(mockWindow as unknown as Window);

    safeOpen('');

    expect(window.open).toHaveBeenCalledWith('', '_blank');
    expect(mockWindow.opener).toBeNull();
  });

  it('should accept a custom target', () => {
    const mockWindow = { opener: {} };
    vi.spyOn(window, 'open').mockReturnValue(mockWindow as unknown as Window);

    safeOpen('https://example.com', '_self');

    expect(window.open).toHaveBeenCalledWith('https://example.com', '_self');
    expect(mockWindow.opener).toBeNull();
  });
});
