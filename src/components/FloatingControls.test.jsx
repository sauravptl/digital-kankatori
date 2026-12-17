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

    const musicButton = screen.getByRole('button', { name: 'સંગીત ચાલુ/બંધ કરો' });
    expect(musicButton).toHaveAttribute('aria-pressed', 'true');

    await user.click(musicButton);
    expect(onToggleAudio).toHaveBeenCalledTimes(1);
  });

  test('reveals Gujarati section navigation links and guest link button when menu drawer is opened', async () => {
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

    expect(screen.queryByText('અમારું નિમંત્રણ')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'મેનૂ' }));

    expect(screen.getByRole('link', { name: 'અમારું નિમંત્રણ' })).toHaveAttribute(
      'href',
      '#invitation'
    );
    expect(screen.getByRole('link', { name: 'તારીખ સાચવો' })).toHaveAttribute(
      'href',
      '#save-the-date'
    );
    expect(screen.getByRole('link', { name: 'માંગલિક પ્રસંગો' })).toHaveAttribute(
      'href',
      '#events'
    );
    expect(screen.getByRole('link', { name: 'શુભ સ્થળ' })).toHaveAttribute(
      'href',
      '#venue'
    );

    const guestLinkButton = screen.getByRole('button', { name: 'મહેમાન લિંક બનાવો' });
    await user.click(guestLinkButton);

    expect(onOpenLinkHelper).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('link', { name: 'અમારું નિમંત્રણ' })).not.toBeInTheDocument();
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

    await user.click(screen.getByRole('button', { name: 'મેનૂ' }));
    await user.click(screen.getByRole('link', { name: 'શુભ સ્થળ' }));

    expect(screen.queryByRole('link', { name: 'શુભ સ્થળ' })).not.toBeInTheDocument();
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

  test('builds personalized ?to= link in Gujarati, copies to clipboard, and closes on demand', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<GuestLinkModal isOpen={true} onClose={onClose} />);

    expect(screen.getByRole('dialog', { name: 'મહેમાન લિંક બનાવો' })).toBeInTheDocument();

    const input = screen.getByLabelText('મહેમાનનું નામ');
    await user.type(input, 'રમેશભાઈ');

    const expectedUrl = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(
      'રમેશભાઈ'
    )}`;
    expect(screen.getByText(expectedUrl)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'લિંક કૉપી કરો' }));
    expect(writeText).toHaveBeenCalledWith(expectedUrl);
    expect(await screen.findByText('કૉપી થઈ ગઈ!')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'બંધ કરો' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
