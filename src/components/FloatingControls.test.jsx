import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { KANKOTRI_DATA } from '../data/kankotriData';
import FloatingControls from './FloatingControls';
import GuestLinkModal from './GuestLinkModal';

describe('FloatingControls', () => {
  test('calls onToggleAudio when music pill button is clicked and reflects isPlaying', async () => {
    const user = userEvent.setup();
    const onToggleAudio = vi.fn();

    render(
      <FloatingControls
        isPlaying={true}
        onToggleAudio={onToggleAudio}
        onOpenLinkHelper={vi.fn()}
        sections={KANKOTRI_DATA.sections}
      />
    );

    const musicButton = screen.getByRole('button', { name: 'Toggle music' });
    expect(musicButton).toHaveAttribute('aria-pressed', 'true');

    await user.click(musicButton);
    expect(onToggleAudio).toHaveBeenCalledTimes(1);
  });

  test('reveals English section navigation links and guest link button when menu drawer is opened', async () => {
    const user = userEvent.setup();
    const onOpenLinkHelper = vi.fn();

    render(
      <FloatingControls
        isPlaying={false}
        onToggleAudio={vi.fn()}
        onOpenLinkHelper={onOpenLinkHelper}
        sections={KANKOTRI_DATA.sections}
      />
    );

    expect(screen.queryByText('Our Invitation')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Menu' }));

    expect(screen.getByRole('link', { name: 'Our Invitation' })).toHaveAttribute(
      'href',
      '#invitation'
    );
    expect(screen.getByRole('link', { name: 'Save the Date' })).toHaveAttribute(
      'href',
      '#save-the-date'
    );
    expect(screen.getByRole('link', { name: 'Wedding Ceremonies' })).toHaveAttribute(
      'href',
      '#events'
    );
    expect(screen.getByRole('link', { name: 'Venue & RSVP' })).toHaveAttribute(
      'href',
      '#venue'
    );

    const guestLinkButton = screen.getByRole('button', { name: 'Create Guest Link' });
    await user.click(guestLinkButton);

    expect(onOpenLinkHelper).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('link', { name: 'Our Invitation' })).not.toBeInTheDocument();
  });

  test('closes drawer when a section link is clicked', async () => {
    const user = userEvent.setup();

    render(
      <FloatingControls
        isPlaying={false}
        onToggleAudio={vi.fn()}
        onOpenLinkHelper={vi.fn()}
        sections={KANKOTRI_DATA.sections}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Menu' }));
    await user.click(screen.getByRole('link', { name: 'Venue & RSVP' }));

    expect(screen.queryByRole('link', { name: 'Venue & RSVP' })).not.toBeInTheDocument();
  });
});

describe('GuestLinkModal', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders nothing when isOpen is false', () => {
    render(<GuestLinkModal isOpen={false} onClose={vi.fn()} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('builds personalized ?to= link, copies to clipboard, and closes on demand', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<GuestLinkModal isOpen={true} onClose={onClose} />);

    expect(screen.getByRole('dialog', { name: 'Create Guest Link' })).toBeInTheDocument();

    const input = screen.getByLabelText('Guest Name');
    await user.type(input, 'Rameshbhai');

    const expectedUrl = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(
      'Rameshbhai'
    )}`;
    expect(screen.getByText(expectedUrl)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Copy Link' }));
    expect(writeText).toHaveBeenCalledWith(expectedUrl);
    expect(await screen.findByText('Copied!')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
