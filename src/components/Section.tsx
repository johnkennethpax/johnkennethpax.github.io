import type { ReactNode } from 'react';
import { BlurFade } from './BlurFade';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-20 first:pt-0 lg:pt-28 lg:first:pt-0">
      <BlurFade>
        <h2 id={`${id}-title`} className="border-b border-hairline pb-3 text-2xl font-bold tracking-tight text-fg sm:text-[28px] sm:leading-tight">
          {title}
        </h2>
      </BlurFade>
      <div className="mt-8">{children}</div>
    </section>
  );
}
