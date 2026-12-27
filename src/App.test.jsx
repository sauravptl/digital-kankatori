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

  test('opens curtain on Skip, starts audio, personalizes ?to=Rameshbhai, unseals invitation, and renders all sections without family card', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    window.history.replaceState({}, '', '/?to=Rameshbhai');

    const user = userEvent.setup();
    render(<App />);

    // Curtain starts closed
    expect(screen.getByRole('dialog', { name: 'Wedding invitation curtain' })).toBeInTheDocument();

    // Skip curtain and verify audio starts inside user gesture
    await user.click(screen.getByRole('button', { name: 'Skip' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Wedding invitation curtain' })).not.toBeInTheDocument();
    });
    expect(mockAudioPlay).toHaveBeenCalledTimes(1);

    // All section anchors are present in the DOM
    for (const id of ['hero', 'invitation', 'save-the-date', 'events', 'venue']) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }

    // Removed family card is not rendered
    expect(document.querySelector('.family-card')).not.toBeInTheDocument();

    // Unseal invitation card and verify personalized greeting
    await user.click(screen.getByRole('button', { name: 'Tap to Open' }));
    expect(screen.getByText('Dear Rameshbhai,')).toBeInTheDocument();

    // Verify Save-the-Date, Events, and Venue content are reachable
    expect(screen.getByText('February 2027')).toBeInTheDocument();
    expect(screen.getByText('Ganesh Sthapana & Mandap Muhurat')).toBeInTheDocument();
    expect(screen.getByText('Haldi')).toBeInTheDocument();
    expect(screen.getByText('Shree Tathastu Residency')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'WhatsApp Blessings / RSVP' })).toHaveAttribute(
      'href',
      expect.stringContaining('Rameshbhai')
    );
  });

  test('supports hero CTA scroll, curtain replay, floating audio toggle, and guest link modal', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Skip' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Wedding invitation curtain' })).not.toBeInTheDocument();
    });

    // Hero CTA scrolls smoothly to #invitation
    await user.click(screen.getByRole('button', { name: 'Our Invitation' }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });

    // Audio toggle pauses and resumes audio
    const audioBtn = screen.getByRole('button', { name: 'Toggle music' });
    await waitFor(() => {
      expect(audioBtn).toHaveAttribute('aria-pressed', 'true');
    });
    await user.click(audioBtn);
    expect(mockAudioPause).toHaveBeenCalledTimes(1);
    expect(audioBtn).toHaveAttribute('aria-pressed', 'false');

    // Open menu drawer and launch GuestLinkModal
    await user.click(screen.getByRole('button', { name: 'Menu' }));
    await user.click(screen.getByRole('button', { name: 'Create Guest Link' }));
    expect(screen.getByRole('dialog', { name: 'Create Guest Link' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog', { name: 'Create Guest Link' })).not.toBeInTheDocument();

    // Replay curtain brings back the curtain overlay
    await user.click(screen.getByRole('button', { name: 'Replay' }));
    expect(screen.getByRole('dialog', { name: 'Wedding invitation curtain' })).toBeInTheDocument();
  });

  test('locks body overflow while curtain is closed, restores it and resets scroll on open, and cleans up on unmount', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    document.body.style.overflow = 'auto';

    const user = userEvent.setup();
    const { unmount } = render(<App />);

    // Closed curtain locks document.body overflow
    expect(document.body.style.overflow).toBe('hidden');

    // Opening curtain restores previous overflow and resets scroll to top
    await user.click(screen.getByRole('button', { name: 'Skip' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Wedding invitation curtain' })).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe('auto');
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });

    // Replaying curtain re-locks overflow, and unmounting while closed restores it
    await user.click(screen.getByRole('button', { name: 'Replay' }));
    expect(document.body.style.overflow).toBe('hidden');

    unmount();
    expect(document.body.style.overflow).toBe('auto');
  });
});
