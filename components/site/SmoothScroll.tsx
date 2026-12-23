'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';

/**
 * Site-wide Lenis smooth wheel scrolling (skipped on touch and reduced motion),
 * custom 'raijuu:scrollTo' event handler, route-change scroll reset, and fixed
 * 2px Raijuu Volt scroll-progress hairline at the top of the viewport.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const reduced = useHydratedReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRINGS.scroll);

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) => node.hasAttribute('data-lenis-prevent'),
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScrollTo = (e: Event) => {
      const custom = e as CustomEvent<{ top?: number; immediate?: boolean }>;
      const top = custom.detail?.top;
      if (typeof top !== 'number') return;
      e.preventDefault();
      lenis.scrollTo(top, custom.detail.immediate ? { immediate: true } : { duration: 0.9 });
    };

    window.addEventListener('raijuu:scrollTo', onScrollTo);

    return () => {
      window.removeEventListener('raijuu:scrollTo', onScrollTo);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.6)] will-change-transform"
    />
  );
}
