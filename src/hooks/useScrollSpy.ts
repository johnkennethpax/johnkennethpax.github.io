import { useEffect, useState } from 'react';

/**
 * Highlights the section crossing a thin band ~35–40% down the viewport (IntersectionObserver).
 * At the very bottom of the page the last section wins, since a short final section may never
 * reach the band.
 */
export function useScrollSpy(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');
  useEffect(() => {
    let atBottom = false;
    let lastBand = ids[0] ?? '';
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          lastBand = e.target.id;
          if (!atBottom) setActive(lastBand);
        }),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    // A sentinel at the end of the page tells us when the user has scrolled all the way down.
    const end = document.getElementById('page-end');
    const bottom = new IntersectionObserver(([e]) => {
      atBottom = e.isIntersecting && window.scrollY > 0;
      setActive(atBottom ? ids[ids.length - 1] : lastBand);
    });
    if (end) bottom.observe(end);
    return () => {
      io.disconnect();
      bottom.disconnect();
    };
  }, [ids]);
  return active;
}
