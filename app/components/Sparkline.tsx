import { ACCENT } from '@/lib/constants';

export default function Sparkline({ accent = ACCENT, seedOffset = 0 }: { accent?: string; seedOffset?: number }) {
  const seed = accent.charCodeAt(2) + seedOffset;
  const pts: number[] = [];
  let v = 18 + (seed % 7);
  for (let i = 0; i < 30; i++) {
    v += (Math.sin(i * 0.7 + seed) + 1.2) * 1.6 + (i / 30) * 1.4;
    pts.push(v);
  }
  const max = Math.max(...pts);
  const min = Math.min(...pts);
  const w = 100;
  const h = 60;
  const path = pts
    .map((p, i) => {
      const x = (i / (pts.length - 1)) * w;
      const y = h - ((p - min) / (max - min)) * h;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');
  const area = `${path} L${w},${h} L0,${h} Z`;
  const gradId = `sg-${seedOffset}`;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      style={{ width: '100%', height: 80 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradId})`} />
      <path
        d={path}
        stroke={accent}
        strokeWidth="1.4"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
