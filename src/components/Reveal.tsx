import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useIntroDone } from './Intro';
import { useIsoLayoutEffect } from '../lib/useIsoLayoutEffect';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds, used to stagger siblings. */
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article';
}

type Phase = 'static' | 'hidden' | 'shown';

/** One observer for every reveal on the page. */
const listeners = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | null = null;
function observe(el: Element, onEnter: () => void) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        listeners.get(e.target)?.();
        listeners.delete(e.target);
        observer?.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  listeners.set(el, onEnter);
  observer.observe(el);
  return () => {
    listeners.delete(el);
    observer?.unobserve(el);
  };
}

/**
 * One-time scroll reveal: fades in and rises 12px the first time it enters the viewport.
 * Plain CSS transitions (see [data-reveal] in index.css), no animation library.
 * The pre-rendered markup has no reveal state, so the page is fully visible without JavaScript,
 * in print and in the PDF exports. After hydration, before paint, only elements below the fold
 * (or under the boot intro) are hidden; content already on screen stays put.
 */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const introDone = useIntroDone();
  const [phase, setPhase] = useState<Phase>('static');
  const [inView, setInView] = useState(false);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const onScreen = r.top < window.innerHeight && r.bottom > 0;
    if (!onScreen || !introDone) setPhase('hidden');
    // Decided once, at mount.
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (phase !== 'hidden' || !el) return;
    return observe(el, () => setInView(true));
  }, [phase]);

  useEffect(() => {
    if (phase === 'hidden' && inView && introDone) setPhase('shown');
  }, [phase, inView, introDone]);

  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      className={className}
      data-reveal={phase === 'static' ? undefined : phase}
      style={delay ? ({ '--reveal-delay': `${Math.round(delay * 1000)}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
