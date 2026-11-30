import { useEffect, useState } from 'react';
import { useIntroDone } from './Intro';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+-_';

/**
 * Monospace decode: on load, characters cycle through random glyphs and settle left to right (~0.7s).
 * Pre-rendered text is the final text; screen readers always get the real text.
 */
export function Scramble({ text, delay = 0 }: { text: string; delay?: number }) {
  const introDone = useIntroDone();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!introDone || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let last = 0;
    const start = performance.now() + delay;
    const settleAt = (i: number) => 180 + i * 22;
    const tick = (now: number) => {
      const t = now - start;
      if (t >= settleAt(text.length - 1)) {
        setShown(text);
        return;
      }
      if (t >= 0 && now - last > 45) {
        last = now;
        setShown(
          [...text]
            .map((ch, i) => (ch === ' ' || ch === '|' || ch === '/' || t >= settleAt(i) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
            .join(''),
        );
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [introDone, text, delay]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
}
