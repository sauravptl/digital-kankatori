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

  test('renders English wedding header, couple names, drag hint, and skip button when closed', () => {
    render(<CurtainReveal isOpen={false} onOpen={vi.fn()} />);

    expect(screen.getByText('Wedding Invitation')).toBeInTheDocument();
    expect(screen.getByText('Drashti')).toBeInTheDocument();
    expect(screen.getByText('Dhruvin')).toBeInTheDocument();
    expect(screen.getByText('Pull the pearl')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Skip' })).toBeInTheDocument();
    expect(screen.getByAltText('Wedding monogram')).toHaveAttribute(
      'src',
      '/assets/pdf/crest-monogram.png'
    );
  });

  test('invokes onOpen when Skip button is clicked', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();

    render(<CurtainReveal isOpen={false} onOpen={onOpen} />);
    await user.click(screen.getByRole('button', { name: 'Skip' }));

    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  test('invokes onOpen when bow or pearl charm is tapped', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();

    render(<CurtainReveal isOpen={false} onOpen={onOpen} />);
    await user.click(screen.getByRole('button', { name: 'Open curtain' }));
    await user.click(screen.getByRole('button', { name: 'Pull the pearl' }));

    expect(onOpen).toHaveBeenCalledTimes(2);
  });

  test('hides curtain overlay cleanly when isOpen is true', () => {
    render(<CurtainReveal isOpen={true} onOpen={vi.fn()} />);

    expect(screen.queryByRole('dialog', { name: 'Wedding invitation curtain' })).not.toBeInTheDocument();
    expect(screen.queryByText('Pull the pearl')).not.toBeInTheDocument();
  });

  test('supports prefers-reduced-motion without trapping user behind the curtain', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    const user = userEvent.setup();
    const onOpen = vi.fn();

    const { rerender } = render(<CurtainReveal isOpen={false} onOpen={onOpen} />);

    await user.click(screen.getByRole('button', { name: 'Skip' }));
    expect(onOpen).toHaveBeenCalledTimes(1);

    rerender(<CurtainReveal isOpen={true} onOpen={onOpen} />);
    expect(screen.queryByRole('dialog', { name: 'Wedding invitation curtain' })).not.toBeInTheDocument();
  });

  test('applies pointer-events: none immediately on exit when isOpen becomes true', async () => {
    const { rerender } = render(<CurtainReveal isOpen={false} onOpen={vi.fn()} />);

    const overlay = screen.getByRole('dialog', { name: 'Wedding invitation curtain' });
    expect(overlay).not.toHaveStyle({ pointerEvents: 'none' });

    rerender(<CurtainReveal isOpen={true} onOpen={vi.fn()} />);

    await waitFor(
      () => {
        const exitingOverlay = screen.queryByRole('dialog', { name: 'Wedding invitation curtain' });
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

    expect(screen.getByText('|| Shree Ganeshay Namah ||')).toBeInTheDocument();
    expect(screen.getByText('Drashti')).toBeInTheDocument();
    expect(screen.getByText('Dhruvin')).toBeInTheDocument();
    expect(screen.getByText('February 2, 2027 • Vyara')).toBeInTheDocument();

    expect(screen.getByAltText('Lord Ganesha')).toHaveAttribute(
      'src',
      '/assets/pdf/ganesha-emblem.png'
    );
    expect(screen.getByAltText('Drashti and Dhruvin wedding mandap')).toHaveAttribute(
      'src',
      '/assets/generated/hero-mandap-couple.png'
    );
  });

  test('calls onReplayCurtain when Replay is clicked and onScrollToInvitation when CTA is clicked', async () => {
    const user = userEvent.setup();
    const onReplayCurtain = vi.fn();
    const onScrollToInvitation = vi.fn();

    render(
      <HeroSection
        onReplayCurtain={onReplayCurtain}
        onScrollToInvitation={onScrollToInvitation}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Replay' }));
    expect(onReplayCurtain).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Our Invitation' }));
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
