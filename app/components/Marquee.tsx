import { ACCENT } from '@/lib/constants';

type Item = string | { deva?: string; arab?: string };

const items: Item[] = [
  'I bring leads, not posts',
  { deva: 'लीड्स आती हैं, पोस्ट नहीं' },
  'Meta Ads · Funnels · Reels',
  { arab: 'نتائج، ليس مجرد منشورات' },
  'Visa · Real Estate · Travel',
  'India ↔ UAE',
  'Performance over vanity',
  { deva: 'हर रुपया वसूल' },
  'ROAS > Reach',
  { arab: 'كل درهم محسوب' },
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <section
      aria-label="Tagline marquee"
      style={{
        position: 'relative',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        background: 'var(--bg-2)',
        overflow: 'hidden',
        padding: '20px 0',
      }}
    >
      <div className="marquee-track" style={{ display: 'flex', whiteSpace: 'nowrap' }}>
        {row.map((it, i) => (
          <span
            key={i}
            className="marquee-item"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 28,
              paddingRight: 28,
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: '-0.01em',
              color: 'var(--fg-2)',
            }}
          >
            {typeof it === 'string' ? (
              it
            ) : it.deva ? (
              <span className="deva" style={{ color: ACCENT }} lang="hi">
                {it.deva}
              </span>
            ) : (
              <span className="arab" style={{ color: ACCENT }} lang="ar">
                {it.arab}
              </span>
            )}
            <span
              aria-hidden="true"
              style={{ width: 6, height: 6, borderRadius: 999, background: ACCENT }}
            />
          </span>
        ))}
      </div>
    </section>
  );
}
