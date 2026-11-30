import type { ReactNode } from 'react';
import { ArrowLeft, FileDown } from 'lucide-react';
import { profile, thesis } from './data/profile';
import { ThemeToggle } from './components/ThemeToggle';
import { Emblem } from './components/Emblem';
import { LightboxProvider, ZoomImage } from './components/Lightbox';
import { PipelineDiagram } from './components/PipelineDiagram';
import { DotField } from './components/DotField';
import { ScrollProgress } from './components/ScrollProgress';
import { RecordLabel, SectionHeader } from './components/Section';
import { ProjectMeta, StatusBadge } from './components/ProjectMeta';
import { CopyEmail } from './components/CopyEmail';

/** Case-study page for a project (/projects/<slug>.html). Content comes only from profile.ts. */
export function ProjectPage({ slug }: { slug: string }) {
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
          {slug === thesis.slug ? <ThesisCase /> : null}
          <Footer />
        </main>
      </div>
    </LightboxProvider>
  );
}

const SECTIONS = [
  ['overview', 'Project Overview'],
  ['problem', 'Problem and Objectives'],
  ['role', 'My Role and Contributions'],
  ['architecture', 'System Architecture'],
  ['hardware', 'Hardware Implementation'],
  ['firmware', 'Software and Firmware'],
  ['testing', 'Testing and Results'],
  ['challenges', 'Challenges and Engineering Decisions'],
  ['gallery', 'Gallery and Documentation'],
] as const;
type SectionId = (typeof SECTIONS)[number][0];
const num = (id: SectionId) => String(SECTIONS.findIndex(([s]) => s === id) + 1).padStart(2, '0');

const H3 = ({ children }: { children: string }) => <h3 className="subhead">{children}</h3>;

function Block({ id, children }: { id: SectionId; children: ReactNode }) {
  const title = SECTIONS.find(([s]) => s === id)![1];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-16 scroll-mt-20">
      <SectionHeader id={`${id}-title`} code={`${thesis.id} / ${num(id)}`} title={title} />
      <div className="mt-6 space-y-8 leading-relaxed text-ash">{children}</div>
    </section>
  );
}

