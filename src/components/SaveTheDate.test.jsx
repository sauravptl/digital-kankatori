import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const { mockUseReducedMotion, mockDownloadWeddingIcs } = vi.hoisted(() => ({
  mockUseReducedMotion: vi.fn(() => false),
  mockDownloadWeddingIcs: vi.fn(),
}));

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useReducedMotion: mockUseReducedMotion,
  };
});

vi.mock('../utils/calendarIcs', () => ({
  downloadWeddingIcs: mockDownloadWeddingIcs,
}));

import { KANKOTRI_DATA } from '../data/kankotriData';
import SaveTheDate from './SaveTheDate';

const observedTargets = [];

class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }

  observe(target) {
    observedTargets.push(target);
    this.callback([{ isIntersecting: true, target }]);
  }

  unobserve() {}

  disconnect() {}
}

describe('SaveTheDate', () => {
  beforeEach(() => {
    observedTargets.length = 0;
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  test('renders arched Save-the-Date card with #save-the-date anchor, crest monogram, month title, and Gujarati weekday headers', () => {
    render(<SaveTheDate />);

    const section = document.getElementById('save-the-date');
    expect(section).toBeInTheDocument();

    expect(screen.getByAltText('શુભ વિવાહ મોનોગ્રામ')).toHaveAttribute(
      'src',
      '/assets/pdf/crest-monogram.png'
    );
    expect(screen.getByText('ફેબ્રુઆરી ૨૦૨૭')).toBeInTheDocument();

    for (const weekday of KANKOTRI_DATA.calendar.weekdays) {
      expect(screen.getByText(weekday)).toBeInTheDocument();
    }
  });

  test('renders 28 Gujarati days with Monday start offset and animated heart around wedding day ૨', () => {
    render(<SaveTheDate />);

    const grid = screen.getByTestId('calendar-days-grid');
    const offsetCells = grid.querySelectorAll('[data-testid="calendar-offset-cell"]');
    expect(offsetCells).toHaveLength(KANKOTRI_DATA.calendar.offset);

    for (const item of KANKOTRI_DATA.calendar.days) {
      expect(screen.getByText(item.gujarati)).toBeInTheDocument();
    }

    const weddingDayCell = screen.getByTestId('wedding-day-cell');
    expect(weddingDayCell).toHaveTextContent('૨');
    expect(weddingDayCell.querySelector('[data-testid="wedding-day-heart"]')).toBeInTheDocument();

    expect(observedTargets).toContain(weddingDayCell);
    expect(observedTargets.some((el) => el.tagName?.toLowerCase() === 'path')).toBe(false);
  });

  test('renders wedding caption and calls downloadWeddingIcs when કૅલેન્ડરમાં ઉમેરો is clicked', async () => {
    const user = userEvent.setup();
    render(<SaveTheDate />);

    expect(screen.getByText('મંગળવાર, ૨ ફેબ્રુઆરી ૨૦૨૭')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /કૅલેન્ડરમાં ઉમેરો/ }));
    expect(mockDownloadWeddingIcs).toHaveBeenCalledTimes(1);
  });

  test('renders cleanly when prefers-reduced-motion is enabled and without IntersectionObserver', () => {
    mockUseReducedMotion.mockReturnValue(true);
    vi.stubGlobal('IntersectionObserver', undefined);

    render(<SaveTheDate />);

    expect(screen.getByText('ફેબ્રુઆરી ૨૦૨૭')).toBeInTheDocument();
    expect(screen.getByTestId('wedding-day-heart')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /કૅલેન્ડરમાં ઉમેરો/ })).toBeInTheDocument();
  });
});
