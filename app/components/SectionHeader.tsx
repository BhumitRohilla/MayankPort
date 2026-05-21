import { ACCENT } from '@/lib/constants';
import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  right?: ReactNode;
  id?: string;
};

export default function SectionHeader({ eyebrow, title, right, id }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 24,
        flexWrap: 'wrap',
      }}
    >
      <div>
        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: '0.12em',
            color: ACCENT,
            textTransform: 'uppercase',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            aria-hidden="true"
            style={{ width: 6, height: 6, borderRadius: 999, background: ACCENT }}
          />
          {eyebrow}
        </div>
        <h2
          id={id}
          style={{
            margin: '14px 0 0',
            fontSize: 'clamp(40px, 5vw, 64px)',
            fontWeight: 600,
            letterSpacing: '-0.035em',
            lineHeight: 1.02,
            textWrap: 'balance' as never,
            maxWidth: 820,
          }}
        >
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}
