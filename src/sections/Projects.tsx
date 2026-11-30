import { useState } from 'react';
import { coursework, projectHref, thesis, tracks, type Track } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectBanner } from '../components/ProjectBanner';

export function Projects() {
  const [filter, setFilter] = useState<'all' | Track>('all');
  const show = (t: Track) => filter === 'all' || filter === t;
  const count = (id: 'all' | Track) => (id === 'all' ? 1 + coursework.length : id === thesis.track ? 1 : coursework.length);

  return (
    <Section id="projects" title="Featured Projects">
      <div role="group" aria-label="Filter projects by track" className="no-print -mt-2 mb-6 flex flex-wrap gap-2">
        {tracks.map((t) => {
          const on = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(t.id)}
              className={`inline-flex min-h-10 items-center rounded-full border px-3.5 font-mono text-[13px] uppercase tracking-[0.06em] transition-colors duration-200 ${
                on ? 'border-fg bg-fg text-ink' : 'border-hairline text-smoke hover:border-strong hover:text-fg'
              }`}
            >
              {t.label} <span className="ml-1.5 opacity-70">{count(t.id)}</span>
            </button>
          );
        })}
      </div>
      <ul className="dim-group grid gap-4 sm:grid-cols-2">
        {show(thesis.track) && (
          <Reveal as="li">
            <ProjectCard
              href={projectHref(thesis.slug)}
              title={thesis.title}
              summary={thesis.cardSummary}
              tags={thesis.cardTags}
              visual={
                <img
                  src={thesis.cover.src}
                  srcSet={thesis.cover.srcSet}
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                  width={1412}
                  height={794}
                  alt={thesis.cover.alt}
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[16/9] w-full object-cover"
                />
              }
            />
          </Reveal>
        )}
        {show('power') &&
          coursework.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i + 1) * 0.06}>
              <ProjectCard
                href={projectHref(c.slug)}
                title={c.title}
                summary={c.detail}
                tags={c.tags}
                visual={<ProjectBanner label={c.course} sub="Coursework" />}
              />
            </Reveal>
          ))}
      </ul>
    </Section>
  );
}
