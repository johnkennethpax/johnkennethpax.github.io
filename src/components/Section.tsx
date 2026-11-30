import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  /** Kept for callers; no longer shown (numbered sections read as decoration). */
  index?: string;
  title: string;
  children: ReactNode;
}

/**
 * Section heading set clearly larger than body text (30px vs 16-18px), led by the orange junction
 * dot from the JK mark with a hairline "wire" running to the right.
 */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-20 first:pt-0 lg:pt-28 lg:first:pt-0">
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        <h2 id={`${id}-title`} className="text-[1.75rem] font-semibold leading-tight tracking-tight text-fg sm:text-3xl">
          {title}
        </h2>
        <span className="node-rule ml-2" aria-hidden="true" />
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}
