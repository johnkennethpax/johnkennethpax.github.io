import { useEffect, useRef, useState } from 'react';

const GAP = 22; // px between dots
const RADIUS = 140; // px around the cursor that lights up
const BASE_ALPHA = 0.07;
const PEAK_ALPHA = 0.32;

/**
 * Dot-matrix background on a fixed <canvas>. Dots within 140px of the cursor brighten and grow.
 * Only mounted for a mouse (hover + fine pointer) without reduced motion, so touch devices,
 * reduced-motion users, the pre-rendered HTML and the PDF exports never get it.
 */
export function DotField() {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!enabled || !canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let mx = -9999;
    let my = -9999;
    let frame = 0;
    let rgb = '9, 9, 11';

    const readColor = () => {
      const hex = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim();
      const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
      if (m) rgb = `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}`;
    };

    const draw = () => {
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      const r2 = RADIUS * RADIUS;
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const dx = x - mx;
          const dy = y - my;
          const d2 = dx * dx + dy * dy;
          // Smooth falloff: 1 at the cursor, 0 at the radius edge.
          const t = d2 < r2 ? 1 - Math.sqrt(d2) / RADIUS : 0;
          const k = t * t * (3 - 2 * t);
          ctx.fillStyle = `rgba(${rgb}, ${BASE_ALPHA + (PEAK_ALPHA - BASE_ALPHA) * k})`;
          ctx.beginPath();
          ctx.arc(x, y, 0.9 + 0.9 * k, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      schedule();
    };
    const onLeave = () => {
      mx = my = -9999;
      schedule();
    };

    readColor();
    resize();
    // Follow the LIGHT | DARK switch.
    const themeWatch = new MutationObserver(() => {
      readColor();
      schedule();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      themeWatch.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={ref} aria-hidden="true" className="dot-field no-print" />;
}
