import { useEffect, useState } from 'react';
import CurtainReveal from './components/CurtainReveal';
import EventsSection from './components/EventsSection';
import FamilyAndVenue from './components/FamilyAndVenue';
import FloatingControls from './components/FloatingControls';
import GuestLinkModal from './components/GuestLinkModal';
import HeroSection from './components/HeroSection';
import InvitationCard from './components/InvitationCard';
import SaveTheDate from './components/SaveTheDate';
import { KANKOTRI_DATA } from './data/kankotriData';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { getGuestName } from './utils/guestPersonalization';
import { assetUrl } from './utils/assetUrl';

const WEDDING_AUDIO_SRC = assetUrl('assets/audio/wedding-theme.mp3');
const WEDDING_AUDIO_METADATA = {
  title: `${KANKOTRI_DATA.couple.bride} & ${KANKOTRI_DATA.couple.groom} — Wedding Theme`,
  artist: `${KANKOTRI_DATA.couple.bride} & ${KANKOTRI_DATA.couple.groom}`,
  album: 'Wedding Invitation • Feb 2, 2027',
  artwork: [
    {
      src: assetUrl('assets/pdf/crest-monogram.png'),
      sizes: '512x512',
      type: 'image/png',
    },
  ],
};

function scrollToTop(behavior) {
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, behavior });
  }
}

/**
 * Root Digital Kankotri experience connecting curtain reveal, hero, invitation folio,
 * Save-the-Date calendar, ceremony timeline, family/venue details, and floating controls.
 */
export default function App() {
  const [isCurtainOpen, setIsCurtainOpen] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const { isPlaying, toggleAudio, startAudio } = useAudioPlayer(
    WEDDING_AUDIO_SRC,
    WEDDING_AUDIO_METADATA
  );

  useEffect(() => {
    if (typeof document === 'undefined' || isCurtainOpen) {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isCurtainOpen]);

  const guestName = getGuestName(
    typeof window !== 'undefined' ? window.location.search : ''
  );

  const handleOpenCurtain = () => {
    scrollToTop('auto');
    setIsCurtainOpen(true);
    startAudio();
  };

  const handleReplayCurtain = () => {
    scrollToTop('smooth');
    document.getElementById('hero')?.scrollIntoView?.({ behavior: 'smooth' });
    setIsCurtainOpen(false);
  };

  const handleScrollToInvitation = () => {
    document
      .getElementById('invitation')
      ?.scrollIntoView?.({ behavior: 'smooth' });
  };

  return (
    <main className="phone-shell">
      <CurtainReveal isOpen={isCurtainOpen} onOpen={handleOpenCurtain} />

      <HeroSection
        onReplayCurtain={handleReplayCurtain}
        onScrollToInvitation={handleScrollToInvitation}
      />

      <InvitationCard guestName={guestName} />

      <SaveTheDate />

      <EventsSection />

      <FamilyAndVenue guestName={guestName} />

      <FloatingControls
        isPlaying={isPlaying}
        onToggleAudio={toggleAudio}
        onOpenLinkHelper={() => setIsLinkModalOpen(true)}
        sections={KANKOTRI_DATA.sections}
      />

      <GuestLinkModal
        isOpen={isLinkModalOpen}
        onClose={() => setIsLinkModalOpen(false)}
      />
    </main>
  );
}
