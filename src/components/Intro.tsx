import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useIsoLayoutEffect } from '../lib/useIsoLayoutEffect';
import { AnimatePresence, motion } from 'motion/react';
import { Emblem } from './Emblem';

const KEY = 'kp-boot-shown';
const NAME = 'John Kenneth S. Paco';
const ROLE = 'Electrical Engineering';

// A noisy trace that settles into a flat hairline: the "signal lock" before the name appears.
// Deterministic so every visit draws the same line.
const TRACE = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = (i / 120) * 600;
    const env = Math.sin((i / 120) * Math.PI); // quiet at both ends, busiest in the middle
    const y = 20 - env * (Math.sin(i * 0.9) * 9 + Math.sin(i * 2.3 + 1) * 5 + Math.sin(i * 0.31) * 4);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
})();

const EASE = [0.16, 1, 0.3, 1] as const;

const IntroContext = createContext({ done: true, replay: () => {}, canPlay: false });
/** True once the boot intro has finished (or was skipped). Entrance animations wait for it. */
export const useIntroDone = () => useContext(IntroContext).done;
export const useIntro = () => useContext(IntroContext);

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function shouldPlay(): boolean {
  if (typeof window === 'undefined') return false;
  if (reducedMotion()) return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return false;
  }
}

/**
 * Opening sequence (~1.5s): a signal trace draws in and settles to a flat hairline ("lock"), the name
 * rises from behind that line, then the overlay lifts away.
 * Plays once per browser session, skips on click or Escape, and never runs with reduced motion.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  // Pre-rendered HTML never contains the overlay, so the first render must not either (hydration).
  // The <head> script hides the page (html.kp-boot) until this effect mounts the overlay before paint.
  const [willPlay] = useState(shouldPlay);
  const [playing, setPlaying] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [done, setDone] = useState(!willPlay);
  const [canPlay, setCanPlay] = useState(false);

  useIsoLayoutEffect(() => {
    if (willPlay) setPlaying(true);
    setCanPlay(!reducedMotion());
    document.documentElement.classList.remove('kp-boot');
  }, [willPlay]);

  const finish = useCallback((instant: boolean) => {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable: intro simply plays again next load */
    }
    if (instant) {
      setPlaying(false);
      setDone(true);
    } else {
      setWiping(true);
    }
  }, []);

  const replay = useCallback(() => {
    if (reducedMotion()) return;
    window.scrollTo({ top: 0 });
    setWiping(false);
    setDone(false);
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => finish(false), 1250);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && finish(true);
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [playing, finish]);

  return (
    <IntroContext.Provider value={{ done, replay, canPlay }}>
      {children}
      <AnimatePresence>
        {playing && (
          <motion.div
            key="boot"
            role="status"
            aria-label="Loading portfolio"
            onClick={() => finish(true)}
            className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-ink px-6 print:hidden"
            initial={{ y: 0 }}
            animate={wiping ? { y: '-100%' } : { y: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={() => {
              if (wiping) {
                setPlaying(false);
                setDone(true);
              }
            }}
          >
            <div className="w-full max-w-xl">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-smoke">
                <motion.span
                  className="flex items-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Emblem className="h-6 w-6" />
                  <span className="relative inline-block">
                    <motion.span
                      className="block"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.1, delay: 0.55 }}
                    >
                      Signal init
                    </motion.span>
                    <motion.span
                      className="absolute inset-0 text-fg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.1, delay: 0.6 }}
                    >
                      Signal lock
                    </motion.span>
                  </span>
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-fg"
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: [0.2, 1, 0.2, 1] }}
                  transition={{ duration: 0.6, times: [0, 0.3, 0.6, 1] }}
                />
              </div>

              <svg viewBox="0 0 600 40" preserveAspectRatio="none" className="mt-5 block h-10 w-full overflow-visible" aria-hidden="true">
                <motion.path
                  d={TRACE}
                  fill="none"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  className="stroke-fg"
                  style={{ originY: '50%' }}
                  initial={{ pathLength: 0, scaleY: 1 }}
                  animate={{ pathLength: 1, scaleY: 0.02 }}
                  transition={{
                    pathLength: { duration: 0.45, ease: 'linear' },
                    scaleY: { duration: 0.35, delay: 0.3, ease: EASE },
                  }}
                />
              </svg>

              <div className="mt-4 overflow-hidden">
                <motion.p
                  className="font-sans text-3xl font-bold tracking-tight text-fg sm:text-5xl"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.55, delay: 0.55, ease: EASE }}
                >
                  {NAME}
                </motion.p>
              </div>
              <motion.p
                className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-ash sm:text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.8 }}
              >
                {ROLE}
              </motion.p>
              <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-smoke">Click or press Esc to skip</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
