import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { sectionCode } from '../data/profile';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-16 first:pt-0 lg:pt-24 lg:first:pt-0">
      <Reveal>
        <SectionHeader id={`${id}-title`} code={sectionCode(id)} title={title} />
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** Section heading with a small mono record code (e.g. PR-03) and the hairline rule. */
export function SectionHeader({ id, code, title, as: Tag = 'h2' }: { id?: string; code?: string; title: string; as?: 'h2' | 'h3' }) {
  return (
    <div className="border-b border-hairline pb-3">
      {code && <RecordLabel>{code}</RecordLabel>}
      <Tag id={id} className={`${code ? 'mt-1.5' : ''} text-2xl font-bold tracking-tight text-fg sm:text-[28px] sm:leading-tight`}>
        {title}
      </Tag>
    </div>
  );
}

/** Tiny mono metadata label used for record codes and field names. */
export function RecordLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-xs uppercase tracking-[0.14em] text-smoke ${className}`}>{children}</p>;
}
