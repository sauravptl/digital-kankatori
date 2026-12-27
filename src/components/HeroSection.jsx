import { motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { assetUrl } from '../utils/assetUrl';
import './HeroSection.css';

const PETAL_SPECS = [
  { id: 1, left: '8%', delay: 0, duration: 8.5, drift: 18, rotate: 45 },
  { id: 2, left: '22%', delay: 1.4, duration: 9.8, drift: -22, rotate: -60 },
  { id: 3, left: '36%', delay: 2.8, duration: 8.0, drift: 14, rotate: 90 },
  { id: 4, left: '52%', delay: 0.7, duration: 10.2, drift: -16, rotate: -40 },
  { id: 5, left: '68%', delay: 2.1, duration: 8.8, drift: 20, rotate: 75 },
  { id: 6, left: '82%', delay: 3.4, duration: 9.4, drift: -18, rotate: -85 },
  { id: 7, left: '91%', delay: 1.1, duration: 7.9, drift: -12, rotate: 55 },
];

/**
 * Full-bleed mandap couple hero scene with upper-sky Ganesha invocation, couple names,
 * replay control, and bottom invitation CTA matching the video layout.
 */
export default function HeroSection({ onReplayCurtain, onScrollToInvitation }) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section id="hero" className="hero-section" aria-label={KANKOTRI_DATA.title}>
      <img
        src={assetUrl('assets/generated/hero-mandap-couple.png')}
        alt="Drashti and Dhruvin wedding mandap"
        className="hero-section__backdrop"
      />
      <div className="hero-section__scrim" aria-hidden="true" />

      {!shouldReduceMotion ? (
        <div
          className="hero-petals"
          data-testid="hero-petals"
          aria-hidden="true"
        >
          {PETAL_SPECS.map((petal) => (
            <motion.span
              key={petal.id}
              className="hero-petal"
              style={{ left: petal.left }}
              initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
              animate={{
                y: '105vh',
                x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.3],
                rotate: [0, petal.rotate, petal.rotate * 2],
                opacity: [0, 0.82, 0.82, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      ) : null}

      <div className="hero-top">
        <div className="hero-topbar">
          <button
            type="button"
            className="hero-replay-btn"
            onClick={onReplayCurtain}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Replay</span>
          </button>
        </div>

        <img
          src={assetUrl('assets/pdf/ganesha-emblem.png')}
          alt="Lord Ganesha"
          className="hero-ganesha-emblem"
        />
        <p className="hero-invocation">{KANKOTRI_DATA.invocations.ganesh}</p>

        <h1 className="hero-names">
          <span>{KANKOTRI_DATA.couple.bride}</span>
          <span className="hero-names__amp">&amp;</span>
          <span>{KANKOTRI_DATA.couple.groom}</span>
        </h1>

        <p className="hero-subtitle">{KANKOTRI_DATA.couple.weddingSubtitle}</p>
      </div>

      <div className="hero-bottom">
        <button
          type="button"
          className="hero-cta-btn"
          onClick={onScrollToInvitation}
        >
          <span>Our Invitation</span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
