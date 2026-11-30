import { useEffect, useRef } from 'react';
import { ArrowUpRight, FileDown, Mail } from 'lucide-react';
import { profile, sections } from '../data/profile';
import { TextReveal } from './TextReveal';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Emblem } from './Emblem';
import { ThemeToggle } from './ThemeToggle';
import { CopyEmail } from './CopyEmail';
import { Scramble } from './Scramble';

const iconBtn =
  'group inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-hairline px-3 text-sm text-ash transition-colors duration-200 hover:border-strong hover:text-fg lg:w-9 lg:px-0';
const copyBtn =
  'inline-flex h-10 items-center gap-2 rounded-lg border border-hairline px-3 text-sm text-fg transition-colors duration-200 hover:border-strong hover:bg-raised';

export function DownloadCv({ className = '' }: { className?: string }) {
  return (
    <a
      href={profile.cvPdf}
      download
      className={`inline-flex h-10 items-center gap-2 rounded-lg border border-fg bg-fg px-3.5 text-sm font-bold text-ink transition-colors duration-200 hover:bg-ink hover:text-fg ${className}`}
    >
      <FileDown size={16} aria-hidden="true" /> Download CV
    </a>
  );
}

export function AvailabilityBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-fg">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="avail-ping absolute inline-flex h-full w-full rounded-full bg-fg" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-fg" />
      </span>
      <span><Scramble text={profile.availability} delay={250} /></span>
    </span>
  );
}

export function SocialLinks() {
  return (
    <>
      <a className={iconBtn} href={profile.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">
        <GithubIcon size={16} /> <span className="lg:sr-only">GitHub</span>
        <ArrowUpRight size={12} aria-hidden="true" className="arrow-shift -ml-1 text-smoke group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:hidden" />
      </a>
      <a className={iconBtn} href={profile.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn">
        <LinkedinIcon size={16} /> <span className="lg:sr-only">LinkedIn</span>
        <ArrowUpRight size={12} aria-hidden="true" className="arrow-shift -ml-1 text-smoke group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:hidden" />
      </a>
      <a className={iconBtn} href={`mailto:${profile.email}`} title={profile.email} aria-label={`Email ${profile.email}`}>
        <Mail size={16} aria-hidden="true" /> <span className="lg:sr-only">Email</span>
      </a>
    </>
  );
}

export function Sidebar({ active }: { active: string }) {
  return (
    <header className={`pt-8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-start lg:gap-6 lg:overflow-y-auto lg:pt-[4.5rem] lg:pb-12 print:static print:block print:h-auto print:w-full print:overflow-visible print:py-0`}>
      <div>
        <div className="no-print relative z-10 -mb-10 flex items-center justify-end gap-3 lg:mb-0 lg:justify-between">
          <a href="#about" className="hidden min-w-0 items-center gap-2.5 font-mono text-xs uppercase tracking-[0.06em] text-ash hover:text-fg lg:inline-flex">
            <Emblem className="h-7 w-7 shrink-0" /> <span className="truncate"><Scramble text="Ken Paco" /> <span className="text-smoke">|</span> <Scramble text="Electrical Engineering" delay={120} /></span>
          </a>
          <ThemeToggle />
        </div>
        <img
          src={profile.headshot}
          decoding="async"
          width={480}
          height={480}
          alt={`Portrait of ${profile.name}`}
          className={`mt-0 h-28 w-28 rounded-full border border-hairline object-cover lg:mt-7 lg:h-24 lg:w-24 lg:[@media(max-height:880px)]:mt-5 lg:[@media(max-height:880px)]:h-20 lg:[@media(max-height:880px)]:w-20 lg:max-xl:[@media(max-height:880px)]:h-16 lg:max-xl:[@media(max-height:880px)]:w-16`}
        />
        <TextReveal
          as="h1"
          text={profile.name}
          className={`mt-6 text-[2.2rem] font-black leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-[clamp(2.25rem,2.9vw,2.625rem)] lg:[@media(max-height:880px)]:mt-4 lg:[@media(max-height:880px)]:text-4xl lg:max-xl:[@media(max-height:880px)]:text-3xl`}
        />
        <TextReveal
          text={profile.headline}
          delay={0.35}
          stagger={0.04}
          className="mt-4 text-base font-medium text-fg"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <AvailabilityBadge />
          <span className="inline-flex items-center rounded-full border border-hairline px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-fg">
            DOLE COSH SO2
          </span>
        </div>
        <p className={`mt-5 max-w-xl leading-relaxed lg:max-w-sm text-fg lg:max-xl:text-sm lg:[@media(max-height:880px)]:mt-3 lg:[@media(max-height:880px)]:text-[15px] lg:max-xl:[@media(max-height:880px)]:text-sm`}>{profile.summary.join(' ')}</p>

        <div className="no-print mt-6 flex flex-wrap items-center gap-2 lg:[@media(max-height:880px)]:mt-4">
          <DownloadCv />
          <CopyEmail email={profile.email} className={copyBtn} />
          <SocialLinks />
        </div>

        <nav className={`no-print mt-8 hidden lg:block lg:[@media(min-height:1000px)]:mt-10 lg:[@media(max-height:880px)]:mt-6`} aria-label="Sections">
          <ul className="space-y-1">
            {sections.map((s) => {
              const on = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={on ? 'true' : undefined}
                    className={`group flex items-center gap-4 py-1 lg:[@media(min-height:1000px)]:py-1.5 font-mono text-[13px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                      on ? 'text-fg' : 'text-smoke hover:text-fg'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`spy-track relative h-px bg-hairline group-hover:bg-smoke ${on ? 'w-16' : 'w-8 group-hover:w-12'}`}
                    >
                      <span className={`spy-fill absolute inset-0 bg-fg ${on ? 'is-on' : ''}`} />
                    </span>
                    {s.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

    </header>
  );
}

export function MobileNav({ active }: { active: string }) {
  const listRef = useRef<HTMLUListElement>(null);
  // Keep the active link visible in the horizontally scrolling bar.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('a[aria-current]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [active]);
  return (
    <nav
      className="no-print sticky top-0 z-40 border-b border-hairline bg-ink/85 backdrop-blur-md lg:hidden"
      aria-label="Sections"
    >
      <div className="flex items-center">
      <a href="#about" aria-label="Ken Paco, back to top" className="shrink-0 pl-4 pr-1">
        <Emblem className="h-7 w-7" />
      </a>
      <ul ref={listRef} className="relative flex min-w-0 flex-1 gap-1 overflow-x-auto px-2 [scrollbar-width:none]">
        {sections.map((s) => {
          const on = active === s.id;
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={on ? 'true' : undefined}
                className={`relative block px-3 py-3 font-mono text-[13px] uppercase tracking-[0.06em] ${on ? 'text-fg' : 'text-smoke'}`}
              >
                {s.label}
                <span aria-hidden="true" className={`spy-fill absolute inset-x-3 bottom-0 h-px bg-fg ${on ? 'is-on' : ''}`} />
              </a>
            </li>
          );
        })}
      </ul>
      </div>
    </nav>
  );
}
