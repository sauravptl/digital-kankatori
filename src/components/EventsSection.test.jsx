import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { KANKOTRI_DATA } from '../data/kankotriData';
import EventsSection from './EventsSection';

describe('EventsSection', () => {
  test('renders #events anchor and Gujarati events heading', () => {
    render(<EventsSection />);

    const section = document.getElementById('events');
    expect(section).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.eventsHeading)).toBeInTheDocument();
  });

  test('renders both event days with their Gujarati day titles and tithis', () => {
    render(<EventsSection />);

    for (const day of KANKOTRI_DATA.eventDays) {
      expect(screen.getByText(day.dayTitle)).toBeInTheDocument();
      expect(screen.getByText(day.tithi)).toBeInTheDocument();
    }
  });

  test('renders all 5 events with Gujarati times and નિવાસ સ્થાને badge on Haldi', () => {
    render(<EventsSection />);

    const expectedEvents = [
      { title: 'ગણેશ સ્થાપના / મંડપ મુહુર્ત', time: 'સવારે ૭:૩૦ કલાકે' },
      { title: 'હલ્દી', time: 'સવારે ૧૧:૦૦ કલાકે' },
      { title: 'સંગીત સંધ્યા', time: 'રાત્રે ૦૯:૦૦ કલાકે' },
      { title: 'હસ્ત મેળાપ', time: 'સાંજે ૦૬:૧૫ કલાકે' },
      { title: 'ભોજન સમારંભ', time: 'સાંજે ૦૭:૧૫ કલાકે' },
    ];

    for (const item of expectedEvents) {
      expect(screen.getByText(item.title)).toBeInTheDocument();
      expect(screen.getByText(item.time)).toBeInTheDocument();
    }

    const haldiBadge = screen.getByText('નિવાસ સ્થાને');
    expect(haldiBadge).toBeInTheDocument();
    expect(haldiBadge.closest('[data-event-id="haldi"]')).toBeInTheDocument();
  });
});
