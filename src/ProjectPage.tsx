import type { ReactNode } from 'react';
import { ArrowLeft, FileDown } from 'lucide-react';
import { coursework, profile, projectHref, thesis } from './data/profile';
import { ThemeToggle } from './components/ThemeToggle';
import { Emblem } from './components/Emblem';
import { LightboxProvider, ZoomImage } from './components/Lightbox';
import { PipelineDiagram } from './components/PipelineDiagram';
import { DotField } from './components/DotField';
import { ScrollProgress } from './components/ScrollProgress';

/** Case-study page for one project (/projects/<slug>.html). Content comes only from profile.ts. */
export function ProjectPage({ slug }: { slug: string }) {
  const course = coursework.find((c) => c.slug === slug);
  return (
    <LightboxProvider>
      <DotField />
      <div className="page-layer">
        <ScrollProgress />
        <header className="no-print sticky top-0 z-40 border-b border-hairline bg-ink/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
            <a href="/#projects" className="group inline-flex min-h-10 items-center gap-2 text-sm text-ash transition-colors hover:text-fg">
              <ArrowLeft size={16} aria-hidden="true" className="arrow-shift group-hover:-translate-x-0.5" /> Back to Projects
            </a>
            <div className="flex items-center gap-3">
              <a href="/" aria-label="Ken Paco, home" className="hidden sm:block">
                <Emblem className="h-7 w-7" />
              </a>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main id="content" className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-8 sm:pt-14">
          {slug === thesis.slug ? <ThesisCase /> : course ? <CourseCase c={course} /> : null}
          <Footer current={slug} />
        </main>
      </div>
    </LightboxProvider>
  );
}

function Meta({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="mt-8 divide-y divide-[var(--border)] border-y border-hairline">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-6">
          <dt className="font-mono text-xs uppercase tracking-[0.12em] text-smoke sm:pt-0.5">{k}</dt>
          <dd className="text-[15px] text-fg">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const H2 = ({ children }: { children: string }) => (
  <h2 className="border-b border-hairline pb-3 text-2xl font-bold tracking-tight text-fg">{children}</h2>
);
const H3 = ({ children }: { children: string }) => <h3 className="subhead">{children}</h3>;

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 break-inside-avoid-page">
      <H2>{title}</H2>
      <div className="mt-6 space-y-8 leading-relaxed text-ash">{children}</div>
    </section>
  );
}

