import { useState } from 'react';
import { KANKOTRI_DATA } from '../data/kankotriData';
import './FloatingControls.css';

function MusicIcon({ isPlaying }) {
  if (isPlaying) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
      <line x1="3" y1="3" x2="21" y2="21" />
    </svg>
  );
}

function MenuIcon({ isOpen }) {
  if (isOpen) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

/**
 * Floating mobile-frame audio toggle (bottom-left) and section navigation drawer (bottom-right).
 */
export default function FloatingControls({
  isPlaying = false,
  onToggleAudio,
  onOpenLinkHelper,
  sections = KANKOTRI_DATA.sections,
}) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleLinkClick = () => {
    setIsDrawerOpen(false);
  };

  const handleOpenGuestHelper = () => {
    setIsDrawerOpen(false);
    onOpenLinkHelper?.();
  };

  return (
    <div className="floating-controls">
      <div className="floating-controls__slot">
        <button
          type="button"
          className={`floating-pill-btn${isPlaying ? ' floating-pill-btn--active' : ''}`}
          aria-label="Toggle music"
          aria-pressed={Boolean(isPlaying)}
          title={isPlaying ? 'Mute music' : 'Play music'}
          onClick={onToggleAudio}
        >
          <MusicIcon isPlaying={isPlaying} />
        </button>
      </div>

      <div className="floating-controls__slot">
        {isDrawerOpen ? (
          <nav className="floating-drawer" aria-label="Sections">
            {(sections ?? []).map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="floating-drawer__link"
                onClick={handleLinkClick}
              >
                {section.label}
              </a>
            ))}
            <div className="floating-drawer__divider" aria-hidden="true" />
            <button
              type="button"
              className="floating-drawer__action"
              onClick={handleOpenGuestHelper}
            >
              Create Guest Link
            </button>
          </nav>
        ) : null}

        <button
          type="button"
          className={`floating-pill-btn${isDrawerOpen ? ' floating-pill-btn--active' : ''}`}
          aria-label="Menu"
          aria-expanded={isDrawerOpen}
          title="Menu"
          onClick={() => setIsDrawerOpen((prev) => !prev)}
        >
          <MenuIcon isOpen={isDrawerOpen} />
        </button>
      </div>
    </div>
  );
}
