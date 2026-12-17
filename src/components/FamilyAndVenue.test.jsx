import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { buildWhatsAppRsvpUrl } from '../utils/whatsappRsvp';
import FamilyAndVenue from './FamilyAndVenue';

describe('FamilyAndVenue', () => {
  test('renders #venue anchor, couple-swing illustration, and all Gujarati family blocks', () => {
    render(<FamilyAndVenue />);

    const section = document.getElementById('venue');
    expect(section).toBeInTheDocument();

    const swingImg = screen.getByAltText(/દૃષ્ટિ અને ધ્રુવિન/);
    expect(swingImg).toHaveAttribute('src', '/assets/pdf/couple-swing.png');

    expect(screen.getByText(KANKOTRI_DATA.family.blessingsTitle)).toBeInTheDocument();
    for (const elder of KANKOTRI_DATA.family.blessings) {
      expect(screen.getByText(elder)).toBeInTheDocument();
    }

    expect(screen.getByText(KANKOTRI_DATA.family.snehadhinTitle)).toBeInTheDocument();
    for (const member of KANKOTRI_DATA.family.snehadhin) {
      expect(screen.getAllByText(member).length).toBeGreaterThanOrEqual(1);
    }

    expect(screen.getByText(KANKOTRI_DATA.family.nimantrakTitle)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.family.nimantrak)).toBeInTheDocument();

    expect(screen.getByText(KANKOTRI_DATA.family.swagatotsukTitle)).toBeInTheDocument();
    expect(screen.getAllByText(KANKOTRI_DATA.family.swagatotsuk).length).toBeGreaterThanOrEqual(1);
  });

  test('renders home address, venue details, Google Maps link, tel: links, and WhatsApp RSVP link', () => {
    render(<FamilyAndVenue guestName="રમેશભાઈ" />);

    for (const line of KANKOTRI_DATA.homeAddress.lines) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }

    expect(screen.getByText(KANKOTRI_DATA.venue.title)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.venue.name)).toBeInTheDocument();
    expect(screen.getByText(/કાનપુરા, મુસા કેનાલ રોડ/)).toBeInTheDocument();
    expect(screen.getByText(/દેવવીલા સામે, વ્યારા - ૩૯૪૬૫૦/)).toBeInTheDocument();

    const mapsLink = screen.getByRole('link', { name: 'નકશામાં જુઓ' });
    expect(mapsLink).toHaveAttribute('href', KANKOTRI_DATA.venue.mapsUrl);
    expect(mapsLink).toHaveAttribute('target', '_blank');

    for (const phone of KANKOTRI_DATA.phones) {
      const telLink = screen.getByRole('link', { name: new RegExp(phone) });
      expect(telLink).toHaveAttribute('href', `tel:${phone}`);
    }

    const rsvpLink = screen.getByRole('link', { name: 'વોટ્સએપ શુભેચ્છા / RSVP' });
    expect(rsvpLink).toHaveAttribute(
      'href',
      buildWhatsAppRsvpUrl(KANKOTRI_DATA.phones[0], 'રમેશભાઈ')
    );
    expect(rsvpLink).toHaveAttribute('target', '_blank');
  });
});
