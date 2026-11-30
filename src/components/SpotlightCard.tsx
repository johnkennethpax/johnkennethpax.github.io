import type { ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/** Project card: a flat bordered panel. The pointer-following glow was removed in the restyle. */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  return <div className={`project-card card card-hover relative overflow-hidden ${className}`}>{children}</div>;
}
