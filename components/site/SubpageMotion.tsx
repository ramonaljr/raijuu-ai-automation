'use client';

import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import { EASE_OUT, SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { cn } from './ui';

/**
 * Animated volt lightning bolt path drawn on viewport entry for /about.
 * Uses GPU/SVG pathLength and respects hydration-safe reduced motion.
 */
export function LightningPath({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduced = useHydratedReducedMotion();
  const drawn = reduced || inView;

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 1200 220"
      className={cn('pointer-events-none', className)}
      preserveAspectRatio="none"
    >
      <path
        d="M0 130 L340 130 L395 55 L445 165 L505 32 L560 122 L1200 122"
        fill="none"
        stroke="rgba(255,214,10,0.14)"
        strokeWidth="1.5"
      />
      <motion.path
        d="M0 130 L340 130 L395 55 L445 165 L505 32 L560 122 L1200 122"
        fill="none"
        stroke="#FFD60A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.35 }}
        animate={drawn ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.35 }}
        transition={reduced ? { duration: 0 } : { duration: 1.4, ease: EASE_OUT }}
      />
    </svg>
  );
}

/**
 * Scroll-linked vertical volt timeline rail (scaleY driven by useScroll + useSpring)
 * for /work/[slug] execution flows.
 */
export function ScrollTimeline({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.78', 'end 0.55'],
  });
  const scaleY = useSpring(scrollYProgress, SPRINGS.scroll);

  return (
    <div ref={ref} className={cn('relative pl-8', className)}>
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-0 top-2 w-px bg-white/15"
      />
      <motion.span
        aria-hidden="true"
        style={reduced ? { scaleY: 1 } : { scaleY }}
        className="absolute bottom-2 left-0 top-2 w-[2px] -translate-x-[0.5px] origin-top rounded-full bg-[#FFD60A] shadow-[0_0_12px_rgba(255,214,10,0.65)]"
      />
      {children}
    </div>
  );
}

/**
 * Zero-rerender pointer sheen card applying the .spotlight-card CSS utility
 * by writing --mx / --my directly to the DOM element style.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useHydratedReducedMotion();

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={onPointerMove}
      className={cn('spotlight-card', className)}
    >
      {children}
    </div>
  );
}
