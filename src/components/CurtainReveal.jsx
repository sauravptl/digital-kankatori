import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { assetUrl } from '../utils/assetUrl';
import './CurtainReveal.css';

function RibbonBowSvg() {
  return (
    <svg
      width="172"
      height="96"
      viewBox="0 0 172 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bowPlumMain" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9D4B83" />
          <stop offset="45%" stopColor="#6E2A55" />
          <stop offset="100%" stopColor="#3B132E" />
        </linearGradient>
        <linearGradient id="bowPlumFold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#461637" />
          <stop offset="60%" stopColor="#84396B" />
          <stop offset="100%" stopColor="#B86B9F" />
        </linearGradient>
        <linearGradient id="bowGoldTrim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E5B8" />
          <stop offset="50%" stopColor="#D3AD63" />
          <stop offset="100%" stopColor="#9D7935" />
        </linearGradient>
      </defs>
      {/* Flowing satin tails */}
      <path
        d="M78 46 C64 62, 48 78, 36 92 L58 84 C66 72, 74 58, 82 48 Z"
        fill="url(#bowPlumMain)"
        stroke="url(#bowGoldTrim)"
        strokeWidth="1.2"
      />
      <path
        d="M94 46 C108 62, 124 78, 136 92 L114 84 C106 72, 98 58, 90 48 Z"
        fill="url(#bowPlumMain)"
        stroke="url(#bowGoldTrim)"
        strokeWidth="1.2"
      />
      {/* Left satin loop + inner crease */}
      <path
        d="M84 40 C56 8, 12 4, 8 30 C4 54, 42 62, 82 44 Z"
        fill="url(#bowPlumMain)"
        stroke="url(#bowGoldTrim)"
        strokeWidth="1.4"
      />
      <path
        d="M78 41 C54 22, 24 22, 18 33 C28 45, 52 46, 78 42 Z"
        fill="url(#bowPlumFold)"
        opacity="0.78"
      />
      {/* Right satin loop + inner crease */}
      <path
        d="M88 40 C116 8, 160 4, 164 30 C168 54, 130 62, 90 44 Z"
        fill="url(#bowPlumMain)"
        stroke="url(#bowGoldTrim)"
        strokeWidth="1.4"
      />
      <path
        d="M94 41 C118 22, 148 22, 154 33 C144 45, 120 46, 94 42 Z"
        fill="url(#bowPlumFold)"
        opacity="0.78"
      />
      {/* Center ruched knot */}
      <rect
        x="73"
        y="28"
        width="26"
        height="24"
        rx="10"
        fill="url(#bowPlumFold)"
        stroke="url(#bowGoldTrim)"
        strokeWidth="1.6"
      />
      <path
        d="M78 32 C84 35, 88 35, 94 32"
        stroke="#F5E5B8"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

function PearlDrapesSvg() {
  return (
    <svg
      className="curtain-pearl-drapes"
      viewBox="0 0 430 64"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 12 Q 108 52, 215 16 Q 322 52, 430 12"
        stroke="rgba(250, 242, 232, 0.85)"
        strokeWidth="3"
        strokeDasharray="1 8"
        strokeLinecap="round"
      />
      <path
        d="M0 18 Q 108 58, 215 20 Q 322 58, 430 18"
        stroke="rgba(218, 184, 114, 0.55)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function FiligreeCharmSvg() {
  return (
    <svg
      width="44"
      height="56"
      viewBox="0 0 44 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="charmGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2CB" />
          <stop offset="50%" stopColor="#D8B162" />
          <stop offset="100%" stopColor="#9A722B" />
        </linearGradient>
        <radialGradient id="charmPearl" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FAF2E8" />
          <stop offset="100%" stopColor="#D9C3AE" />
        </radialGradient>
      </defs>
      {/* Top ring */}
      <circle cx="22" cy="5" r="3.5" stroke="url(#charmGold)" strokeWidth="1.8" />
      {/* Filigree drop */}
      <path
        d="M22 9 C30 14, 34 22, 30 30 C27 36, 22 41, 22 41 C22 41, 17 36, 14 30 C10 22, 14 14, 22 9 Z"
        fill="rgba(231, 207, 139, 0.25)"
        stroke="url(#charmGold)"
        strokeWidth="2"
      />
      <circle cx="22" cy="24" r="6.5" fill="url(#charmPearl)" stroke="url(#charmGold)" strokeWidth="1.4" />
      <circle cx="22" cy="24" r="2.6" fill="#7D295B" />
      {/* Hanging pearl drop */}
      <line x1="22" y1="41" x2="22" y2="46" stroke="url(#charmGold)" strokeWidth="1.5" />
      <circle cx="22" cy="50" r="4" fill="url(#charmPearl)" stroke="url(#charmGold)" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Determines whether a vertical drag gesture on the pearl charm crosses the open threshold.
 */
export function shouldOpenCurtainFromDrag(info) {
  if (!info) {
    return false;
  }
  return (info.offset?.y ?? 0) >= 90 || (info.velocity?.y ?? 0) > 300;
}

/**
 * Interactive lavender-silk and plum-ribbon curtain overlay that parts on pull, tap, or skip.
 */
export default function CurtainReveal({ isOpen = false, onOpen }) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isDraggingRef = useRef(false);

  if (shouldReduceMotion && isOpen) {
    return null;
  }

  const curtainTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] };

  const ribbonSlideTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.32, 0, 0.67, 0] };

  const fadeTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.4, ease: 'easeOut' };

  const triggerOpen = () => {
    if (!isOpen) {
      onOpen?.();
    }
  };

  const handleDragStart = () => {
    isDraggingRef.current = true;
  };

  const handleDragEnd = (_, info) => {
    if (shouldOpenCurtainFromDrag(info)) {
      triggerOpen();
    }
    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 0);
  };

  const handleCharmClick = () => {
    if (isDraggingRef.current) {
      return;
    }
    triggerOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen ? (
        <motion.div
          key="curtain-overlay"
          className="curtain-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: 'none',
            transition: shouldReduceMotion
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.55, delay: 0.55 },
                  pointerEvents: { duration: 0, delay: 0 },
                },
          }}
        >
          <div className="curtain-stage">
            <motion.div
              className="curtain-panel curtain-panel--left"
              aria-hidden="true"
              style={{
                backgroundImage: `url("${assetUrl('assets/generated/curtain-silk-floral.png')}")`,
              }}
              initial={{ x: 0 }}
              exit={{ x: '-102%' }}
              transition={curtainTransition}
            >
              <div className="curtain-panel__lace" />
            </motion.div>

            <motion.div
              className="curtain-panel curtain-panel--right"
              aria-hidden="true"
              style={{
                backgroundImage: `url("${assetUrl('assets/generated/curtain-silk-floral.png')}")`,
              }}
              initial={{ x: 0 }}
              exit={{ x: '102%' }}
              transition={curtainTransition}
            >
              <div className="curtain-panel__lace" />
            </motion.div>

            <motion.header
              className="curtain-header"
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -14 }}
              transition={fadeTransition}
            >
              <img
                src={assetUrl('assets/pdf/crest-monogram.png')}
                alt="Wedding monogram"
                className="curtain-crest"
              />
              <p className="curtain-kicker">{KANKOTRI_DATA.title}</p>
              <h2 className="curtain-couple">
                <span>{KANKOTRI_DATA.couple.bride}</span>
                <span className="curtain-amp">&amp;</span>
                <span>{KANKOTRI_DATA.couple.groom}</span>
              </h2>
              <p className="curtain-date">{KANKOTRI_DATA.couple.curtainDate}</p>
            </motion.header>

            <div className="curtain-ribbon-zone">
              <div className="curtain-ribbon-bands" aria-hidden="true">
                <motion.div
                  className="curtain-ribbon-half curtain-ribbon-half--left"
                  initial={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={ribbonSlideTransition}
                />
                <motion.div
                  className="curtain-ribbon-half curtain-ribbon-half--right"
                  initial={{ x: 0, opacity: 1 }}
                  exit={{ x: '100%', opacity: 0 }}
                  transition={ribbonSlideTransition}
                />
              </div>

              <motion.div
                className="curtain-drapes-wrap"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={fadeTransition}
              >
                <PearlDrapesSvg />
              </motion.div>

              <motion.button
                type="button"
                className="curtain-bow-btn"
                aria-label="Open curtain"
                onClick={triggerOpen}
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.72 }}
                transition={fadeTransition}
              >
                <RibbonBowSvg />
              </motion.button>

              <motion.div
                className="curtain-charm-track"
                initial={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                transition={fadeTransition}
              >
                <motion.button
                  type="button"
                  className="curtain-pearl-charm"
                  aria-label="Pull the pearl"
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 140 }}
                  dragElastic={0.16}
                  dragSnapToOrigin
                  whileDrag={shouldReduceMotion ? undefined : { scale: 1.07 }}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onClick={handleCharmClick}
                >
                  <FiligreeCharmSvg />
                </motion.button>
              </motion.div>

              <motion.p
                className="curtain-drag-hint"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={fadeTransition}
              >
                <span>Pull the pearl</span>
              </motion.p>
            </div>

            <motion.div
              className="curtain-footer"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={fadeTransition}
            >
              <button
                type="button"
                className="curtain-skip-btn"
                onClick={triggerOpen}
              >
                Skip
              </button>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