function ThesisCase() {
  const measured = thesis.metrics.find((m) => m.basis === 'measured');
  return (
    <article>
      <div className="flex flex-wrap items-center gap-3">
        <RecordLabel className="text-fg">{thesis.id}</RecordLabel>
        <RecordLabel>{thesis.category}</RecordLabel>
        <StatusBadge status={thesis.statusLabel} />
      </div>
      <h1 className="mt-4 text-[2rem] font-black leading-[1.1] tracking-tight text-fg sm:text-[2.6rem]">{thesis.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-fg">{thesis.lead}</p>

      <nav aria-label="On this page" className="no-print mt-8">
        <RecordLabel>Contents</RecordLabel>
        <ol className="mt-2 grid gap-x-6 gap-y-1 font-mono text-[13px] sm:grid-cols-2">
          {SECTIONS.map(([id, title], i) => (
            <li key={id}>
              <a href={`#${id}`} className="group inline-flex gap-2 py-0.5 text-ash transition-colors hover:text-fg">
                <span className="text-smoke">{String(i + 1).padStart(2, '0')}</span> {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Block id="overview">
        <ProjectMeta
          rows={[
            ['Project ID', thesis.id],
            ['Type', thesis.type],
            ['Year', thesis.dates],
            ['Team size', thesis.teamSize],
            ['My role', thesis.myRole],
            ['Technologies', thesis.tags.join(', ')],
            ['Status', 'Working prototype, in final validation'],
          ]}
        />
        <div className="overflow-hidden rounded-2xl border border-hairline">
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
      </Block>

      <Block id="problem">
        <div className="grid gap-6 sm:grid-cols-2">
          <div><H3>Problem</H3><p className="mt-2">{thesis.problem}</p></div>
          <div><H3>Approach</H3><p className="mt-2">{thesis.solution}</p></div>
        </div>
        <div>
          <H3>Objectives</H3>
          <ul className="dash-list mt-3 space-y-2">
            <li>Recognize 2-stroke chainsaw sound on the sensor node itself.</li>
            <li>Send alerts over LoRa point-to-point, with no gateway, cellular or internet service.</li>
            <li>Run off-grid from an 18650 Li-ion cell.</li>
            {thesis.targets.map((t) => <li key={t}>{t} <span className="font-mono text-xs uppercase text-smoke">(target, not yet tested)</span></li>)}
          </ul>
        </div>
      </Block>

      <Block id="role">
        <p>I lead the project and handle the hardware design, firmware development, and system integration.</p>
        <dl className="space-y-5">
          {thesis.work.map((w) => (
            <div key={w.title} className="border-l border-hairline pl-4">
              <dt className="font-bold text-fg">{w.title}</dt>
              <dd className="mt-1">{w.text}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block id="architecture">
        <PipelineDiagram />
        <ol className="space-y-2">
          {thesis.steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="font-mono text-fg">{String(i + 1).padStart(2, '0')}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="hardware">
        <div className="grid gap-3 sm:grid-cols-2">
          {thesis.schematics.map((sch) => (
            <figure key={sch.src} className="overflow-hidden rounded-xl border border-hairline transition-colors hover:border-strong">
              <ZoomImage src={sch.src} width={1169} height={827} loading="lazy" alt={sch.alt} className="bg-white" />
              <figcaption className="meta px-3 py-2">{sch.caption} schematic, tap to enlarge</figcaption>
            </figure>
          ))}
        </div>
        <ul className="dash-list space-y-2">
          {thesis.hardware.filter((h) => h.label !== 'Dashboard').map((h) => (
            <li key={h.label}><span className="text-fg">{h.label}:</span> {h.text}</li>
          ))}
        </ul>
      </Block>

      <Block id="firmware">
        <ul className="dash-list space-y-2">
          {thesis.firmware.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </Block>

      <Block id="testing">
        {measured && (
          <p className="border-l-2 border-fg pl-3 text-fg">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-smoke">{measured.label}</span>
            <br />
            {measured.value}
          </p>
        )}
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
          <H3>Limitations</H3>
          <ul className="dash-list mt-3 space-y-2">
            {thesis.limitations.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
      </Block>

      <Block id="challenges">
        <div>
          <H3>Engineering challenge</H3>
          <p className="mt-2">{thesis.challenge}</p>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          {thesis.decisions.map((d) => (
            <div key={d.title} className="card p-4">
              <dt className="text-sm font-bold text-fg">{d.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ash">{d.text}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block id="gallery">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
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
        <p className="meta -mt-5">Click any photo or schematic to enlarge.</p>
        <div>
          <H3>Next steps (planned)</H3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {thesis.nextSteps.map((n) => <li key={n} className="pill">{n}</li>)}
          </ul>
        </div>
      </Block>
    </article>
  );
}

function Footer() {
  return (
    <footer className="no-print mt-20 border-t border-hairline pt-8">
      <RecordLabel>CT-07 / Contact</RecordLabel>
      <p className="mt-2 text-fg">Open to OJT and Cadet Engineer roles.</p>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
        <a href={profile.cvPdf} download className="inline-flex h-10 items-center gap-2 rounded-lg border border-fg bg-fg px-3.5 font-bold text-ink transition-colors hover:bg-ink hover:text-fg">
          <FileDown size={16} aria-hidden="true" /> Download CV
        </a>
        <CopyEmail email={profile.email} className="inline-flex h-10 items-center gap-2 rounded-lg border border-hairline px-3 text-fg transition-colors hover:border-strong hover:bg-raised" />
        <a href="/#projects" className="inline-flex h-10 items-center gap-2 rounded-lg border border-hairline px-3 text-fg transition-colors hover:border-strong">
          <ArrowLeft size={16} aria-hidden="true" /> All projects
        </a>
      </div>
      <p className="mt-6 text-sm text-smoke">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
