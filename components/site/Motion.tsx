'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Site-wide reveal observer. Every element with data-reveal receives data-in
 * the first time it enters the viewport (or is already above the fold line on
 * route change). Uses IntersectionObserver and MutationObserver only, with zero
 * window scroll listeners.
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
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    );

    const catchUp = () => {
      const line = window.innerHeight * 0.96;
      document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => {
        if (el.getBoundingClientRect().top < line) {
          el.setAttribute('data-in', '');
          io.unobserve(el);
        }
      });
    };

    const scan = () => {
      document.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => io.observe(el));
      catchUp();
    };

    scan();

    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(catchUp);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [pathname]);

  return null;
}
