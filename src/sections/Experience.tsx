import { experience } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { EntryCard } from '../components/EntryCard';
import { Section } from '../components/Section';

export function Experience() {
  return (
    <Section id="experience" title="Experience & Leadership">
      <ol className="dim-group space-y-4">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.title} delay={i * 0.06}>
            <EntryCard entry={e} />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
