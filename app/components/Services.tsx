import { WA_LINK, ACCENT } from '@/lib/constants';
import SectionHeader from './SectionHeader';

const services = [
  {
    n: '01',
    title: 'Meta Ads',
    sub: 'Facebook + Instagram',
    desc: 'Lead-gen campaigns built around CPL, not CTR. Pixel hygiene, creative testing, scaling — handled.',
    bullets: [
      '3–5 creative tests per week',
      'Daily optimization, weekly report',
      'AED 5K–50K monthly budgets',
    ],
    tag: 'Custom quote',
  },
  {
    n: '02',
    title: 'Lead Gen Funnels',
    sub: 'Landing pages + forms',
    desc: 'High-intent landing pages wired to your CRM and WhatsApp. Built to convert cold traffic into booked calls.',
    bullets: [
      'Landing page in 5 days',
      'WhatsApp + CRM integration',
      'A/B tested copy & creative',
    ],
    tag: 'Custom quote',
  },
  {
    n: '03',
    title: 'Social Growth',
    sub: 'Reels + content strategy',
    desc: 'Reels-first content engine. We script, shoot direction, edit and post — turning followers into pipeline.',
    bullets: ['12 reels per month', 'Hooks tested with paid ads', 'Monthly creator briefs'],
    tag: 'Custom quote',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      style={{ padding: '120px 0 80px', position: 'relative' }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
        <SectionHeader
          id="services-heading"
          eyebrow="What I do"
          title={
            <>
              Three services. <span style={{ color: 'var(--fg-3)' }}>One outcome.</span>
            </>
          }
          right={
            <span className="mono" style={{ fontSize: 12, color: 'var(--fg-3)' }}>
              // 03 / SERVICES
            </span>
          }
        />

        <div
          className="services-grid"
          style={{
            marginTop: 48,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
          }}
        >
          {services.map((s) => (
            <article key={s.n} className="service-card" aria-labelledby={`svc-${s.n}`}>
              <div
                className="accent-corner"
                style={{ background: `radial-gradient(circle, ${ACCENT}40, transparent 70%)` }}
                aria-hidden="true"
              />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  className="mono"
                  style={{ color: ACCENT, fontSize: 12, letterSpacing: '0.06em' }}
                >
                  {s.n}
                </span>
                <span className="mono" style={{ color: 'var(--fg-3)', fontSize: 11 }}>
                  {s.tag}
                </span>
              </div>

              <h3
                id={`svc-${s.n}`}
                style={{
                  margin: '32px 0 4px',
                  fontSize: 32,
                  fontWeight: 600,
                  letterSpacing: '-0.03em',
                }}
              >
                {s.title}
              </h3>
              <div className="mono" style={{ color: 'var(--fg-3)', fontSize: 13 }}>
                {s.sub}
              </div>

              <p
                style={{
                  marginTop: 20,
                  fontSize: 15,
                  lineHeight: 1.55,
                  color: 'var(--fg-2)',
                  textWrap: 'pretty' as never,
                }}
              >
                {s.desc}
              </p>

              <ul
                style={{
                  marginTop: 20,
                  padding: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  fontSize: 13.5,
                  color: 'var(--fg-2)',
                }}
              >
                {s.bullets.map((b) => (
                  <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: 4,
                        background: `${ACCENT}22`,
                        color: ACCENT,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 10,
                      }}
                    >
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div
          className="bundle-banner"
          style={{
            marginTop: 16,
            padding: '22px 26px',
            border: '1px solid var(--line-2)',
            borderRadius: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            background: `linear-gradient(90deg, var(--surface), ${ACCENT}10)`,
          }}
        >
          <div>
            <div
              className="mono"
              style={{
                fontSize: 11,
                color: ACCENT,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              Recommended
            </div>
            <div
              style={{ marginTop: 6, fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}
            >
              The Lead Machine — all three, fully managed.
            </div>
            <div style={{ marginTop: 4, fontSize: 14, color: 'var(--fg-3)' }}>
              Ads + funnel + content, working as one growth engine. 30-day pilot available.
            </div>
          </div>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '14px 20px',
              borderRadius: 12,
              background: ACCENT,
              color: '#000',
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            Get a quote →
          </a>
        </div>
      </div>
    </section>
  );
}
