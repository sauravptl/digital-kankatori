import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { sanitizeGuestName } from '../utils/guestPersonalization';
import './InvitationCard.css';

/**
 * Interactive unsealing invitation card revealing invocations, personalized guest greeting,
 * Gujarati poem, and Vikram Samvat 2083 wedding invitation copy.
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
        transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="invitation"
      className="invitation-section"
      aria-label="અમારું નિમંત્રણ"
    >
      <div className="invitation-section__header">
        <span className="invitation-section__line" aria-hidden="true" />
        <p className="invitation-section__kicker">અમારું નિમંત્રણ</p>
        <span className="invitation-section__line" aria-hidden="true" />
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
                src="/assets/generated/card-floral-cover.png"
                alt="કંકોત્રી ફૂલોનું આવરણ"
                className="invitation-cover__art"
              />
              <div className="invitation-cover__scrim" aria-hidden="true" />
              <div className="invitation-cover__frame" aria-hidden="true" />

              <div className="invitation-cover__content">
                <img
                  src="/assets/pdf/crest-monogram.png"
                  alt="શુભ વિવાહ મોનોગ્રામ"
                  className="invitation-cover__crest"
                />
                <p className="invitation-cover__title">{KANKOTRI_DATA.title}</p>
                <p className="invitation-cover__couple">
                  {KANKOTRI_DATA.couple.bride} &amp; {KANKOTRI_DATA.couple.groom}
                </p>

                <button
                  type="button"
                  className="invitation-seal-btn"
                  onClick={() => setIsUnsealed(true)}
                >
                  <span>ખોલવા માટે ટૅપ કરો</span>
                </button>
              </div>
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
                : { opacity: 0, rotateY: 18, scale: 0.98 }
            }
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div className="invitation-inside__inner-border">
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
                {KANKOTRI_DATA.invitation.poem.map((line) => (
                  <p key={line} className="invitation-poem__line">
                    {line}
                  </p>
                ))}
              </blockquote>

              <div className="invitation-prose">
                <p className="invitation-prose__text">
                  {KANKOTRI_DATA.invitation.brideIntro}
                </p>
                <p className="invitation-prose__text">
                  {KANKOTRI_DATA.invitation.brideParents}
                </p>

                <p className="invitation-couple-line">
                  <span className="invitation-couple-name">
                    {KANKOTRI_DATA.couple.bride}
                  </span>{' '}
                  <span className="invitation-couple-connector">
                    {KANKOTRI_DATA.couple.connector}
                  </span>
                </p>

                <p className="invitation-prose__text">
                  {KANKOTRI_DATA.invitation.groomParents}
                </p>

                <p className="invitation-couple-line">
                  <span className="invitation-couple-name">
                    {KANKOTRI_DATA.couple.groom}
                  </span>
                </p>

                <p className="invitation-muhurat">
                  {KANKOTRI_DATA.invitation.muhuratParagraph}
                </p>
              </div>
            </div>
          </motion.article>
        ) : null}
      </div>
    </section>
  );
}
