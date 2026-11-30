import { about, education } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { EntryCard } from '../components/EntryCard';
import { Section } from '../components/Section';

export function About() {
  return (
    <Section id="about" title="About">
      <Reveal>
        <p className="text-lg leading-relaxed text-fg">{about.text}</p>
      </Reveal>
      <dl className="dim-group mt-8 grid grid-cols-2 gap-3">
        {about.facts.map((f, i) => (
          <Reveal key={f.label} delay={i * 0.06}>
            <div className="dim-item card card-hover h-full p-4">
              <dt className="meta">{f.label}</dt>
              <dd className="mt-1 text-base font-medium text-fg">{f.value}</dd>
            </div>
          </Reveal>
        ))}
      </dl>

      <h3 className="subhead mt-12">Education</h3>
      <ul className="dim-group mt-4 space-y-3">
        {education.map((e, i) => (
          <Reveal as="li" key={e.title} delay={i * 0.06}>
            <EntryCard entry={e} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
