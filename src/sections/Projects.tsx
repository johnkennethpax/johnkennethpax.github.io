import { ArrowRight } from 'lucide-react';
import { projectHref, thesis } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SpotlightCard } from '../components/SpotlightCard';
import { StatusBadge } from '../components/ProjectMeta';

/** Featured project: one structured card that links to its case-study page. */
export function Projects() {
  return (
    <Section id="projects" title="Featured Projects">
      <Reveal>
        <a href={projectHref(thesis.slug)} className="project-card group block rounded-2xl" aria-label={`${thesis.title}: view case study`}>
          <SpotlightCard tilt>
           <div className="sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="relative overflow-hidden border-b border-hairline sm:border-b-0 sm:border-r">
              <img
                src={thesis.cover.src}
                srcSet={thesis.cover.srcSet}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
                width={1412}
                height={794}
                alt={thesis.cover.alt}
                decoding="async"
                fetchPriority="high"
                className="project-visual aspect-[16/9] w-full object-cover sm:absolute sm:inset-0 sm:aspect-auto sm:h-full"
              />
            </div>
            <div className="flex flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-smoke">
                  <span className="text-fg">{thesis.id}</span> <span aria-hidden="true">/</span> {thesis.category}
                </p>
                <StatusBadge status={thesis.statusLabel} />
              </div>
              <h3 className="mt-3 text-lg font-bold leading-snug text-fg">
                <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-current">
                  {thesis.title}
                </span>
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ash">{thesis.cardSummary}</p>
              <p className="mt-4 border-l-2 border-fg pl-3 text-sm leading-snug text-fg">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-smoke">Result</span>
                <br />
                {thesis.result}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {thesis.cardTags.map((t) => (
                  <li key={t} className="pill">{t}</li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-fg">
                View case study <ArrowRight size={14} aria-hidden="true" className="arrow-shift group-hover:translate-x-0.5" />
              </span>
            </div>
           </div>
          </SpotlightCard>
        </a>
      </Reveal>
    </Section>
  );
}
