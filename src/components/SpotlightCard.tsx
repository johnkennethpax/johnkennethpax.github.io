import { useRef, type ReactNode, type PointerEvent, type MouseEvent } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Subtle 3D tilt toward the pointer (max 2.5deg). Mouse only; off for tall cards and reduced motion. */
  tilt?: boolean;
  /** Clicking the card (outside its own links, buttons and expandable details) calls this. */
  onActivate?: () => void;
}

const MAX_TILT = 2.5; // degrees
const TILT_MAX_HEIGHT = 720; // px; taller cards would warp too much at their far edge

/**
 * Spotlight card in monochrome: a soft radial light and a 1px border beam follow the pointer.
 * Position and tilt are written to CSS variables, so moving the pointer never re-renders React.
 */
export function SpotlightCard({ children, className = '', tilt = false, onActivate }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      if (tilt && r.height <= TILT_MAX_HEIGHT) {
        el.style.setProperty('--ry', `${((x / r.width - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${((0.5 - y / r.height) * 2 * MAX_TILT).toFixed(2)}deg`);
      }
    });
  };

  const onPointerLeave = () => {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!onActivate) return;
    const t = e.target as HTMLElement;
    if (t.closest('a, button, summary, details, input, label')) return;
    if (window.getSelection()?.toString()) return; // the visitor is selecting text
    onActivate();
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={onActivate ? onClick : undefined}
      className={`spotlight-card card card-hover relative overflow-hidden ${tilt ? 'tilt-card' : ''} ${onActivate ? 'is-inspectable' : ''} ${className}`}
    >
      <div className="spot-light" aria-hidden="true" />
      <div className="spot-border" aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  );
}
