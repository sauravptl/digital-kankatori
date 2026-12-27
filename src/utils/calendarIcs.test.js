import { afterEach, describe, expect, test, vi } from 'vitest';
import { downloadWeddingIcs, generateWeddingIcs } from './calendarIcs';

describe('generateWeddingIcs', () => {
  test('builds valid RFC 5545 VCALENDAR with UTC timestamps for 2027-02-02 18:15 IST', () => {
    const ics = generateWeddingIcs();

    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('VERSION:2.0');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('DTSTART:20270202T124500Z');
    expect(ics).toContain('DTEND:20270202T163000Z');
    expect(ics).toContain('END:VEVENT');
    expect(ics).toContain('END:VCALENDAR');
  });

  test('includes English couple names and Vyara venue with escaped commas and newlines', () => {
    const ics = generateWeddingIcs();

    expect(ics).toContain('Drashti');
    expect(ics).toContain('Dhruvin');
    expect(ics).toContain('Shree Tathastu Residency\\,');
    expect(ics).toMatch(/DESCRIPTION:.*\\n/);
    expect(ics).toContain('\r\n');
  });
});

describe('downloadWeddingIcs', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  test('triggers download of Drashti-Dhruvin-Wedding.ics via object URL and defers revokeObjectURL by 1000ms', () => {
    vi.useFakeTimers();
    const createObjectURL = vi.fn(() => 'blob:mock-ics-url');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });

    const clickSpy = vi.fn();
    const anchor = {
      href: '',
      download: '',
      click: clickSpy,
      remove: vi.fn(),
    };
    vi.spyOn(document, 'createElement').mockReturnValue(anchor);
    vi.spyOn(document.body, 'appendChild').mockImplementation(() => anchor);

    downloadWeddingIcs();

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    const blobArg = createObjectURL.mock.calls[0][0];
    expect(blobArg).toBeInstanceOf(Blob);
    expect(anchor.href).toBe('blob:mock-ics-url');
    expect(anchor.download).toBe('Drashti-Dhruvin-Wedding.ics');
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(anchor.remove).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).not.toHaveBeenCalled();

    vi.advanceTimersByTime(999);
    expect(revokeObjectURL).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(revokeObjectURL).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-ics-url');
  });

  test('removes anchor element and still schedules revokeObjectURL if click throws', () => {
    vi.useFakeTimers();
    const createObjectURL = vi.fn(() => 'blob:mock-ics-url');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });

    const clickSpy = vi.fn(() => {
      throw new Error('click failed');
    });
    const anchor = {
      href: '',
      download: '',
      click: clickSpy,
      remove: vi.fn(),
    };
    vi.spyOn(document, 'createElement').mockReturnValue(anchor);
    vi.spyOn(document.body, 'appendChild').mockImplementation(() => anchor);

    expect(() => downloadWeddingIcs()).toThrow('click failed');
    expect(anchor.remove).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1000);
    expect(revokeObjectURL).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-ics-url');
  });
});
