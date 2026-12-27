import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { downloadWeddingIcs } from '../utils/calendarIcs';
import { assetUrl } from '../utils/assetUrl';
import './SaveTheDate.css';

const HEART_HOP_SEQUENCE = [1, 6, 13, 19, 23, 27, 15, 2];
const HEART_HOP_INTERVAL_MS = 560;

const HEART_PATH =
  'M28 45 C14 35, 6 25, 7 16 C8 8, 17 5, 24 11 C26 13, 27.5 15, 28 16.5 C28.5 15, 30 13, 32 11 C39 5, 48 8, 49 16 C50 25, 42 35, 28 45 Z';

function WeddingHeartOverlay({ animateDraw, isWeddingHeart = true }) {
  return (
    <svg
      className="save-date-heart-svg"
      data-testid={isWeddingHeart ? 'wedding-day-heart' : undefined}
      viewBox="0 0 56 52"
      fill="none"
      aria-hidden="true"
    >
      {animateDraw ? (
        <motion.path
          d={HEART_PATH}
          stroke="#4b1932"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: [0, 1.05, 1], opacity: 1 }}
          transition={{ duration: 1.55, ease: 'easeInOut' }}
        />
      ) : (
        <path
          d={HEART_PATH}
          stroke="#4b1932"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/**
 * Arched parchment Save-the-Date calendar matching the video's floral top strip,
 * overlapping plum wax seal, hopping hand-drawn heart, and .ics download action.
 */
export default function SaveTheDate() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const hasIntersectionObserver = typeof IntersectionObserver !== 'undefined';
  const animateHeartInView = hasIntersectionObserver && !shouldReduceMotion;

  const [activeHopDay, setActiveHopDay] = useState(
    KANKOTRI_DATA.calendar.weddingDay
  );
  const [hasSettled, setHasSettled] = useState(!animateHeartInView);
  const hasStartedHopRef = useRef(false);
  const hopTimersRef = useRef([]);

  useEffect(() => {
    return () => {
      hopTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      hopTimersRef.current = [];
    };
  }, []);

  const startHeartHopSequence = () => {
    if (!animateHeartInView || hasStartedHopRef.current) {
      return;
    }
    hasStartedHopRef.current = true;
    setHasSettled(false);

    HEART_HOP_SEQUENCE.forEach((dayNumber, index) => {
      const timerId = window.setTimeout(() => {
        setActiveHopDay(dayNumber);
        if (index === HEART_HOP_SEQUENCE.length - 1) {
          setHasSettled(true);
        }
      }, index * HEART_HOP_INTERVAL_MS);
      hopTimersRef.current.push(timerId);
    });
  };

  const { monthTitle, weddingCaption, weekdays, offset, days } =
    KANKOTRI_DATA.calendar;

  return (
    <section
      id="save-the-date"
      className="save-date-section"
      aria-label="Save the Date"
    >
      <p className="save-date-kicker">Save the Date</p>

      <div className="save-date-floral-banner" aria-hidden="true">
        <img
          src={assetUrl('assets/generated/card-floral-cover.png')}
          alt=""
          className="save-date-floral-banner__img"
        />
      </div>

      <div className="save-date-arch">
        <div className="save-date-seal">
          <img
            src={assetUrl('assets/pdf/crest-monogram.png')}
            alt="Wedding monogram"
            className="save-date-crest"
          />
        </div>

        <div className="save-date-arch__inner">
          <h2 className="save-date-month">{monthTitle}</h2>

          <div className="save-date-weekdays">
            {weekdays.map((weekday) => (
              <span key={weekday} className="save-date-weekday">
                {weekday}
              </span>
            ))}
          </div>

          <div
            className="save-date-days-grid"
            data-testid="calendar-days-grid"
          >
            {Array.from({ length: offset }, (_, idx) => (
              <span
                key={`offset-${idx}`}
                className="save-date-day save-date-day--empty"
                data-testid="calendar-offset-cell"
                aria-hidden="true"
              />
            ))}

            {days.map((item) => {
              const showHopHeartHere =
                animateHeartInView &&
                !hasSettled &&
                !item.isWeddingDay &&
                activeHopDay === item.day;

              if (!item.isWeddingDay) {
                return (
                  <div key={item.day} className="save-date-day">
                    {showHopHeartHere ? (
                      <motion.div
                        className="save-date-hop-wrap"
                        initial={{ scale: 0.68, opacity: 0.35 }}
                        animate={{ scale: 1, opacity: 0.92 }}
                        transition={{ duration: 0.36, ease: 'easeOut' }}
                      >
                        <WeddingHeartOverlay
                          animateDraw={false}
                          isWeddingHeart={false}
                        />
                      </motion.div>
                    ) : null}
                    <span className="save-date-day__num">{item.label}</span>
                  </div>
                );
              }

              const showWeddingHeart =
                !animateHeartInView ||
                !hasStartedHopRef.current ||
                (hasSettled && activeHopDay === item.day);

              return animateHeartInView ? (
                <motion.div
                  key={item.day}
                  className="save-date-day save-date-day--wedding"
                  data-testid="wedding-day-cell"
                  aria-label={`Wedding date February ${item.label}, 2027`}
                  viewport={{ once: true, amount: 0.25 }}
                  whileInView={{ opacity: 1 }}
                  onViewportEnter={startHeartHopSequence}
                >
                  {showWeddingHeart ? (
                    <WeddingHeartOverlay animateDraw={hasSettled} />
                  ) : null}
                  <span className="save-date-day__num">{item.label}</span>
                </motion.div>
              ) : (
                <div
                  key={item.day}
                  className="save-date-day save-date-day--wedding"
                  data-testid="wedding-day-cell"
                  aria-label={`Wedding date February ${item.label}, 2027`}
                >
                  <WeddingHeartOverlay animateDraw={false} />
                  <span className="save-date-day__num">{item.label}</span>
                </div>
              );
            })}
          </div>

          <p className="save-date-caption">{weddingCaption}</p>

          <button
            type="button"
            className="save-date-ics-btn"
            onClick={() => downloadWeddingIcs()}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Add to Calendar</span>
          </button>
        </div>
      </div>
    </section>
  );
}
