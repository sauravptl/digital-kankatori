import { motion, useReducedMotion } from 'framer-motion';
import { KANKOTRI_DATA } from '../data/kankotriData';
import './EventsSection.css';

function ClockIcon() {
  return (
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
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

/**
 * Gujarati timeline of wedding ceremonies grouped across February 1 and February 2, 2027.
 */
export default function EventsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const canAnimateInView = typeof IntersectionObserver !== 'undefined' && !shouldReduceMotion;

  return (
    <section
      id="events"
      className="events-section"
      aria-label={KANKOTRI_DATA.eventsHeading}
    >
      <div className="events-header">
        <span className="events-header__line" aria-hidden="true" />
        <h2 className="events-header__title">{KANKOTRI_DATA.eventsHeading}</h2>
        <span className="events-header__line" aria-hidden="true" />
      </div>

      <div className="events-days">
        {KANKOTRI_DATA.eventDays.map((day) => (
          <div key={day.date} className="event-day-block">
            <header className="event-day-banner">
              <h3 className="event-day-banner__title">{day.dayTitle}</h3>
              <span className="event-day-banner__tithi">{day.tithi}</span>
            </header>

            <div className="event-timeline">
              {day.events.map((event, index) => {
                const cardBody = (
                  <>
                    <span className="event-card__dot" aria-hidden="true" />
                    <div className="event-card__top">
                      <h4 className="event-card__title">{event.title}</h4>
                      {event.note ? (
                        <span className="event-card__badge">{event.note}</span>
                      ) : null}
                    </div>
                    <div className="event-card__meta">
                      <p className="event-card__time">
                        <ClockIcon />
                        <span>{event.time}</span>
                      </p>
                      <p className="event-card__date-label">{event.dateLabel}</p>
                    </div>
                  </>
                );

                if (canAnimateInView) {
                  return (
                    <motion.article
                      key={event.id}
                      data-event-id={event.id}
                      className="event-card"
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: index * 0.06 }}
                    >
                      {cardBody}
                    </motion.article>
                  );
                }

                return (
                  <article
                    key={event.id}
                    data-event-id={event.id}
                    className="event-card"
                  >
                    {cardBody}
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
