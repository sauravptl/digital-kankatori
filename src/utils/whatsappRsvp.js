import { KANKOTRI_DATA } from '../data/kankotriData';
import { sanitizeGuestName } from './guestPersonalization';

function normalizeIndianPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

/**
 * Build a WhatsApp wa.me RSVP/blessing link with encoded English message.
 */
export function buildWhatsAppRsvpUrl(phone, guestName = '') {
  const normalizedPhone = normalizeIndianPhone(phone);
  const cleanGuest = sanitizeGuestName(guestName);
  const senderClause = cleanGuest ? ` — ${cleanGuest}` : '';
  const message = `Jai Shree Ganesh! Warmest congratulations and blessings for ${KANKOTRI_DATA.couple.bride} & ${KANKOTRI_DATA.couple.groom}'s wedding (${KANKOTRI_DATA.couple.weddingDate}). We are delighted to confirm our presence${senderClause}.`;

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
