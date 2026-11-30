import { about, education } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { EntryCard } from '../components/EntryCard';
import { RecordLabel, Section } from '../components/Section';

export function About() {
  return (
    <Section id="about" title="About">
      <Reveal>
        <p className="text-lg leading-relaxed text-fg">{about.text}</p>
      </Reveal>
      <Reveal className="mt-6">
        <RecordLabel>Key strengths</RecordLabel>
        <ul className="mt-2.5 flex flex-wrap gap-2" aria-label="Key strengths">
          {about.strengths.map((s) => (
            <li key={s} className="pill">{s}</li>
          ))}
        </ul>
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

      <div className="mt-12">
        <RecordLabel>ED-02</RecordLabel>
        <h3 className="subhead mt-1">Education</h3>
      </div>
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
