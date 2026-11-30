import { profile } from '../data/profile';
import { Section } from '../components/Section';
import { Reveal } from '../components/Reveal';
import { CopyEmail } from '../components/CopyEmail';
import { DownloadCv } from '../components/Sidebar';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { ProjectMeta } from '../components/ProjectMeta';

const btn =
  'inline-flex h-10 items-center gap-2 rounded-lg border border-hairline px-3 text-sm text-fg transition-colors duration-200 hover:border-strong hover:bg-raised';

/** Contact: the same channels as the sidebar, gathered at the end of the page for recruiters. */
export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <p className="max-w-xl text-lg leading-relaxed text-fg">
          Open to OJT and Cadet Engineer roles. Email is the fastest way to reach me.
        </p>
        <ProjectMeta
          className="mt-6"
          rows={[
            ['Email', <a key="e" href={`mailto:${profile.email}`} className="underline decoration-hairline underline-offset-4 hover:decoration-current">{profile.email}</a>],
            ['LinkedIn', <a key="l" href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline decoration-hairline underline-offset-4 hover:decoration-current">{profile.linkedinLabel}</a>],
            ['Location', profile.location],
          ]}
        />
        <div className="no-print mt-6 flex flex-wrap items-center gap-2">
          <DownloadCv />
          <CopyEmail email={profile.email} className={btn} />
          <a className={btn} href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={16} /> LinkedIn</a>
          <a className={btn} href={profile.github} target="_blank" rel="noopener noreferrer"><GithubIcon size={16} /> GitHub</a>
        </div>
      </Reveal>
    </Section>
  );
}
