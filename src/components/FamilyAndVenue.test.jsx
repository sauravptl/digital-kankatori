import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { buildWhatsAppRsvpUrl } from '../utils/whatsappRsvp';
import FamilyAndVenue from './FamilyAndVenue';

describe('FamilyAndVenue', () => {
  test('does not render the removed family card section or couple-swing illustration', () => {
    render(<FamilyAndVenue />);

    const section = document.getElementById('venue');
    expect(section).toBeInTheDocument();
    expect(section.querySelector('.family-card')).not.toBeInTheDocument();
    expect(section.querySelector('img[src*="couple-swing"]')).not.toBeInTheDocument();
    expect(screen.queryByText(/Blessings/i)).toBeInTheDocument(); // RSVP button label
    expect(screen.queryByText(/Snehadhin/i)).not.toBeInTheDocument();
  });

  test('renders residence address, venue details, Google Maps link, tel: links, and WhatsApp RSVP link', () => {
    render(<FamilyAndVenue guestName="Rameshbhai" />);

    expect(screen.getByText(KANKOTRI_DATA.homeAddress.title)).toBeInTheDocument();
    for (const line of KANKOTRI_DATA.homeAddress.lines) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }

    expect(screen.getByText(KANKOTRI_DATA.venue.title)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.venue.name)).toBeInTheDocument();
    expect(screen.getByText(/Kanpura, Musa Canal Road/)).toBeInTheDocument();
    expect(screen.getByText(/Opposite Dev Villa, Vyara - 394650/)).toBeInTheDocument();

    const mapsLink = screen.getByRole('link', { name: 'View on Google Maps' });
    expect(mapsLink).toHaveAttribute('href', KANKOTRI_DATA.venue.mapsUrl);
    expect(mapsLink).toHaveAttribute('target', '_blank');

    for (const phone of KANKOTRI_DATA.phones) {
      const telLink = screen.getByRole('link', { name: new RegExp(phone) });
      expect(telLink).toHaveAttribute('href', `tel:${phone}`);
    }

    const rsvpLink = screen.getByRole('link', { name: 'WhatsApp Blessings / RSVP' });
    expect(rsvpLink).toHaveAttribute(
      'href',
      buildWhatsAppRsvpUrl(KANKOTRI_DATA.phones[0], 'Rameshbhai')
    );
    expect(rsvpLink).toHaveAttribute('target', '_blank');
  });
});
