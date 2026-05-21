'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  /** Pre-rendered final value used for SSR and as fallback when JS is disabled. */
  finalText: string;
};

export default function Counter({
  to,
  suffix = '',
  prefix = '',
  duration = 1400,
  finalText,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  const [val, setVal] = useState<number | null>(null);

  useEffect(() => {
    if (!ref.current || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.18 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);

  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);

  if (val === null) {
    return <span ref={ref}>{finalText}</span>;
  }

  const display =
    to >= 100
      ? Math.round(val).toLocaleString('en-IN')
      : (Math.round(val * 10) / 10).toFixed(to % 1 === 0 ? 0 : 1);
  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
