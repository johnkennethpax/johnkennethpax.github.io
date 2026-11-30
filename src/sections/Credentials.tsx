import type { Entry } from '../data/profile';
import { awards, certifications } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';

function List({ title, items }: { title: string; items: Entry[] }) {
  return (
    <div className="dim-item card card-hover h-full p-6">
      <h3 className="subhead">{title}</h3>
      <ul className="mt-5 space-y-5">
        {items.map((c) => (
          <li key={c.title}>
            <p className="font-medium leading-snug text-fg">{c.title}</p>
            <p className="meta mt-1">{[c.org, c.dates].filter(Boolean).join(' · ')}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Credentials() {
  return (
    <Section id="credentials" title="Certifications & Awards">
      <div className="dim-group grid gap-4 xl:grid-cols-2">
        <Reveal className="h-full"><List title="Certifications" items={certifications} /></Reveal>
        <Reveal className="h-full" delay={0.06}><List title="Awards" items={awards} /></Reveal>
      </div>
    </Section>
  );
}
