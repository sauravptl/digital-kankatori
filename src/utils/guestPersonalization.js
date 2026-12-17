const MAX_GUEST_NAME_LENGTH = 60;
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F-\u009F]/g;

/**
 * Strip control characters, trim whitespace, and cap guest name length at 60 characters.
 */
export function sanitizeGuestName(rawName) {
  if (typeof rawName !== 'string') {
    return '';
  }
  const cleaned = rawName.replace(CONTROL_CHARS_REGEX, '').trim();
  if (!cleaned) {
    return '';
  }
  return Array.from(cleaned).slice(0, MAX_GUEST_NAME_LENGTH).join('').trim();
}

/**
 * Parse and sanitize the `?to=` (or `?guest=`) query parameter as plain text.
 */
export function getGuestName(search) {
  if (typeof search !== 'string' || !search.trim()) {
    return '';
  }
  try {
    const params = new URLSearchParams(search);
    const fromTo = sanitizeGuestName(params.get('to') ?? '');
    if (fromTo) {
      return fromTo;
    }
    return sanitizeGuestName(params.get('guest') ?? '');
  } catch {
    return '';
  }
}

/**
 * Build a personalized invite URL carrying an encoded `?to=` parameter when provided.
 */
export function buildGuestInviteUrl(origin, pathname, guestName) {
  const baseUrl = new URL(pathname || '/', origin);
  baseUrl.search = '';
  const sanitized = sanitizeGuestName(guestName);
  if (!sanitized) {
    return baseUrl.toString();
  }
  return `${baseUrl.toString()}?to=${encodeURIComponent(sanitized)}`;
}
