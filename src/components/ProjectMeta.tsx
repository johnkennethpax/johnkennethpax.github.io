import type { ReactNode } from 'react';

/** Project status label: COMPLETED, IN PROGRESS or ACADEMIC. Outlined, monochrome. */
export function StatusBadge({ status }: { status: string }) {
  const dashed = status === 'IN PROGRESS';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 font-mono text-xs uppercase leading-6 tracking-[0.1em] text-fg ${dashed ? 'border-dashed border-fg' : 'border-fg'}`}>
      {status}
    </span>
  );
}

/** Minimal key/value metadata panel: mono field names, aligned rows, hairline dividers. */
export function ProjectMeta({ rows, className = '' }: { rows: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={`divide-y divide-[var(--border)] rounded-xl border border-hairline bg-surface ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr] sm:gap-5">
          <dt className="font-mono text-xs uppercase tracking-[0.12em] text-smoke sm:pt-0.5">{k}</dt>
          <dd className="text-[15px] leading-relaxed text-fg">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
