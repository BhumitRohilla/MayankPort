import { WA_LINK, TEL_LINK, ACCENT, FG, PHONE_DISPLAY } from '@/lib/constants';
import Counter from './Counter';
import { WhatsAppIcon, PhoneIcon } from './icons';

export default function Hero() {
  return (
    <section
      className="hero"
      style={{ position: 'relative', paddingTop: 140, paddingBottom: 80, overflow: 'hidden' }}
      aria-labelledby="hero-heading"
    >
      <div
        className="grid-bg radial-fade"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -180,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${ACCENT}55 0%, transparent 60%)`,
          filter: 'blur(20px)',
          pointerEvents: 'none',
          opacity: 0.7,
        }}
      />

      <div className="hero-inner" style={{ position: 'relative', maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 14px 6px 8px',
              border: '1px solid var(--line-2)',
              borderRadius: 999,
              fontSize: 12,
              color: 'var(--fg-2)',
              background: 'var(--surface)',
            }}
          >
            <span
              style={{
                padding: '2px 8px',
                borderRadius: 999,
                background: ACCENT,
                color: '#000',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.04em',
              }}
            >
              LIVE
            </span>
            Booking 2 clients for May · India + UAE
          </span>
        </div>

        <h1
          id="hero-heading"
          style={{
            fontSize: 'clamp(56px, 9vw, 132px)',
            lineHeight: 0.92,
            letterSpacing: '-0.04em',
            fontWeight: 700,
            margin: 0,
            textAlign: 'center',
            textWrap: 'balance' as never,
          }}
        >
          Stop wasting
          <br />
          ad spend.
          <br />
          <span style={{ color: ACCENT, position: 'relative' }}>
            Start booking calls.
            <svg
              className="hero-squiggle"
              viewBox="0 0 600 18"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: -10,
                width: '100%',
                height: 14,
              }}
            >
              <path
                d="M2 12 Q 150 2, 300 9 T 598 6"
                stroke={ACCENT}
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p
          style={{
            maxWidth: 640,
            margin: '44px auto 0',
            textAlign: 'center',
            fontSize: 19,
            lineHeight: 1.45,
            color: 'var(--fg-2)',
            textWrap: 'pretty' as never,
          }}
        >
          I&apos;m Mayank. I run Meta ads for migration agencies, real estate &amp; travel brands
          across <span style={{ color: FG }}>India</span> and the{' '}
          <span style={{ color: FG }}>UAE</span>.{' '}
          <span className="serif" style={{ color: FG, fontSize: 22 }}>
            You don&apos;t need more posts.
          </span>{' '}
          You need qualified leads landing in your inbox by Monday.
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
              padding: '18px 26px 18px 22px',
              background: ACCENT,
              color: '#000',
              borderRadius: 14,
              fontWeight: 700,
              fontSize: 17,
              letterSpacing: '-0.01em',
              boxShadow: `0 0 0 1px ${ACCENT}, 0 12px 40px -10px ${ACCENT}`,
            }}
            aria-label="Message Mayank on WhatsApp"
          >
            <WhatsAppIcon />
            Message me on WhatsApp
            <span style={{ opacity: 0.6, fontSize: 14, fontWeight: 500 }} aria-hidden="true">
              →
            </span>
          </a>
          <a
            href={TEL_LINK}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '18px 24px',
              background: 'transparent',
              color: FG,
              border: '1px solid var(--line-2)',
              borderRadius: 14,
              fontWeight: 500,
              fontSize: 17,
              letterSpacing: '-0.01em',
            }}
            aria-label={`Call Mayank at ${PHONE_DISPLAY}`}
          >
            <PhoneIcon />
            Or schedule a call
          </a>
        </div>

        <div
          className="mono"
          style={{
            marginTop: 22,
            textAlign: 'center',
            fontSize: 13,
            color: 'var(--fg-3)',
            letterSpacing: '0.02em',
          }}
        >
          {PHONE_DISPLAY} · Replies in &lt; 12 mins
        </div>

        <div
          className="hero-scoreboard"
          style={{
            position: 'relative',
            marginTop: 88,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            border: '1px solid var(--line)',
            borderRadius: 20,
            overflow: 'hidden',
            background: 'var(--surface)',
          }}
        >
          {[
            {
              k: 'Ad spend managed',
              v: <Counter to={150} suffix="K+" prefix="AED " finalText="AED 150K+" />,
              sub: 'AED 150,138.92 deployed',
            },
            {
              k: 'Leads generated',
              v: <Counter to={34651} finalText="34,651" />,
              sub: 'qualified inbound',
            },
            {
              k: 'Conversations started',
              v: <Counter to={1481} finalText="1,481" />,
              sub: '↑ 76% MoM',
            },
            {
              k: 'Monthly reach',
              v: <Counter to={890} suffix="K+" finalText="890K+" />,
              sub: 'across Meta in 28 days',
            },
          ].map((s, i) => (
            <div
              key={i}
              className="stat-tile"
              data-idx={i}
              style={{
                padding: '22px 24px',
                borderRight: i < 3 ? '1px solid var(--line)' : 'none',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  color: 'var(--fg-3)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {s.k}
              </div>
              <div
                className="stat-value"
                style={{
                  marginTop: 10,
                  fontSize: 38,
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  color: FG,
                }}
              >
                {s.v}
              </div>
              <div style={{ marginTop: 4, fontSize: 12, color: 'var(--fg-3)' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
