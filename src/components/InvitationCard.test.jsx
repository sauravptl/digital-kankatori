import { render, screen } from '@testing-library/react';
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

import { KANKOTRI_DATA } from '../data/kankotriData';
import InvitationCard from './InvitationCard';

describe('InvitationCard', () => {
  afterEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
    vi.clearAllMocks();
  });

  test('initially shows sealed cover with floral artwork, crest seal, and tap button without exposing inside copy', () => {
    render(<InvitationCard guestName="Rameshbhai" />);

    const section = document.getElementById('invitation');
    expect(section).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /Tap to Open/ })
    ).toBeInTheDocument();
    expect(screen.getByAltText('Floral wedding invitation cover')).toHaveAttribute(
      'src',
      '/assets/generated/card-floral-cover.png'
    );
    expect(screen.getByAltText('Wedding monogram')).toHaveAttribute(
      'src',
      '/assets/pdf/crest-monogram.png'
    );

    expect(screen.queryByText(KANKOTRI_DATA.invocations.mhalsha)).not.toBeInTheDocument();
    expect(screen.queryByText(/Vikram Samvat 2083/)).not.toBeInTheDocument();
  });

  test('clicking seal reveals invocations, personalized guest greeting, poem, and Vikram Samvat 2083 invitation', async () => {
    const user = userEvent.setup();
    render(<InvitationCard guestName="Rameshbhai" />);

    await user.click(screen.getByRole('button', { name: /Tap to Open/ }));

    expect(screen.getByText(KANKOTRI_DATA.invocations.ganesh)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invocations.mhalsha)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invocations.mahadev)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invocations.sachidanand)).toBeInTheDocument();

    expect(screen.getByText('Dear Rameshbhai,')).toBeInTheDocument();

    for (const line of KANKOTRI_DATA.invitation.poem) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }

    expect(screen.getByText(/Vikram Samvat 2083/)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invitation.muhuratParagraph)).toBeInTheDocument();
  });

  test('renders clean greeting prefix without undefined when guestName is empty or omitted', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<InvitationCard guestName="" />);

    await user.click(screen.getByRole('button', { name: /Tap to Open/ }));
    expect(screen.getByText('Dear Family & Friends,')).toBeInTheDocument();
    expect(document.getElementById('invitation').textContent).not.toContain('undefined');
    unmount();

    render(<InvitationCard />);
    await user.click(screen.getByRole('button', { name: /Tap to Open/ }));
    expect(screen.getByText('Dear Family & Friends,')).toBeInTheDocument();
    expect(document.getElementById('invitation').textContent).not.toContain('undefined');
  });

  test('unseals cleanly under prefers-reduced-motion', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    const user = userEvent.setup();
    render(<InvitationCard guestName="Rameshbhai" />);

    await user.click(screen.getByRole('button', { name: /Tap to Open/ }));

    expect(screen.getByText('Dear Rameshbhai,')).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invitation.muhuratParagraph)).toBeInTheDocument();
  });
});
