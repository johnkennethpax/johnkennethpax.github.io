import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, FileDown, X } from 'lucide-react';
import { coursework, profile, thesis } from '../data/profile';

/** Which project the inspector shows. Content comes only from profile.ts, the same data as the cards. */
export type InspectTarget = { kind: 'thesis' } | { kind: 'coursework'; index: number };

const InspectorContext = createContext<(t: InspectTarget) => void>(() => {});
export const useInspector = () => useContext(InspectorContext);

/**
 * Project inspector: a native <dialog> (focus trap, Escape to close and focus return come from the
 * browser). Centered modal on wide screens, bottom drawer on phones. Styles live in index.css (.inspector).
 */
export function InspectorProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<InspectTarget | null>(null);

  const open = useCallback((t: InspectTarget) => setTarget(t), []);
  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const d = ref.current;
    if (target && d && !d.open) d.showModal();
  }, [target]);

  return (
    <InspectorContext.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        className="inspector no-print"
        aria-labelledby="inspector-title"
        onClose={() => setTarget(null)}
        // A click on the dialog box itself (not its content) is a click on the backdrop.
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {target && (
          <div className="inspector-body">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-hairline bg-ink px-5 py-3 sm:px-7">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-smoke">Project inspector</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close project inspector"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-hairline px-2.5 font-mono text-xs text-ash transition-colors hover:border-strong hover:text-fg"
              >
                <span className="hidden sm:inline">Esc</span><span className="sm:hidden">Close</span> <X size={14} aria-hidden="true" />
              </button>
            </div>
            {target.kind === 'thesis' ? <ThesisInspect onJump={close} /> : <CourseworkInspect index={target.index} />}
          </div>
        )}
      </dialog>
    </InspectorContext.Provider>
  );
}

const Heading = ({ children }: { children: ReactNode }) => (
  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-smoke">{children}</h3>
);

function ThesisInspect({ onJump }: { onJump: () => void }) {
  return (
    <div className="space-y-8 px-5 py-6 sm:px-7 sm:py-7">
      <div>
        <p className="label text-fg">{thesis.systemName}</p>
        <h2 id="inspector-title" className="mt-2 text-2xl font-bold leading-snug tracking-tight text-fg">{thesis.title}</h2>
        <p className="mt-1 text-sm text-smoke">{thesis.role}</p>
        <p className="mt-4 leading-relaxed text-fg">{thesis.summary}</p>
      </div>

      <div>
        <Heading>Architecture</Heading>
        <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {thesis.signalFlow.map((b, i) => (
            <li
              key={b.title}
              className={`relative rounded-xl border px-3 py-2.5 ${b.emphasis ? 'border-fg' : 'border-hairline'}`}
            >
              <span className="font-mono text-xs text-smoke">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-0.5 text-sm font-bold leading-snug text-fg">{b.title}</p>
              <p className="mt-0.5 font-mono text-xs leading-snug text-ash">{b.sub}</p>
            </li>
          ))}
        </ol>
        <ol className="mt-4 space-y-1.5 text-[15px] leading-relaxed text-ash">
          {thesis.steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="font-mono text-fg">{String(i + 1).padStart(2, '0')}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <Heading>Key specs</Heading>
        <dl className="mt-3 divide-y divide-[var(--border)] rounded-xl border border-hairline font-mono text-sm">
          {thesis.metrics.map((m) => (
            <div key={m.label} className="grid gap-1 px-3 py-2.5 sm:grid-cols-[11rem_1fr_auto] sm:items-center sm:gap-3">
              <dt className="text-smoke">{m.label}</dt>
              <dd className="text-fg">{m.value}</dd>
              <dd>
                <span className={`rounded-full border px-2 py-0.5 text-xs uppercase tracking-wide ${m.basis === 'measured' ? 'border-fg text-fg' : m.basis === 'pending' ? 'border-dashed border-strong text-smoke' : 'border-hairline text-smoke'}`}>
                  {m.basis}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <Heading>Hardware</Heading>
        <ul className="dash-list mt-3 space-y-2 text-[15px] leading-relaxed text-ash">
          {thesis.hardware.map((h) => (
            <li key={h.label}><span className="text-fg">{h.label}:</span> {h.text}</li>
          ))}
        </ul>
      </div>

      <div>
        <Heading>Stack</Heading>
        <ul className="mt-3 flex flex-wrap gap-2">
          {thesis.tags.map((t) => <li key={t} className="pill">{t}</li>)}
        </ul>
      </div>

      <div>
        <Heading>Links</Heading>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href="#projects" onClick={onJump} className="inspector-link group">
            Full write-up on this page <span aria-hidden="true" className="arrow-shift inline-block group-hover:translate-x-0.5">→</span>
          </a>
          <a href={profile.cvPdf} download className="inspector-link">
            <FileDown size={14} aria-hidden="true" /> Download CV
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inspector-link group">
            GitHub <ArrowUpRight size={14} aria-hidden="true" className="arrow-shift group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

function CourseworkInspect({ index }: { index: number }) {
  const c = coursework[index];
  if (!c) return null;
  return (
    <div className="space-y-8 px-5 py-6 sm:px-7 sm:py-7">
      <div>
        <p className="label text-fg">Coursework</p>
        <h2 id="inspector-title" className="mt-2 text-2xl font-bold leading-snug tracking-tight text-fg">{c.title}</h2>
        <p className="mt-1 text-sm text-smoke">{c.course}</p>
        <p className="mt-4 leading-relaxed text-fg">{c.detail}</p>
      </div>
      <div>
        <Heading>Topics</Heading>
        <ul className="mt-3 flex flex-wrap gap-2">
          {c.tags.map((t) => <li key={t} className="pill">{t}</li>)}
        </ul>
      </div>
      <div>
        <Heading>Links</Heading>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={profile.cvPdf} download className="inspector-link">
            <FileDown size={14} aria-hidden="true" /> Download CV
          </a>
        </div>
      </div>
    </div>
  );
}

/** Small "Inspect" button shown on each project card (keyboard and screen-reader route to the inspector). */
export function InspectButton({ target, label }: { target: InspectTarget; label: string }) {
  const open = useInspector();
  return (
    <button
      type="button"
      onClick={() => open(target)}
      aria-label={`Inspect ${label}`}
      className="inspect-btn no-print group inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-hairline px-3 font-mono text-xs uppercase tracking-[0.08em] text-ash transition-colors hover:border-strong hover:text-fg"
    >
      Inspect <ArrowUpRight size={13} aria-hidden="true" className="arrow-shift group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </button>
  );
}
