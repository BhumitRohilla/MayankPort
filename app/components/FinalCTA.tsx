import { WA_LINK, TEL_LINK, ACCENT, FG, PHONE_DISPLAY } from '@/lib/constants';
import { WhatsAppIcon } from './icons';

export default function FinalCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      style={{
        position: 'relative',
        padding: '120px 0 100px',
        borderTop: '1px solid var(--line)',
        background: 'var(--bg-2)',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${ACCENT}33 0%, transparent 60%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: 980,
          margin: '0 auto',
          padding: '0 32px',
          textAlign: 'center',
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: '0.16em',
            color: ACCENT,
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          ↓ &nbsp; LET&apos;S GO &nbsp; ↓
        </div>

        <h2
          id="cta-heading"
          style={{
            fontSize: 'clamp(48px, 7vw, 96px)',
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            fontWeight: 700,
            margin: 0,
            textWrap: 'balance' as never,
          }}
        >
          Your competitors
          <br />
          <span style={{ color: 'var(--fg-3)' }}>are running ads. </span>
          <span style={{ color: ACCENT }}>You should too.</span>
        </h2>

        <p
          style={{
            maxWidth: 560,
            margin: '32px auto 0',
            fontSize: 18,
            lineHeight: 1.5,
            color: 'var(--fg-2)',
          }}
        >
          One message. One call. One free 20-minute audit of your current funnel — usually I find
          AED 6K+ in wasted spend.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            marginTop: 36,
            flexWrap: 'wrap',
          }}
        >
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '20px 28px',
              background: ACCENT,
              color: '#000',
              borderRadius: 14,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: '-0.01em',
              boxShadow: `0 16px 50px -12px ${ACCENT}`,
            }}
          >
            <WhatsAppIcon />
            Start on WhatsApp →
          </a>
          <a
            href={TEL_LINK}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '20px 26px',
              border: '1px solid var(--line-2)',
              borderRadius: 14,
              fontSize: 18,
              fontWeight: 500,
              color: FG,
            }}
          >
            {PHONE_DISPLAY}
          </a>
        </div>

        <div
          style={{
            marginTop: 24,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 13,
            color: 'var(--fg-3)',
            padding: '10px 18px',
            border: '1px solid var(--line)',
            borderRadius: 999,
            background: 'var(--surface)',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span
              className="live-dot"
              aria-hidden="true"
              style={{ width: 6, height: 6, borderRadius: 999, background: '#22c55e' }}
            />
            Online now
          </span>
          <span style={{ color: 'var(--fg-4)' }}>·</span>
          <span>Replies in &lt; 12 mins</span>
          <span style={{ color: 'var(--fg-4)' }}>·</span>
          <span>No retainer for first 30 days</span>
        </div>
      </div>
    </section>
  );
}
