// "Junction JK" monogram on a 64x64 grid. The J and K share one stem, and the K's arms branch off
// at a solder-dot junction, the way a schematic marks a connected node. The strokes follow the
// Monochrome (--logo): black #09090B on light, white #EDEDEF on dark, as in the logo kit.
export function Emblem({ className = 'h-7 w-7', title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      strokeWidth={7}
      strokeLinecap="square"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ stroke: 'var(--logo)' }}
    >
      <path d="M30 8V42a9 9 0 0 1-18 0" />
      <path d="M30 33L52 9M37 26L53 55" />
      <circle cx="30" cy="33" r="6" stroke="none" style={{ fill: 'var(--logo)' }} />
    </svg>
  );
}
