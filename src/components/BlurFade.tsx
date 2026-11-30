import type { ReactNode } from 'react';

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  /** Unused: entrance animations were removed in the UI/UX Pro Max restyle. */
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article';
}

/** Plain wrapper. Content renders in place with no blur or rise, so nothing blinks or waits to appear. */
export function BlurFade({ children, className, as = 'div' }: BlurFadeProps) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
