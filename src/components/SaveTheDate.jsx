import { motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import { downloadWeddingIcs } from '../utils/calendarIcs';
import './SaveTheDate.css';

const HEART_PATH_VARIANTS = {
  hidden: { pathLength: 0, opacity: 0.2 },
  visible: {
    pathLength: [0, 1.05, 1],
    opacity: 1,
    transition: { duration: 1.35, ease: 'easeInOut' },
  },
};

function WeddingHeartOverlay({ animateInView }) {
  const heartPath =
    'M28 45 C14 35, 6 25, 7 16 C8 8, 17 5, 24 11 C26 13, 27.5 15, 28 16.5 C28.5 15, 30 13, 32 11 C39 5, 48 8, 49 16 C50 25, 42 35, 28 45 Z';

  return (
    <svg
      className="save-date-heart-svg"
      data-testid="wedding-day-heart"
      viewBox="0 0 56 52"
      fill="none"
      aria-hidden="true"
    >
      {animateInView ? (
        <motion.path
          d={heartPath}
          stroke="#9E2A4B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={HEART_PATH_VARIANTS}
        />
      ) : (
        <path
          d={heartPath}
          stroke="#9E2A4B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/**
 * Arched parchment Save-the-Date calendar for February 2027 highlighting wedding day ૨
 * with a hand-drawn SVG heart and .ics download action.
 */
export default function SaveTheDate() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const hasIntersectionObserver = typeof IntersectionObserver !== 'undefined';
  const animateHeartInView = hasIntersectionObserver && !shouldReduceMotion;

  const { monthTitle, weddingCaption, weekdays, offset, days } =
    KANKOTRI_DATA.calendar;

  return (
    <section
      id="save-the-date"
      className="save-date-section"
      aria-label="તારીખ સાચવો"
    >
      <div className="save-date-arch">
        <div className="save-date-arch__inner">
          <img
            src="/assets/pdf/crest-monogram.png"
            alt="શુભ વિવાહ મોનોગ્રામ"
            className="save-date-crest"
          />

          <p className="save-date-kicker">તારીખ સાચવો</p>
          <h2 className="save-date-month">{monthTitle}</h2>

          <div className="save-date-weekdays" aria-hidden="false">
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
              if (!item.isWeddingDay) {
                return (
                  <div key={item.day} className="save-date-day">
                    <span className="save-date-day__num">{item.gujarati}</span>
                  </div>
                );
              }

              return animateHeartInView ? (
                <motion.div
                  key={item.day}
                  className="save-date-day save-date-day--wedding"
                  data-testid="wedding-day-cell"
                  aria-label={`શુભ લગ્ન તારીખ ${item.gujarati}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  <WeddingHeartOverlay animateInView />
                  <span className="save-date-day__num">{item.gujarati}</span>
                </motion.div>
              ) : (
                <div
                  key={item.day}
                  className="save-date-day save-date-day--wedding"
                  data-testid="wedding-day-cell"
                  aria-label={`શુભ લગ્ન તારીખ ${item.gujarati}`}
                >
                  <WeddingHeartOverlay animateInView={false} />
                  <span className="save-date-day__num">{item.gujarati}</span>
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
              width="16"
              height="16"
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
            <span>કૅલેન્ડરમાં ઉમેરો</span>
          </button>
        </div>
      </div>
    </section>
  );
}
