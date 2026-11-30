/** Monochrome 16:9 banner for projects without photos: a dot grid with the course name set in mono. */
export function ProjectBanner({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="project-banner relative flex aspect-[16/9] w-full flex-col justify-end overflow-hidden bg-raised p-5" aria-hidden="true">
      <span className="relative font-mono text-xs uppercase tracking-[0.12em] text-smoke">{sub}</span>
      <span className="relative mt-1 max-w-[85%] font-mono text-sm font-semibold uppercase leading-snug tracking-[0.06em] text-fg">{label}</span>
    </div>
  );
}
