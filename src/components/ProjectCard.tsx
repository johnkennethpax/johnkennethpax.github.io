import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { SpotlightCard } from './SpotlightCard';

interface ProjectCardProps {
  href: string;
  title: string;
  summary: string;
  tags: string[];
  /** 16:9 visual: a photo or a ProjectBanner. */
  visual: ReactNode;
  className?: string;
}

/** Compact, scannable project card. The whole card is one link to the project's own page. */
export function ProjectCard({ href, title, summary, tags, visual, className = '' }: ProjectCardProps) {
  return (
    <a href={href} className={`project-card group block h-full rounded-2xl ${className}`}>
      <SpotlightCard tilt className="dim-item flex h-full flex-col">
        <div className="overflow-hidden border-b border-hairline">
          <div className="project-visual">{visual}</div>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="flex items-start gap-1.5 text-lg font-bold leading-snug text-fg">
            <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-current">
              {title}
            </span>
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="arrow-shift mt-1 shrink-0 text-smoke group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
            />
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ash">{summary}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Technologies">
            {tags.slice(0, 4).map((t) => (
              <li key={t} className="pill">{t}</li>
            ))}
          </ul>
        </div>
      </SpotlightCard>
    </a>
  );
}
