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
 * Build a WhatsApp wa.me RSVP/blessing link with encoded Gujarati message.
 */
export function buildWhatsAppRsvpUrl(phone, guestName = '') {
  const normalizedPhone = normalizeIndianPhone(phone);
  const cleanGuest = sanitizeGuestName(guestName);
  const senderClause = cleanGuest ? ` — ${cleanGuest}` : '';
  const message = `જય શ્રી ગણેશ! ${KANKOTRI_DATA.couple.bride} અને ${KANKOTRI_DATA.couple.groom} ના શુભ લગ્ન (${KANKOTRI_DATA.couple.weddingDate}) માટે હાર્દિક શુભેચ્છાઓ અને અમારી હાજરીની પુષ્ટિ${senderClause}.`;

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
