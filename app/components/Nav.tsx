import { WA_LINK, ACCENT } from '@/lib/constants';
import { ArrowIcon } from './icons';

export default function Nav() {
  return (
    <nav
      aria-label="Primary"
      style={{
        position: 'fixed',
        top: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '8px 8px 8px 18px',
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        border: '1px solid var(--line-2)',
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 500,
        maxWidth: 'calc(100vw - 24px)',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          paddingRight: 14,
          borderRight: '1px solid var(--line)',
        }}
      >
        <span
          className="live-dot"
          style={{
            width: 7,
            height: 7,
            borderRadius: 999,
            background: ACCENT,
            boxShadow: `0 0 10px ${ACCENT}`,
          }}
          aria-hidden="true"
        />
        <span style={{ letterSpacing: '-0.01em' }}>
          Mayank<span style={{ color: 'var(--fg-3)' }}>.</span>
        </span>
      </span>
      <span className="nav-links" style={{ display: 'inline-flex', gap: 0 }}>
        <a
          href="#services"
          style={{ padding: '6px 12px', borderRadius: 999, color: 'var(--fg-2)' }}
        >
          Services
        </a>
        <a
          href="#results"
          style={{ padding: '6px 12px', borderRadius: 999, color: 'var(--fg-2)' }}
        >
          Results
        </a>
        <a
          href="#contact"
          style={{ padding: '6px 12px', borderRadius: 999, color: 'var(--fg-2)' }}
        >
          Contact
        </a>
      </span>
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          marginLeft: 4,
          padding: '8px 14px',
          borderRadius: 999,
          background: ACCENT,
          color: '#000',
          fontWeight: 600,
          letterSpacing: '-0.01em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        WhatsApp
        <ArrowIcon />
      </a>
    </nav>
  );
}
