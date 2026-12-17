import { KANKOTRI_DATA } from '../data/kankotriData';

const ICS_FILENAME = 'Drashti-Dhruvin-Wedding.ics';

function escapeIcsText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Generate an RFC 5545 .ics calendar payload for the 02-02-2027 Vyara wedding (18:15-22:00 IST).
 */
export function generateWeddingIcs() {
  const summary = `${KANKOTRI_DATA.title} - ${KANKOTRI_DATA.couple.bride} અને ${KANKOTRI_DATA.couple.groom}`;
  const location = KANKOTRI_DATA.venue.full;
  const description = [
    `${KANKOTRI_DATA.couple.bride} અને ${KANKOTRI_DATA.couple.groom} ના શુભ લગ્ન`,
    'હસ્ત મેળાપ: સાંજે ૦૬:૧૫ કલાકે',
    'ભોજન સમારંભ: સાંજે ૦૭:૧૫ કલાકે',
    `${KANKOTRI_DATA.family.nimantrakTitle} ${KANKOTRI_DATA.family.nimantrak}`,
    `મો. ${KANKOTRI_DATA.phones.join(', ')}`,
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Digital Kankotri//Drashti & Dhruvin Wedding//GU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:drashti-dhruvin-wedding-20270202@digital-kankotri',
    'DTSTAMP:20270202T124500Z',
    'DTSTART:20270202T124500Z',
    'DTEND:20270202T163000Z',
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Trigger browser download of Drashti-Dhruvin-Wedding.ics.
 */
export function downloadWeddingIcs() {
  if (typeof document === 'undefined' || typeof URL?.createObjectURL !== 'function') {
    return;
  }
  const icsContent = generateWeddingIcs();
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = ICS_FILENAME;
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    globalThis.setTimeout(() => {
      URL.revokeObjectURL?.(objectUrl);
    }, 1000);
  }
}
