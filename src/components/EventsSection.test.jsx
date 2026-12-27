import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { KANKOTRI_DATA } from '../data/kankotriData';
import EventsSection from './EventsSection';

describe('EventsSection', () => {
  test('renders #events anchor and English events heading', () => {
    render(<EventsSection />);

    const section = document.getElementById('events');
    expect(section).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.eventsHeading)).toBeInTheDocument();
  });

  test('renders both event days with their day titles and tithis', () => {
    render(<EventsSection />);

    for (const day of KANKOTRI_DATA.eventDays) {
      expect(screen.getByText(day.dayTitle)).toBeInTheDocument();
      expect(screen.getByText(day.tithi)).toBeInTheDocument();
    }
  });

  test('renders all 5 events with English times and At Residence badge on Haldi', () => {
    render(<EventsSection />);

    const expectedEvents = [
      { title: 'Ganesh Sthapana & Mandap Muhurat', time: '7:30 AM' },
      { title: 'Haldi', time: '11:00 AM' },
      { title: 'Sangeet Night', time: '9:00 PM' },
      { title: 'Hast Melap', time: '6:15 PM' },
      { title: 'Wedding Dinner', time: '7:15 PM' },
    ];

    for (const item of expectedEvents) {
      expect(screen.getByText(item.title)).toBeInTheDocument();
      expect(screen.getByText(item.time)).toBeInTheDocument();
    }

    const haldiBadge = screen.getByText('At Residence');
    expect(haldiBadge).toBeInTheDocument();
    expect(haldiBadge.closest('[data-event-id="haldi"]')).toBeInTheDocument();
  });
});
