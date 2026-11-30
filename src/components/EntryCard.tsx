import type { Entry } from '../data/profile';

export function EntryCard({ entry }: { entry: Entry }) {
  return (
    <div className="card card-hover p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold leading-snug text-fg">
          {entry.title}
          {entry.badge && (
            <span className="ml-2 inline-block rounded-[3px] border border-accent px-1.5 align-middle font-mono text-xs leading-5 text-accent-text">
              {entry.badge}
            </span>
          )}
        </h3>
        {entry.dates && <span className="meta">{entry.dates}</span>}
      </div>
      {entry.org && <p className="mt-1 text-[15px] text-ash">{entry.org}</p>}
      {entry.highlights && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Highlights">
          {entry.highlights.map((h) => (
            <li key={h} className="callout">{h}</li>
          ))}
        </ul>
      )}
      {entry.bullets && (
        <ul className="dash-list mt-4 space-y-2 text-base leading-relaxed text-ash">
          {entry.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
