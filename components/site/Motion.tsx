'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * One observer for the whole site. Every element with data-reveal gets
 * data-in the first time it enters the viewport; CSS in globals.css does the rest.
 * A data attribute (not a class) so React re-renders never wipe it.
 * Watches for new nodes too (filters, client-only sections) and re-scans on route change.
 */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-in', '');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
    );

    const scan = () => document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => io.observe(el));
    scan();

    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // A jump (anchor link, restored scroll) can skip past a block without it ever
    // intersecting, so anything already above the fold line is revealed too.
    let timer = 0;
    const catchUp = () => {
      timer = 0;
      const line = window.innerHeight * 0.9;
      document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => {
        if (el.getBoundingClientRect().top < line) {
          el.setAttribute('data-in', '');
          io.unobserve(el);
        }
      });
    };
    const onScroll = () => {
      if (!timer) timer = window.setTimeout(catchUp, 150);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    catchUp();

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  return null;
}
