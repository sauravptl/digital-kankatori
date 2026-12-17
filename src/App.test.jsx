import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const { mockAudioPlay, mockAudioPause, mockUseReducedMotion } = vi.hoisted(() => ({
  mockAudioPlay: vi.fn(() => Promise.resolve()),
  mockAudioPause: vi.fn(),
  mockUseReducedMotion: vi.fn(() => false),
}));

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useReducedMotion: mockUseReducedMotion,
  };
});

import App from './App';

describe('App', () => {
  const originalScrollTo = window.scrollTo;
  const originalScrollIntoView = Element.prototype.scrollIntoView;

  beforeEach(() => {
    vi.clearAllMocks();
    window.history.replaceState({}, '', '/');
    document.body.style.overflow = '';
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();

    class MockAudio {
      constructor(src) {
        this.src = src;
        this.loop = false;
        this.volume = 1;
      }

      play() {
        return mockAudioPlay();
      }

      pause() {
        return mockAudioPause();
      }
    }

    vi.stubGlobal('Audio', MockAudio);
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
    document.body.style.overflow = '';
    window.scrollTo = originalScrollTo;
    Element.prototype.scrollIntoView = originalScrollIntoView;
    mockUseReducedMotion.mockReturnValue(false);
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  test('opens curtain on આગળ વધો, starts audio, personalizes ?to=રમેશભાઈ, unseals invitation, and renders all sections', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    window.history.replaceState({}, '', '/?to=%E0%AA%B0%E0%AA%AE%E0%AB%87%E0%AA%B6%E0%AA%AD%E0%AA%BE%E0%AA%88');

    const user = userEvent.setup();
    render(<App />);

    // Curtain starts closed
    expect(screen.getByRole('dialog', { name: 'શુભ વિવાહ પડદો' })).toBeInTheDocument();

    // Skip curtain and verify audio starts inside user gesture
    await user.click(screen.getByRole('button', { name: 'આગળ વધો' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'શુભ વિવાહ પડદો' })).not.toBeInTheDocument();
    });
    expect(mockAudioPlay).toHaveBeenCalledTimes(1);

    // All section anchors are present in the DOM
    for (const id of ['hero', 'invitation', 'save-the-date', 'events', 'venue']) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }

    // Unseal invitation card and verify personalized greeting
    await user.click(screen.getByRole('button', { name: 'ખોલવા માટે ટૅપ કરો' }));
    expect(screen.getByText('સ્નેહી સ્વજનશ્રી, રમેશભાઈ')).toBeInTheDocument();

    // Verify Save-the-Date, Events, and Family/Venue content are reachable
    expect(screen.getByText('ફેબ્રુઆરી ૨૦૨૭')).toBeInTheDocument();
    expect(screen.getByText('ગણેશ સ્થાપના / મંડપ મુહુર્ત')).toBeInTheDocument();
    expect(screen.getByText('હલ્દી')).toBeInTheDocument();
    expect(screen.getByText('શ્રી તથાસ્તુ રેસિડેન્સી')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'વોટ્સએપ શુભેચ્છા / RSVP' })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('રમેશભાઈ'))
    );
  });

  test('supports hero CTA scroll, curtain replay, floating audio toggle, and guest link modal', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'આગળ વધો' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'શુભ વિવાહ પડદો' })).not.toBeInTheDocument();
    });

    // Hero CTA scrolls smoothly to #invitation
    await user.click(screen.getByRole('button', { name: 'અમારું નિમંત્રણ' }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });

    // Audio toggle pauses and resumes audio
    const audioBtn = screen.getByRole('button', { name: 'સંગીત ચાલુ/બંધ કરો' });
    await waitFor(() => {
      expect(audioBtn).toHaveAttribute('aria-pressed', 'true');
    });
    await user.click(audioBtn);
    expect(mockAudioPause).toHaveBeenCalledTimes(1);
    expect(audioBtn).toHaveAttribute('aria-pressed', 'false');

    // Open menu drawer and launch GuestLinkModal
    await user.click(screen.getByRole('button', { name: 'મેનૂ' }));
    await user.click(screen.getByRole('button', { name: 'મહેમાન લિંક બનાવો' }));
    expect(screen.getByRole('dialog', { name: 'મહેમાન લિંક બનાવો' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'બંધ કરો' }));
    expect(screen.queryByRole('dialog', { name: 'મહેમાન લિંક બનાવો' })).not.toBeInTheDocument();

    // Replay curtain brings back the curtain overlay
    await user.click(screen.getByRole('button', { name: 'ફરી જુઓ' }));
    expect(screen.getByRole('dialog', { name: 'શુભ વિવાહ પડદો' })).toBeInTheDocument();
  });

  test('locks body overflow while curtain is closed, restores it and resets scroll on open, and cleans up on unmount', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    document.body.style.overflow = 'auto';

    const user = userEvent.setup();
    const { unmount } = render(<App />);

    // Closed curtain locks document.body overflow
    expect(document.body.style.overflow).toBe('hidden');

    // Opening curtain restores previous overflow and resets scroll to top
    await user.click(screen.getByRole('button', { name: 'આગળ વધો' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'શુભ વિવાહ પડદો' })).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe('auto');
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });

    // Replaying curtain re-locks overflow, and unmounting while closed restores it
    await user.click(screen.getByRole('button', { name: 'ફરી જુઓ' }));
    expect(document.body.style.overflow).toBe('hidden');

    unmount();
    expect(document.body.style.overflow).toBe('auto');
  });
});
