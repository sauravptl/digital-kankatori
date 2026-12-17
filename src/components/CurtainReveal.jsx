import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import './CurtainReveal.css';

function RibbonBowSvg() {
  return (
    <svg
      width="136"
      height="72"
      viewBox="0 0 136 72"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bowPlumGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#803c72" />
          <stop offset="55%" stopColor="#5D2A52" />
          <stop offset="100%" stopColor="#3D1835" />
        </linearGradient>
        <linearGradient id="bowGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E7CF8B" />
          <stop offset="100%" stopColor="#C8A252" />
        </linearGradient>
      </defs>
      {/* Left bow loop */}
      <path
        d="M66 36 C46 12, 16 10, 12 28 C8 46, 36 52, 66 38 Z"
        fill="url(#bowPlumGrad)"
        stroke="url(#bowGoldGrad)"
        strokeWidth="2"
      />
      {/* Right bow loop */}
      <path
        d="M70 36 C90 12, 120 10, 124 28 C128 46, 100 52, 70 38 Z"
        fill="url(#bowPlumGrad)"
        stroke="url(#bowGoldGrad)"
        strokeWidth="2"
      />
      {/* Ribbon tails */}
      <path
        d="M62 40 L44 68 L56 64 L66 44 Z"
        fill="url(#bowPlumGrad)"
        stroke="url(#bowGoldGrad)"
        strokeWidth="1.5"
      />
      <path
        d="M74 40 L92 68 L80 64 L70 44 Z"
        fill="url(#bowPlumGrad)"
        stroke="url(#bowGoldGrad)"
        strokeWidth="1.5"
      />
      {/* Center satin knot */}
      <rect
        x="58"
        y="26"
        width="20"
        height="20"
        rx="8"
        fill="url(#bowPlumGrad)"
        stroke="url(#bowGoldGrad)"
        strokeWidth="2"
      />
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
    : { duration: 0.82, ease: [0.22, 1, 0.36, 1] };

  const fadeTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: 'easeOut' };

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
          aria-label="શુભ વિવાહ પડદો"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: 'none',
            transition: shouldReduceMotion
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.65, delay: 0.25 },
                  pointerEvents: { duration: 0, delay: 0 },
                },
          }}
        >
          <div className="curtain-stage">
            <motion.div
              className="curtain-panel curtain-panel--left"
              aria-hidden="true"
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={curtainTransition}
            >
              <div className="curtain-panel__lace" />
            </motion.div>

            <motion.div
              className="curtain-panel curtain-panel--right"
              aria-hidden="true"
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={curtainTransition}
            >
              <div className="curtain-panel__lace" />
            </motion.div>

            <motion.header
              className="curtain-header"
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -16 }}
              transition={fadeTransition}
            >
              <img
                src="/assets/pdf/crest-monogram.png"
                alt="શુભ વિવાહ મોનોગ્રામ"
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

            <motion.div
              className="curtain-ribbon-zone"
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
              transition={fadeTransition}
            >
              <div className="curtain-ribbon-band" aria-hidden="true" />

              <button
                type="button"
                className="curtain-bow-btn"
                aria-label="પડદો ખોલો"
                onClick={triggerOpen}
              >
                <RibbonBowSvg />
              </button>

              <div className="curtain-charm-track">
                <div className="curtain-charm-cord" aria-hidden="true" />
                <motion.button
                  type="button"
                  className="curtain-pearl-charm"
                  aria-label="મોતી ખેંચો"
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 140 }}
                  dragElastic={0.16}
                  dragSnapToOrigin
                  whileDrag={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onClick={handleCharmClick}
                >
                  <span className="curtain-pearl-charm__jewel" aria-hidden="true" />
                </motion.button>
              </div>

              <p className="curtain-drag-hint">
                <span>મોતી ખેંચો</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              </p>
            </motion.div>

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
                આગળ વધો
              </button>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