function ThesisCase() {
  return (
    <article>
      <p className="label text-fg">{thesis.systemName}</p>
      <h1 className="mt-3 text-[2rem] font-black leading-[1.1] tracking-tight text-fg sm:text-[2.6rem]">{thesis.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-fg">{thesis.lead}</p>
      <Meta
        rows={[
          ['Date', thesis.dates],
          ['Role', 'Thesis lead of a 3-member team (with Cabatino and Dador)'],
          ['Status', `${thesis.status}: working prototype, field validation pending`],
          ['Tech', thesis.tags.join(', ')],
        ]}
      />
      <div className="mt-8 overflow-hidden rounded-2xl border border-hairline">
        <ZoomImage
          src={thesis.cover.src}
          srcSet={thesis.cover.srcSet}
          full="/img/thesis/nodes-side-by-side.webp"
          sizes="(min-width: 768px) 720px, 100vw"
          width={1412}
          height={1600}
          alt={thesis.cover.alt}
          className="aspect-[16/9] object-cover"
          fetchPriority="high"
        />
      </div>

      <Block title="Overview">
        <div className="grid gap-6 sm:grid-cols-2">
          <div><H3>Problem</H3><p className="mt-2">{thesis.problem}</p></div>
          <div><H3>Solution</H3><p className="mt-2">{thesis.solution}</p></div>
        </div>
        <PipelineDiagram />
        <div>
          <H3>How it works</H3>
          <ol className="mt-3 space-y-2">
            {thesis.steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="font-mono text-fg">{String(i + 1).padStart(2, '0')}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </Block>

      <Block title="What I Did">
        <p>I lead the project and handle the hardware design, firmware development, and system integration.</p>
        <dl className="space-y-5">
          {thesis.work.map((w) => (
            <div key={w.title}>
              <dt className="font-bold text-fg">{w.title}</dt>
              <dd className="mt-1">{w.text}</dd>
            </div>
          ))}
        </dl>
        <div>
          <H3>Design decisions</H3>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {thesis.decisions.map((d) => (
              <div key={d.title} className="card p-4">
                <dt className="text-sm font-bold text-fg">{d.title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ash">{d.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Block>

      <Block title="Technical Notes & Engineering Metrics">
        <div>
          <div className="overflow-hidden rounded-xl border border-hairline">
            <table className="w-full border-collapse text-left font-mono text-sm">
              <caption className="border-b border-hairline bg-raised px-3 py-2.5 text-left text-base font-bold text-fg">Engineering metrics</caption>
              <thead className="sr-only">
                <tr><th scope="col">Parameter</th><th scope="col">Value</th><th scope="col">Basis</th></tr>
              </thead>
              <tbody>
                {thesis.metrics.map((m) => (
                  <tr key={m.label} className="grid grid-cols-[1fr_auto] items-center border-b border-hairline last:border-0 sm:table-row">
                    <th scope="row" className="order-1 px-3 pt-2.5 font-normal text-smoke sm:py-2">{m.label}</th>
                    <td className="order-3 col-span-2 px-3 pb-2.5 pt-1 text-fg sm:py-2">{m.value}</td>
                    <td className="order-2 px-3 pt-2.5 text-right sm:py-2">
                      <span className={`rounded-full border px-2 py-0.5 text-xs uppercase tracking-wide ${m.basis === 'measured' ? 'border-fg text-fg' : m.basis === 'pending' ? 'border-dashed border-strong text-smoke' : 'border-hairline text-smoke'}`}>
                        {m.basis}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="meta mt-3">
            Spec: design choice. Target: design goal, not yet tested. Measured: tested result. Pending: not measured yet.
          </p>
        </div>
        <div>
          <H3>Hardware</H3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {thesis.schematics.map((sch) => (
              <figure key={sch.src} className="overflow-hidden rounded-xl border border-hairline transition-colors hover:border-strong">
                <ZoomImage src={sch.src} width={1169} height={827} loading="lazy" alt={sch.alt} className="bg-white" />
                <figcaption className="meta px-3 py-2">{sch.caption} schematic, tap to enlarge</figcaption>
              </figure>
            ))}
          </div>
          <ul className="dash-list mt-4 space-y-2">
            {thesis.hardware.map((h) => (
              <li key={h.label}><span className="text-fg">{h.label}:</span> {h.text}</li>
            ))}
          </ul>
        </div>
        <div>
          <H3>Build log</H3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {thesis.gallery.map((g, i) => (
              <ZoomImage
                key={g.name}
                src={`/img/thesis/${g.name}-sm.webp`}
                full={`/img/thesis/${g.name}.webp`}
                width={g.w}
                height={g.h}
                loading="lazy"
                alt={g.alt}
                frameClassName={`rounded-xl border border-hairline transition-colors hover:border-strong ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
                className={`object-cover ${i === 4 ? 'aspect-[3/2] sm:aspect-[3/4]' : 'aspect-[3/4]'}`}
              />
            ))}
          </div>
          <p className="meta mt-2">Click any photo or schematic to enlarge.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div><H3>Engineering challenge</H3><p className="mt-2">{thesis.challenge}</p></div>
          <div>
            <H3>Next steps</H3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {thesis.nextSteps.map((n) => <li key={n} className="pill">{n}</li>)}
            </ul>
          </div>
        </div>
      </Block>
    </article>
  );
}

function CourseCase({ c }: { c: (typeof coursework)[number] }) {
  return (
    <article>
      <p className="label text-fg">Coursework</p>
      <h1 className="mt-3 text-[2rem] font-black leading-[1.1] tracking-tight text-fg sm:text-[2.6rem]">{c.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-fg">{c.detail}</p>
      <Meta
        rows={[
          ['Course', c.course],
          ['Format', c.format],
          ['Topics', c.tags.join(', ')],
        ]}
      />
    </article>
  );
}

function Footer({ current }: { current: string }) {
  const others = [
    { slug: thesis.slug, title: thesis.title },
    ...coursework.map((c) => ({ slug: c.slug, title: c.title })),
  ].filter((p) => p.slug !== current);
  return (
    <footer className="no-print mt-20 border-t border-hairline pt-8">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-smoke">More projects</p>
      <ul className="mt-3 space-y-2">
        {others.map((p) => (
          <li key={p.slug}>
            <a href={projectHref(p.slug)} className="group inline-flex items-baseline gap-2 text-fg underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">
              {p.title} <span aria-hidden="true" className="arrow-shift inline-block text-smoke group-hover:translate-x-0.5">→</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-smoke">
        <a href={profile.cvPdf} download className="inline-flex h-10 items-center gap-2 rounded-lg border border-hairline px-3 text-fg transition-colors hover:border-strong">
          <FileDown size={16} aria-hidden="true" /> Download CV
        </a>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  );
}
