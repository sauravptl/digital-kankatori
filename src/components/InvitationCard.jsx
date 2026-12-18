import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { sanitizeGuestName } from '../utils/guestPersonalization';
import { assetUrl } from '../utils/assetUrl';
import './InvitationCard.css';

function CornerFloralAccent({ className }) {
  return (
    <svg
      className={className}
      width="56"
      height="56"
      viewBox="0 0 68 68"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 58 C12 36, 28 16, 56 10"
        stroke="rgba(164, 118, 128, 0.55)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="8" fill="#E9B8C8" opacity="0.82" />
      <circle cx="18" cy="18" r="4" fill="#D48CA6" opacity="0.85" />
      <circle cx="32" cy="13" r="5.5" fill="#DFC7E8" opacity="0.85" />
      <circle cx="13" cy="33" r="5.5" fill="#DFC7E8" opacity="0.85" />
      <ellipse cx="44" cy="11" rx="4" ry="2.2" transform="rotate(-18 44 11)" fill="#A8B896" opacity="0.8" />
      <ellipse cx="11" cy="45" rx="2.2" ry="4" transform="rotate(-12 11 45)" fill="#A8B896" opacity="0.8" />
    </svg>
  );
}

/**
 * Interactive unsealing invitation card matching the video's satin-wrapped lavender floral cover
 * that opens into a compact, two-column blush-cream parchment folio without jumping taller.
 */
export default function InvitationCard({ guestName = '' }) {
  const [isUnsealed, setIsUnsealed] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const cleanGuestName = sanitizeGuestName(guestName);
  const greetingLine = cleanGuestName
    ? `${KANKOTRI_DATA.invitation.greetingPrefix} ${cleanGuestName}`
    : KANKOTRI_DATA.invitation.greetingPrefix;

  const coverExit = shouldReduceMotion
    ? { opacity: 0, transition: { duration: 0 } }
    : {
        rotateY: -96,
        opacity: 0,
        pointerEvents: 'none',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 3,
        transition: { duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="invitation"
      className="invitation-section"
      aria-label="અમારું નિમંત્રણ"
    >
      <div className="invitation-section__header">
        <p className="invitation-section__kicker">અમારું નિમંત્રણ</p>
      </div>

      <div className="invitation-folio-stage">
        <AnimatePresence initial={false}>
          {!isUnsealed ? (
            <motion.div
              key="invitation-cover"
              className="invitation-cover"
              style={{ transformOrigin: 'left center' }}
              initial={false}
              exit={coverExit}
            >
              <img
                src={assetUrl('assets/generated/card-floral-cover.png')}
                alt="કંકોત્રી ફૂલોનું આવરણ"
                className="invitation-cover__art"
              />
              <div className="invitation-cover__frame" aria-hidden="true" />

              <motion.div
                className="invitation-cover__ribbon"
                aria-hidden="true"
                initial={{ x: 0, opacity: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { x: '-105%', opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }
                }
              />

              <button
                type="button"
                className="invitation-seal-btn"
                aria-label="ખોલવા માટે ટૅપ કરો"
                onClick={() => setIsUnsealed(true)}
              >
                <span className="invitation-seal-btn__crest-ring">
                  <img
                    src={assetUrl('assets/pdf/crest-monogram.png')}
                    alt="શુભ વિવાહ મોનોગ્રામ"
                    className="invitation-cover__crest"
                  />
                </span>
                <span className="invitation-seal-btn__hint">ખોલવા માટે ટૅપ કરો</span>
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {isUnsealed ? (
          <motion.article
            key="invitation-inside"
            className="invitation-inside"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, rotateY: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div className="invitation-inside__inner-border">
              <CornerFloralAccent className="invitation-corner invitation-corner--tl" />
              <CornerFloralAccent className="invitation-corner invitation-corner--tr" />

              <div className="invitation-invocations">
                <p className="invitation-invocation-primary">
                  {KANKOTRI_DATA.invocations.ganesh}
                </p>
                <div className="invitation-invocation-grid">
                  <span>{KANKOTRI_DATA.invocations.mhalsha}</span>
                  <span>{KANKOTRI_DATA.invocations.mahadev}</span>
                  <span>{KANKOTRI_DATA.invocations.sachidanand}</span>
                </div>
              </div>

              <div className="invitation-divider" aria-hidden="true" />

              <p className="invitation-greeting">{greetingLine}</p>

              <blockquote className="invitation-poem">
                {KANKOTRI_DATA.invitation.poem.map((line, index) => (
                  <p key={`${index}-${line.slice(0, 8)}`} className="invitation-poem__line">
                    {line}
                  </p>
                ))}
              </blockquote>

              <p className="invitation-prose__intro">
                {KANKOTRI_DATA.invitation.brideIntro}
              </p>

              <div className="invitation-couple-grid">
                <div className="invitation-couple-col">
                  <p className="invitation-couple-name">
                    {KANKOTRI_DATA.couple.bride}
                  </p>
                  <p className="invitation-prose__parents">
                    {KANKOTRI_DATA.invitation.brideParents}
                  </p>
                </div>

                <span className="invitation-couple-connector" aria-label={KANKOTRI_DATA.couple.connector}>
                  &amp;
                </span>

                <div className="invitation-couple-col">
                  <p className="invitation-couple-name">
                    {KANKOTRI_DATA.couple.groom}
                  </p>
                  <p className="invitation-prose__parents">
                    {KANKOTRI_DATA.invitation.groomParents}
                  </p>
                </div>
              </div>

              <div className="invitation-divider" aria-hidden="true" />

              <p className="invitation-muhurat">
                {KANKOTRI_DATA.invitation.muhuratParagraph}
              </p>
            </div>
          </motion.article>
        ) : null}
      </div>
    </section>
  );
}
