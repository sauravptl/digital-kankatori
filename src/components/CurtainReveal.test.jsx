import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test, vi } from 'vitest';

const { mockUseReducedMotion } = vi.hoisted(() => ({
  mockUseReducedMotion: vi.fn(() => false),
}));

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useReducedMotion: mockUseReducedMotion,
  };
});

import CurtainReveal, { shouldOpenCurtainFromDrag } from './CurtainReveal';
import HeroSection from './HeroSection';

describe('CurtainReveal', () => {
  afterEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
    vi.clearAllMocks();
  });

  test('renders Gujarati wedding header, couple names, drag hint, and skip button when closed', () => {
    render(<CurtainReveal isOpen={false} onOpen={vi.fn()} />);

    expect(screen.getByText('શુભ વિવાહ')).toBeInTheDocument();
    expect(screen.getByText('ચિ. દૃષ્ટિ')).toBeInTheDocument();
    expect(screen.getByText('ચિ. ધ્રુવિન')).toBeInTheDocument();
    expect(screen.getByText('મોતી ખેંચો')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'આગળ વધો' })).toBeInTheDocument();
    expect(screen.getByAltText('શુભ વિવાહ મોનોગ્રામ')).toHaveAttribute(
      'src',
      '/assets/pdf/crest-monogram.png'
    );
  });

  test('invokes onOpen when આગળ વધો skip button is clicked', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();

    render(<CurtainReveal isOpen={false} onOpen={onOpen} />);
    await user.click(screen.getByRole('button', { name: 'આગળ વધો' }));

    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  test('invokes onOpen when bow or pearl charm is tapped', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();

    render(<CurtainReveal isOpen={false} onOpen={onOpen} />);
    await user.click(screen.getByRole('button', { name: 'પડદો ખોલો' }));
    await user.click(screen.getByRole('button', { name: 'મોતી ખેંચો' }));

    expect(onOpen).toHaveBeenCalledTimes(2);
  });

  test('hides curtain overlay cleanly when isOpen is true', () => {
    render(<CurtainReveal isOpen={true} onOpen={vi.fn()} />);

    expect(screen.queryByRole('dialog', { name: 'શુભ વિવાહ પડદો' })).not.toBeInTheDocument();
    expect(screen.queryByText('મોતી ખેંચો')).not.toBeInTheDocument();
  });

  test('supports prefers-reduced-motion without trapping user behind the curtain', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    const user = userEvent.setup();
    const onOpen = vi.fn();

    const { rerender } = render(<CurtainReveal isOpen={false} onOpen={onOpen} />);

    await user.click(screen.getByRole('button', { name: 'આગળ વધો' }));
    expect(onOpen).toHaveBeenCalledTimes(1);

    rerender(<CurtainReveal isOpen={true} onOpen={onOpen} />);
    expect(screen.queryByRole('dialog', { name: 'શુભ વિવાહ પડદો' })).not.toBeInTheDocument();
  });

  test('applies pointer-events: none immediately on exit when isOpen becomes true', async () => {
    const { rerender } = render(<CurtainReveal isOpen={false} onOpen={vi.fn()} />);

    const overlay = screen.getByRole('dialog', { name: 'શુભ વિવાહ પડદો' });
    expect(overlay).not.toHaveStyle({ pointerEvents: 'none' });

    rerender(<CurtainReveal isOpen={true} onOpen={vi.fn()} />);

    await waitFor(
      () => {
        const exitingOverlay = screen.queryByRole('dialog', { name: 'શુભ વિવાહ પડદો' });
        if (exitingOverlay) {
          expect(exitingOverlay).toHaveStyle({ pointerEvents: 'none' });
        }
      },
      { timeout: 100 }
    );
  });

  test('evaluates drag threshold for opening curtain at offset >= 90 or velocity > 300', () => {
    expect(shouldOpenCurtainFromDrag({ offset: { y: 90 }, velocity: { y: 0 } })).toBe(true);
    expect(shouldOpenCurtainFromDrag({ offset: { y: 20 }, velocity: { y: 301 } })).toBe(true);
    expect(shouldOpenCurtainFromDrag({ offset: { y: 89 }, velocity: { y: 300 } })).toBe(false);
    expect(shouldOpenCurtainFromDrag(null)).toBe(false);
  });
});

describe('HeroSection', () => {
  afterEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
    vi.clearAllMocks();
  });

  test('renders invocation, couple names, wedding subtitle, and hero media with #hero anchor', () => {
    render(
      <HeroSection
        onReplayCurtain={vi.fn()}
        onScrollToInvitation={vi.fn()}
      />
    );

    const section = document.getElementById('hero');
    expect(section).toBeInTheDocument();

    expect(screen.getByText('|| શ્રી ગણેશાય નમઃ ||')).toBeInTheDocument();
    expect(screen.getByText('ચિ. દૃષ્ટિ')).toBeInTheDocument();
    expect(screen.getByText('ચિ. ધ્રુવિન')).toBeInTheDocument();
    expect(screen.getByText('તા. ૦૨-૦૨-૨૦૨૭ • વ્યારા')).toBeInTheDocument();

    expect(screen.getByAltText('શ્રી ગણેશ')).toHaveAttribute(
      'src',
      '/assets/pdf/ganesha-emblem.png'
    );
    expect(screen.getByAltText('દૃષ્ટિ અને ધ્રુવિન મંડપ')).toHaveAttribute(
      'src',
      '/assets/generated/hero-mandap-couple.png'
    );
  });

  test('calls onReplayCurtain when ફરી જુઓ is clicked and onScrollToInvitation when CTA is clicked', async () => {
    const user = userEvent.setup();
    const onReplayCurtain = vi.fn();
    const onScrollToInvitation = vi.fn();

    render(
      <HeroSection
        onReplayCurtain={onReplayCurtain}
        onScrollToInvitation={onScrollToInvitation}
      />
    );

    await user.click(screen.getByRole('button', { name: 'ફરી જુઓ' }));
    expect(onReplayCurtain).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'અમારું નિમંત્રણ' }));
    expect(onScrollToInvitation).toHaveBeenCalledTimes(1);
  });

  test('renders falling petal particles by default and disables them under prefers-reduced-motion', () => {
    mockUseReducedMotion.mockReturnValue(false);
    const { unmount } = render(
      <HeroSection onReplayCurtain={vi.fn()} onScrollToInvitation={vi.fn()} />
    );
    expect(screen.getByTestId('hero-petals')).toBeInTheDocument();
    unmount();

    mockUseReducedMotion.mockReturnValue(true);
    render(<HeroSection onReplayCurtain={vi.fn()} onScrollToInvitation={vi.fn()} />);
    expect(screen.queryByTestId('hero-petals')).not.toBeInTheDocument();
  });
});
