import { describe, expect, test } from 'vitest';
import { getGuestName, buildGuestInviteUrl } from './guestPersonalization';

describe('getGuestName', () => {
  test('decodes URL-encoded Gujarati ?to= parameter', () => {
    expect(
      getGuestName('?to=%E0%AA%B0%E0%AA%AE%E0%AB%87%E0%AA%B6%E0%AA%AD%E0%AA%BE%E0%AA%88')
    ).toBe('રમેશભાઈ');
  });

  test('falls back to ?guest= when ?to= is absent', () => {
    expect(getGuestName('?guest=Mehta')).toBe('Mehta');
  });

  test('prefers ?to= over ?guest= when both are present', () => {
    expect(getGuestName('?to=રમેશભાઈ&guest=Mehta')).toBe('રમેશભાઈ');
  });

  test('returns empty string for empty, missing, or whitespace-only values', () => {
    expect(getGuestName('')).toBe('');
    expect(getGuestName('?to=')).toBe('');
    expect(getGuestName('?to=%20%20%20')).toBe('');
    expect(getGuestName('?guest=   ')).toBe('');
    expect(getGuestName(undefined)).toBe('');
  });

  test('strips control characters and trims surrounding whitespace', () => {
    expect(getGuestName('?to=%20%0A%0D%09રમેશભાઈ%00%1F%20')).toBe('રમેશભાઈ');
  });

  test('treats script-like strings as plain text without throwing', () => {
    const result = getGuestName('?to=%3Cscript%3Ealert(1)%3C%2Fscript%3E');
    expect(result).toBe('<script>alert(1)</script>');
  });

  test('caps oversized guest names at 60 characters', () => {
    const longName = 'અ'.repeat(85);
    const result = getGuestName(`?to=${encodeURIComponent(longName)}`);
    expect(Array.from(result).length).toBe(60);
    expect(result).toBe('અ'.repeat(60));
  });

  test('handles malformed percent-encoding gracefully without throwing', () => {
    expect(() => getGuestName('?to=%E0%AA%ZZ')).not.toThrow();
  });
});

describe('buildGuestInviteUrl', () => {
  test('encodes guest name into ?to= query parameter', () => {
    const url = buildGuestInviteUrl('https://kankotri.example', '/invite/', 'રમેશભાઈ પટેલ');
    expect(url).toBe(
      'https://kankotri.example/invite/?to=%E0%AA%B0%E0%AA%AE%E0%AB%87%E0%AA%B6%E0%AA%AD%E0%AA%BE%E0%AA%88%20%E0%AA%AA%E0%AA%9F%E0%AB%87%E0%AA%B2'
    );
  });

  test('omits ?to= parameter when guest name is blank', () => {
    expect(buildGuestInviteUrl('https://kankotri.example', '/', '   ')).toBe(
      'https://kankotri.example/'
    );
  });

  test('sanitizes and caps guest name at 60 characters when building URL', () => {
    const oversized = `  ${'ક'.repeat(70)}\n `;
    const url = buildGuestInviteUrl('https://kankotri.example', '/', oversized);
    const parsed = new URL(url);
    expect(Array.from(parsed.searchParams.get('to')).length).toBe(60);
  });
});
