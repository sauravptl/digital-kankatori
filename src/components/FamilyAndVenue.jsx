import { KANKOTRI_DATA } from '../data/kankotriData';
import { buildWhatsAppRsvpUrl } from '../utils/whatsappRsvp';
import { assetUrl } from '../utils/assetUrl';
import './FamilyAndVenue.css';

function MapPinIcon() {
  return (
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
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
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
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

/**
 * Gujarati family blessings, hosts, home address, venue directions, tap-to-call, and WhatsApp RSVP.
 */
export default function FamilyAndVenue({ guestName = '' }) {
  const { family, homeAddress, venue, phones, couple } = KANKOTRI_DATA;
  const whatsappUrl = buildWhatsAppRsvpUrl(phones[0], guestName);

  return (
    <section
      id="venue"
      className="family-venue-section"
      aria-label={venue.title}
    >
      <div className="family-card">
        <div className="family-card__inner">
          <div className="swing-frame">
            <img
              src={assetUrl('assets/pdf/couple-swing.png')}
              alt="દૃષ્ટિ અને ધ્રુવિન હિંચકા પર"
              className="swing-frame__img"
            />
            <div className="swing-frame__fade" aria-hidden="true" />
          </div>

          <div className="family-groups">
            <div className="family-group">
              <h2 className="family-group__title">{family.blessingsTitle}</h2>
              <ul className="family-group__list">
                {family.blessings.map((name) => (
                  <li key={name} className="family-group__item">
                    {name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="family-divider" aria-hidden="true" />

            <div className="family-group">
              <h2 className="family-group__title">{family.snehadhinTitle}</h2>
              <ul className="family-group__list">
                {family.snehadhin.map((name) => (
                  <li key={name} className="family-group__item">
                    {name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="family-divider" aria-hidden="true" />

            <div className="family-split">
              <div className="family-group">
                <h2 className="family-group__title">{family.nimantrakTitle}</h2>
                <p className="family-group__single">{family.nimantrak}</p>
              </div>

              <div className="family-group">
                <h2 className="family-group__title">{family.swagatotsukTitle}</h2>
                <p className="family-group__single">{family.swagatotsuk}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="venue-card">
        <div className="venue-card__inner">
          <div className="venue-block">
            <h2 className="venue-kicker">{venue.title}</h2>
            <h3 className="venue-name">{venue.name}</h3>
            {venue.lines.slice(1).map((line) => (
              <p key={line} className="venue-address-line">
                {line}
              </p>
            ))}
          </div>

          <div className="venue-actions">
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="venue-btn venue-btn--maps"
            >
              <MapPinIcon />
              <span>નકશામાં જુઓ</span>
            </a>

            <div className="venue-phones" aria-label="સંપર્ક નંબર">
              {phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="venue-phone-pill"
                >
                  <PhoneIcon />
                  <span>{phone}</span>
                </a>
              ))}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="venue-btn venue-btn--whatsapp"
            >
              <WhatsAppIcon />
              <span>વોટ્સએપ શુભેચ્છા / RSVP</span>
            </a>
          </div>

          <div className="venue-home-box">
            <h3 className="venue-home-title">:: નિવાસ સ્થાન ::</h3>
            {homeAddress.lines.map((line) => (
              <p key={line} className="venue-address-line">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>

      <footer className="venue-footer-signoff">
        <img
          src={assetUrl('assets/pdf/crest-monogram.png')}
          alt="શુભ વિવાહ મોનોગ્રામ"
          className="venue-footer-crest"
        />
        <p className="venue-footer-couple">
          {couple.bride} &amp; {couple.groom}
        </p>
      </footer>
    </section>
  );
}
