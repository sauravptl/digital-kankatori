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
    render(<InvitationCard guestName="રમેશભાઈ" />);

    const section = document.getElementById('invitation');
    expect(section).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /ખોલવા માટે ટૅપ કરો/ })
    ).toBeInTheDocument();
    expect(screen.getByAltText('કંકોત્રી ફૂલોનું આવરણ')).toHaveAttribute(
      'src',
      '/assets/generated/card-floral-cover.png'
    );
    expect(screen.getByAltText('શુભ વિવાહ મોનોગ્રામ')).toHaveAttribute(
      'src',
      '/assets/pdf/crest-monogram.png'
    );

    expect(screen.queryByText(KANKOTRI_DATA.invocations.mhalsha)).not.toBeInTheDocument();
    expect(screen.queryByText(/વિક્રમ સંવત ૨૦૮૩/)).not.toBeInTheDocument();
  });

  test('clicking seal reveals invocations, personalized guest greeting, poem, and Vikram Samvat 2083 invitation', async () => {
    const user = userEvent.setup();
    render(<InvitationCard guestName="રમેશભાઈ" />);

    await user.click(screen.getByRole('button', { name: /ખોલવા માટે ટૅપ કરો/ }));

    expect(screen.getByText(KANKOTRI_DATA.invocations.ganesh)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invocations.mhalsha)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invocations.mahadev)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invocations.sachidanand)).toBeInTheDocument();

    expect(screen.getByText('સ્નેહી સ્વજનશ્રી, રમેશભાઈ')).toBeInTheDocument();

    for (const line of KANKOTRI_DATA.invitation.poem) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }

    expect(screen.getByText(/વિક્રમ સંવત ૨૦૮૩/)).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invitation.muhuratParagraph)).toBeInTheDocument();
  });

  test('renders clean greeting prefix without undefined when guestName is empty or omitted', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<InvitationCard guestName="" />);

    await user.click(screen.getByRole('button', { name: /ખોલવા માટે ટૅપ કરો/ }));
    expect(screen.getByText('સ્નેહી સ્વજનશ્રી,')).toBeInTheDocument();
    expect(document.getElementById('invitation').textContent).not.toContain('undefined');
    unmount();

    render(<InvitationCard />);
    await user.click(screen.getByRole('button', { name: /ખોલવા માટે ટૅપ કરો/ }));
    expect(screen.getByText('સ્નેહી સ્વજનશ્રી,')).toBeInTheDocument();
    expect(document.getElementById('invitation').textContent).not.toContain('undefined');
  });

  test('unseals cleanly under prefers-reduced-motion', async () => {
    mockUseReducedMotion.mockReturnValue(true);
    const user = userEvent.setup();
    render(<InvitationCard guestName="રમેશભાઈ" />);

    await user.click(screen.getByRole('button', { name: /ખોલવા માટે ટૅપ કરો/ }));

    expect(screen.getByText('સ્નેહી સ્વજનશ્રી, રમેશભાઈ')).toBeInTheDocument();
    expect(screen.getByText(KANKOTRI_DATA.invitation.muhuratParagraph)).toBeInTheDocument();
  });
});
