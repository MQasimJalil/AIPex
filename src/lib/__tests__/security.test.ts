import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { safeOpen, isValidUrl } from '../security';

describe('security utils', () => {
  describe('isValidUrl', () => {
    it('should return true for valid URLs', () => {
      expect(isValidUrl('https://google.com')).toBe(true);
      expect(isValidUrl('http://example.com')).toBe(true);
      expect(isValidUrl('/relative/path')).toBe(true);
    });

    it('should return false for javascript: URLs', () => {
      expect(isValidUrl('javascript:alert(1)')).toBe(false);
      expect(isValidUrl('JAVASCRIPT:alert(1)')).toBe(false);
      expect(isValidUrl('  javascript:alert(1)  ')).toBe(false);
    });
  });

  describe('safeOpen', () => {
    let windowOpenSpy: any;

    beforeEach(() => {
      windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('should open valid URL', () => {
      safeOpen('https://google.com', '_blank');
      expect(windowOpenSpy).toHaveBeenCalledWith(
        'https://google.com',
        '_blank',
        expect.stringContaining('noopener')
      );
      expect(windowOpenSpy).toHaveBeenCalledWith(
        'https://google.com',
        '_blank',
        expect.stringContaining('noreferrer')
      );
    });

    it('should not open unsafe URL', () => {
      const result = safeOpen('javascript:alert(1)', '_blank');
      expect(windowOpenSpy).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });

    it('should preserve existing features', () => {
      safeOpen('https://google.com', '_blank', 'width=500');
      expect(windowOpenSpy).toHaveBeenCalledWith(
        'https://google.com',
        '_blank',
        expect.stringContaining('width=500')
      );
      expect(windowOpenSpy).toHaveBeenCalledWith(
        'https://google.com',
        '_blank',
        expect.stringContaining('noopener')
      );
    });

    it('should not add noopener/noreferrer if target is not _blank', () => {
        safeOpen('https://google.com', '_self');
        expect(windowOpenSpy).toHaveBeenCalledWith(
            'https://google.com',
            '_self',
            ''
        );
    });
  });
});
