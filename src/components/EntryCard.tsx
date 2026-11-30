import type { Entry } from '../data/profile';
import { SpotlightCard } from './SpotlightCard';

export function EntryCard({ entry }: { entry: Entry }) {
  return (
    <SpotlightCard className="dim-item">
      <div className="p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-bold text-fg">
          {entry.title}
          {entry.badge && (
            <span className="ml-2 inline-block rounded-full border border-fg px-2 align-middle font-mono text-xs uppercase leading-6 tracking-wider text-fg">
              {entry.badge}
            </span>
          )}
        </h3>
        {entry.dates && <span className="meta">{entry.dates}</span>}
      </div>
      {entry.org && <p className="mt-1 text-sm text-ash">{entry.org}</p>}
      {entry.highlights && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Highlights">
          {entry.highlights.map((h) => (
            <li key={h} className="callout">{h}</li>
          ))}
        </ul>
      )}
      {entry.bullets && (
        <ul className="dash-list mt-4 space-y-2 text-base leading-relaxed text-fg">
          {entry.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      </div>
    </SpotlightCard>
  );
}
