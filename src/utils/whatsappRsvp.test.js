import { describe, expect, test } from 'vitest';
import { buildWhatsAppRsvpUrl } from './whatsappRsvp';

describe('buildWhatsAppRsvpUrl', () => {
  test('builds wa.me URL with 91 prefix, couple names, and encoded guest name', () => {
    const url = buildWhatsAppRsvpUrl('9979986637', 'રમેશભાઈ');

    expect(url.startsWith('https://wa.me/919979986637?text=')).toBe(true);
    const decodedText = decodeURIComponent(url.split('?text=')[1]);
    expect(decodedText).toContain('ચિ. દૃષ્ટિ');
    expect(decodedText).toContain('ચિ. ધ્રુવિન');
    expect(decodedText).toContain('રમેશભાઈ');
  });

  test('omits undefined and formats cleanly when guest name is missing or empty', () => {
    const urlWithoutGuest = buildWhatsAppRsvpUrl('9979986637');
    const urlEmptyGuest = buildWhatsAppRsvpUrl('9016413814', '   ');

    expect(urlWithoutGuest.startsWith('https://wa.me/919979986637?text=')).toBe(true);
    expect(urlEmptyGuest.startsWith('https://wa.me/919016413814?text=')).toBe(true);

    const decodedWithout = decodeURIComponent(urlWithoutGuest.split('?text=')[1]);
    const decodedEmpty = decodeURIComponent(urlEmptyGuest.split('?text=')[1]);

    expect(decodedWithout).not.toContain('undefined');
    expect(decodedEmpty).not.toContain('undefined');
    expect(decodedWithout).toContain('ચિ. દૃષ્ટિ');
    expect(decodedWithout).toContain('ચિ. ધ્રુવિન');
  });

  test('handles phone numbers that already include +91 or spaces', () => {
    const url = buildWhatsAppRsvpUrl('+91 99799 86637', 'મહેતા પરિવાર');
    expect(url.startsWith('https://wa.me/919979986637?text=')).toBe(true);
  });
});
