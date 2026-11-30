import { skills } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="dim-group grid gap-4 sm:grid-cols-2">
        {skills.map((g, i) => (
          <Reveal key={g.label} delay={i * 0.06}>
            <div className="dim-item card card-hover h-full p-5">
              <h3 className="text-base font-bold text-fg">{g.label}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="pill">{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
