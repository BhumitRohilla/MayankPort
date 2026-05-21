import { ACCENT, FG } from '@/lib/constants';
import SectionHeader from './SectionHeader';
import Sparkline from './Sparkline';

type Stat = { k: string; v: string; color?: string };
type Tag = { en?: string; deva?: string; arab?: string };
type Case = {
  vertical: string;
  tag: Tag;
  brand: string;
  headline: string;
  stats: Stat[];
  quote: string;
  author: string;
};

const cases: Case[] = [
  {
    vertical: 'Work Visa / Migration',
    tag: { en: 'Visa', arab: 'تأشيرة' },
    brand: 'Italy work-visa consultancy',
    headline: '1,481 inbound conversations in 28 days.',
    stats: [
      { k: 'Conversations', v: '↑ 76%', color: ACCENT },
      { k: 'New contacts', v: '1,358' },
      { k: 'Reach', v: '890K' },
    ],
    quote:
      'Mayank rebuilt our entire funnel and creative in 10 days. We stopped paying for tyre-kickers.',
    author: 'Founder · Migration firm, Dubai',
  },
  {
    vertical: 'Real Estate',
    tag: { en: 'Property', arab: 'عقارات' },
    brand: 'Off-plan developer · UAE',
    headline: 'AED 540K in pipeline from one campaign.',
    stats: [
      { k: 'Qualified site visits', v: '189' },
      { k: 'Closed units', v: '11' },
      { k: 'ROAS (90d)', v: '8.4×', color: ACCENT },
    ],
    quote:
      "First month our broker team was overwhelmed. That's a problem we'll happily take.",
    author: 'Sales Director · Off-plan, Dubai',
  },
  {
    vertical: 'Travel',
    tag: { en: 'Travel', deva: 'यात्रा' },
    brand: 'Inbound luxury operator · India',
    headline: 'Refilled the funnel after iOS 14 wrecked it.',
    stats: [
      { k: 'Leads / month', v: '1,400+' },
      { k: 'Cost per booking', v: '↓ 54%', color: ACCENT },
      { k: 'New segments unlocked', v: '3' },
    ],
    quote:
      "We'd written off Meta entirely. Mayank made it our #1 channel again, profitably.",
    author: 'Marketing Lead · Luxury travel, Mumbai',
  },
];

function CaseRow({ c, idx }: { c: Case; idx: number }) {
  return (
    <article
      className="reveal case-row"
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.1fr)',
        gap: 0,
        border: '1px solid var(--line)',
        borderRadius: 22,
        overflow: 'hidden',
        background: 'var(--bg-2)',
        animationDelay: `${idx * 0.08}s`,
      }}
    >
      <div
        className="case-meta"
        style={{
          padding: '32px 36px',
          borderRight: '1px solid var(--line)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: 280,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: 12, color: 'var(--fg-3)' }}>
              CASE {String(idx).padStart(2, '0')}
            </span>
            <span
              aria-hidden="true"
              style={{ width: 4, height: 4, borderRadius: 999, background: 'var(--fg-4)' }}
            />
            <span style={{ fontSize: 12, color: 'var(--fg-2)' }}>{c.vertical}</span>
            <span
              style={{
                padding: '3px 8px',
                borderRadius: 999,
                background: `${ACCENT}1a`,
                color: ACCENT,
                fontSize: 11,
                letterSpacing: '0.04em',
              }}
            >
              {c.tag.deva ? (
                <span className="deva" lang="hi">
                  {c.tag.deva}
                </span>
              ) : c.tag.arab ? (
                <span className="arab" lang="ar">
                  {c.tag.arab}
                </span>
              ) : (
                c.tag.en
              )}
            </span>
          </div>

          <h3
            style={{
              margin: '20px 0 10px',
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              textWrap: 'balance' as never,
            }}
          >
            {c.headline}
          </h3>
          <div style={{ fontSize: 13, color: 'var(--fg-3)' }}>{c.brand}</div>
        </div>

        <blockquote
          className="case-quote"
          style={{
            margin: '20px 0 0',
            padding: '14px 16px',
            background: 'var(--surface)',
            borderLeft: `2px solid ${ACCENT}`,
            borderRadius: '0 10px 10px 0',
            fontSize: 14,
            lineHeight: 1.5,
            color: 'var(--fg-2)',
          }}
        >
          <span className="serif" style={{ fontSize: 22, color: ACCENT, marginRight: 4 }}>
            &ldquo;
          </span>
          {c.quote}
          <footer
            className="mono"
            style={{ marginTop: 6, fontSize: 12, color: 'var(--fg-3)' }}
          >
            — {c.author}
          </footer>
        </blockquote>
      </div>

      <div
        className="case-stats-wrap"
        style={{ padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 16 }}
      >
        <div
          className="mono"
          style={{
            fontSize: 11,
            color: 'var(--fg-3)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          // OUTCOMES
        </div>
        <div
          className="case-stats"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}
        >
          {c.stats.map((s) => (
            <div
              key={s.k}
              style={{
                padding: '18px 16px',
                border: '1px solid var(--line)',
                borderRadius: 14,
                background: 'var(--bg-3)',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: 'var(--fg-3)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {s.k}
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                  color: s.color || FG,
                }}
              >
                {s.v}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 4,
            flex: 1,
            minHeight: 120,
            border: '1px solid var(--line)',
            borderRadius: 14,
            background: 'var(--surface)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Sparkline seedOffset={idx} />
          <div
            className="mono"
            style={{ position: 'absolute', top: 14, left: 16, fontSize: 11, color: 'var(--fg-3)' }}
          >
            <span style={{ color: FG }}>Leads/day</span> · last 30 days ·{' '}
            <span style={{ color: ACCENT }}>↑</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Results() {
  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      style={{
        padding: '100px 0 100px',
        borderTop: '1px solid var(--line)',
        background: 'var(--bg)',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
        <SectionHeader
          id="results-heading"
          eyebrow="Receipts"
          title={
            <>
              The work speaks.{' '}
              <span className="serif" style={{ color: ACCENT }}>
                loudly.
              </span>
            </>
          }
          right={
            <div
              className="mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 12,
                color: 'var(--fg-3)',
              }}
            >
              <span
                className="live-dot"
                aria-hidden="true"
                style={{ width: 8, height: 8, borderRadius: 999, background: '#22c55e' }}
              />
              ALL FIGURES VERIFIABLE ON CALL
            </div>
          }
        />

        <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cases.map((c, i) => (
            <CaseRow key={i} c={c} idx={i + 1} />
          ))}
        </div>

        <div
          className="trust-strip"
          style={{
            marginTop: 60,
            padding: '28px 32px',
            border: '1px solid var(--line)',
            borderRadius: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div
            className="mono"
            style={{
              fontSize: 11,
              color: 'var(--fg-3)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Trusted by founders in
          </div>
          <div
            className="trust-cities"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              flexWrap: 'wrap',
              flex: 1,
              justifyContent: 'center',
            }}
          >
            {['Dubai', 'Mumbai', 'Bengaluru', 'Abu Dhabi', 'Delhi NCR', 'Sharjah'].map((c) => (
              <span
                key={c}
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  color: 'var(--fg-2)',
                  letterSpacing: '-0.01em',
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
