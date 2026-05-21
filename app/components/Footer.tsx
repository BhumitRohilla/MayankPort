import { WA_LINK, TEL_LINK, EMAIL, PHONE_DISPLAY, ACCENT } from '@/lib/constants';

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <div
        className="mono"
        style={{
          fontSize: 11,
          color: 'var(--fg-4)',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
        }}
      >
        {title}
      </div>
      <ul
        style={{
          margin: '14px 0 0',
          padding: 0,
          listStyle: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          fontSize: 14,
          color: 'var(--fg-2)',
        }}
      >
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              target={it.href.startsWith('http') ? '_blank' : undefined}
              rel={it.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      className="site-footer"
      style={{ borderTop: '1px solid var(--line)', background: 'var(--bg)' }}
    >
      <div
        className="footer-grid"
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
          gap: 32,
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>
            Mayank<span style={{ color: ACCENT }}>.</span>
          </div>
          <p
            style={{
              marginTop: 10,
              fontSize: 13,
              color: 'var(--fg-3)',
              lineHeight: 1.5,
              maxWidth: 320,
            }}
          >
            Performance marketer. Meta Ads + funnels for migration, real estate &amp; travel brands
            across India and the UAE.
          </p>
          <div
            style={{ marginTop: 14, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}
          >
            <span
              className="deva"
              lang="hi"
              style={{
                fontSize: 13,
                color: 'var(--fg-3)',
                padding: '4px 10px',
                border: '1px solid var(--line)',
                borderRadius: 999,
              }}
            >
              हिंदी
            </span>
            <span
              className="arab"
              lang="ar"
              style={{
                fontSize: 13,
                color: 'var(--fg-3)',
                padding: '4px 10px',
                border: '1px solid var(--line)',
                borderRadius: 999,
              }}
            >
              العربية
            </span>
            <span
              style={{
                fontSize: 13,
                color: 'var(--fg-3)',
                padding: '4px 10px',
                border: '1px solid var(--line)',
                borderRadius: 999,
              }}
            >
              English
            </span>
          </div>
        </div>
        <FooterCol
          title="Connect"
          items={[
            { label: 'WhatsApp', href: WA_LINK },
            { label: PHONE_DISPLAY, href: TEL_LINK },
            { label: EMAIL, href: `mailto:${EMAIL}` },
          ]}
        />
        <FooterCol
          title="Services"
          items={[
            { label: 'Meta Ads', href: '#services' },
            { label: 'Lead Funnels', href: '#services' },
            { label: 'Social Growth', href: '#services' },
          ]}
        />
        <FooterCol
          title="Niches"
          items={[
            { label: 'Migration / Visa', href: '#results' },
            { label: 'Real Estate', href: '#results' },
            { label: 'Travel', href: '#results' },
          ]}
        />
      </div>
      <div
        className="mono"
        style={{
          maxWidth: 1240,
          margin: '40px auto 0',
          paddingTop: 24,
          borderTop: '1px solid var(--line)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 12,
          color: 'var(--fg-3)',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span>© {new Date().getFullYear()} Mayank · Built to convert.</span>
        <span>Dubai · Mumbai · Working hours 09:00–22:00 GST</span>
      </div>
    </footer>
  );
}
