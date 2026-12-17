export default function App() {
  return (
    <main className="phone-shell">
      <section
        style={{
          minHeight: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1.5rem',
          textAlign: 'center',
          gap: '0.75rem',
        }}
      >
        <p
          className="font-serif-gu"
          style={{
            margin: 0,
            fontSize: '0.95rem',
            color: 'var(--maroon-ink)',
            letterSpacing: '0.04em',
          }}
        >
          || શ્રી ગણેશાય નમઃ ||
        </p>
        <h1
          className="font-serif-gu"
          style={{
            margin: 0,
            fontSize: '2rem',
            fontWeight: 700,
            color: 'var(--olive-ink)',
            lineHeight: 1.35,
          }}
        >
          <span>ચિ. દૃષ્ટિ</span>
          <span
            style={{
              display: 'block',
              fontSize: '1.25rem',
              color: 'var(--gold-antique)',
              margin: '0.25rem 0',
            }}
          >
            &amp;
          </span>
          <span>ચિ. ધ્રુવિન</span>
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: '0.95rem',
            color: 'var(--plum-satin)',
          }}
        >
          તા. ૦૨-૦૨-૨૦૨૭ • વ્યારા
        </p>
      </section>
    </main>
  );
}
