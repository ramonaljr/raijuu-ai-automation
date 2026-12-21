'use client';

import Image from 'next/image';
import { useRef, useSyncExternalStore, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import type { Img } from '@/lib/site/content';

const WIDE_QUERY = '(min-width: 768px)';
const subscribeWide = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const m = window.matchMedia(WIDE_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

/**
 * Dimensional 4-plane scroll-craft hero wrapper.
 * One shared useScroll drives four independent depth planes:
 *  - Plane 1: dusk backdrop photo (scale 1.03 -> 1.12, y 0 -> 88 / reduced on mobile)
 *  - Plane 2: ambient volt rim glow + dark vignette scrim (y 0 -> 44)
 *  - Plane 3: midground HeroFlow SVG conduit overlay (y 0 -> -34 + ±6px fine-pointer parallax)
 *  - Plane 4: foreground headline, copy, CTAs, odometers (y 0 -> -18, opacity 1 -> 0.3)
 */
export function HeroScene({
  photo,
  midground,
  children,
}: {
  photo: Img;
  midground: ReactNode;
  children: ReactNode;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useHydratedReducedMotion();
  const wide = useSyncExternalStore(
    subscribeWide,
    () => (typeof window === 'undefined' ? true : window.matchMedia(WIDE_QUERY).matches),
    () => true,
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, SPRINGS.scroll);

  // Plane 1: background dusk photo
  const bgScale = useTransform(smooth, [0, 1], [1.03, wide ? 1.12 : 1.08]);
  const bgY = useTransform(smooth, [0, 1], [0, wide ? 88 : 40]);

  // Plane 2: volt rim glow + gradient scrim
  const scrimY = useTransform(smooth, [0, 1], [0, wide ? 44 : 20]);

  // Plane 3: midground HeroFlow SVG web (scroll drift + fine-pointer parallax)
  const midY = useTransform(smooth, [0, 1], [0, -34]);
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothPtrX = useSpring(ptrX, { stiffness: 160, damping: 24, mass: 0.5 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 160, damping: 24, mass: 0.5 });

  // Plane 4: foreground copy + CTAs + odometers
  const fgY = useTransform(smooth, [0, 1], [0, -18]);
  const fgOpacity = useTransform(smooth, [0, 0.72, 1], [1, 0.92, 0.3]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    ptrX.set(nx * 6);
    ptrY.set(ny * 6);
  };

  const handlePointerLeave = () => {
    ptrX.set(0);
    ptrY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="on-dark relative isolate overflow-hidden bg-[#0b0d10]"
    >
      {/* Plane 1: Dusk background photo */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 -z-20 will-change-transform"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload
          sizes="100vw"
          className="intro-photo object-cover"
        />
      </motion.div>

      {/* Plane 2: Ambient volt rim glow + dark vignette scrims */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: scrimY }}
        className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
      >
        <div className="absolute -right-[12%] -top-[18%] h-[62vh] w-[58vw] rounded-full bg-[radial-gradient(circle,rgba(255,214,10,0.12)_0%,transparent_66%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d10]/86 via-[#0b0d10]/48 to-[#0b0d10]/22" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0b0d10]/78 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/58 to-transparent" />
      </motion.div>

      {/* Plane 3: Midground 6-pin HeroFlow conduit web */}
      <motion.div
        style={reduced ? undefined : { y: midY, x: smoothPtrX }}
        className="pointer-events-none absolute inset-0 z-10 will-change-transform"
      >
        <motion.div
          style={reduced ? undefined : { y: smoothPtrY }}
          className="relative size-full"
        >
          {midground}
        </motion.div>
      </motion.div>

      {/* Plane 4: Foreground headline, copy, CTAs, odometers */}
      <motion.div
        style={reduced ? undefined : { y: fgY, opacity: fgOpacity }}
        className="relative z-20 will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
