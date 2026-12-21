'use client';

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { EASE_OUT, SPRINGS, scrollToPosition, useHydratedReducedMotion } from '@/lib/site/motion';
import { cn } from './ui';

/**
 * Subtle scroll-linked depth lift for major section bands.
 * Avoids overflow clipping so child sticky elements stay functional.
 */
export function SectionCurtain({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.35'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <motion.div
      ref={ref}
      id={id}
      style={reduced ? undefined : { y }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Closing scene that opens from an inset rounded card to full bleed as it
 * scrolls in. Clip-path only, so layout never shifts.
 */
export function ExpandScene({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const side = useTransform(scrollYProgress, [0, 1], [9, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const clipPath = useMotionTemplate`inset(0% ${side}% 0% ${side}% round ${radius}px)`;

  return (
    <motion.div ref={ref} style={{ clipPath: reduced ? 'none' : clipPath }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * GPU vertical parallax frame for photography and atmospheric surfaces.
 * Inner bleed scale(1.08) prevents edges from exposing during drift.
 */
export function ParallaxFrame({
  children,
  className,
  distance = 28,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div
        style={reduced ? undefined : { y, scale: 1.08 }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Fine-pointer desktop magnetic micro-pull driven purely by MotionValues
 * (zero React re-renders). Disabled on touch devices and reduced motion.
 */
export function MagneticWrap({
  children,
  className,
  strength = 5,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawX.set(nx * strength);
    rawY.set(ny * strength);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={reduced ? undefined : { x, y }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  );
}

type GridTag = 'div' | 'ul' | 'ol' | 'section' | 'article' | 'li';

const MOTION_TAGS = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
  section: motion.section,
  article: motion.article,
  li: motion.li,
} as const;

export function StaggerGrid({
  children,
  className,
  stagger = 0.06,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: GridTag;
}) {
  const reduced = useHydratedReducedMotion();
  const Comp = MOTION_TAGS[as];

  return (
    <Comp
      initial={reduced ? 'shown' : 'hidden'}
      whileInView="shown"
      animate={reduced ? 'shown' : undefined}
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        shown: {
          transition: {
            staggerChildren: reduced ? 0 : stagger,
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: GridTag;
}) {
  const reduced = useHydratedReducedMotion();
  const Comp = MOTION_TAGS[as];

  return (
    <Comp
      variants={{
        hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
        shown: {
          opacity: 1,
          y: 0,
          transition: reduced ? { duration: 0 } : SPRINGS.card,
        },
      }}
      className={cn(className)}
    >
      {children}
    </Comp>
  );
}

export type ScrollSpyItem = { id: string; num?: string; label: string };

/**
 * IntersectionObserver scroll-spy navigation highlighting the active section
 * in Raijuu Volt with smooth Lenis scrolling on click.
 */
export function ScrollSpyNav({
  items,
  className,
  variant = 'list',
}: {
  items: ReadonlyArray<ScrollSpyItem>;
  className?: string;
  variant?: 'pills' | 'list';
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const uid = useId();
  const reduced = useHydratedReducedMotion();

  useEffect(() => {
    if (items.length === 0) return;
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = '';
        let bestScore = -1;
        for (const el of elements) {
          const r = ratios.get(el.id) ?? 0;
          if (r > bestScore && r > 0) {
            bestScore = r;
            bestId = el.id;
          }
        }
        if (bestId) {
          setActiveId(bestId);
          return;
        }
        // Fallback: highlight the last section whose top crossed above the midline.
        const threshold = window.innerHeight * 0.35;
        let passed = elements[0].id;
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= threshold) {
            passed = el.id;
          }
        }
        setActiveId(passed);
      },
      {
        rootMargin: '-20% 0px -58% 0px',
        threshold: [0, 0.15, 0.4, 0.75],
      },
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setActiveId(id);
    const top = target.getBoundingClientRect().top + window.scrollY - 108;
    scrollToPosition(top);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  if (variant === 'pills') {
    return (
      <nav aria-label="Section jump links" className={cn('flex flex-wrap items-center gap-2', className)}>
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleJump(e, item.id)}
              aria-current={active ? 'location' : undefined}
              className={cn(
                'relative inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-colors',
                active
                  ? 'border-[#FFD60A] text-[#0b0d10]'
                  : 'border-fg/14 bg-panel/80 text-dim hover:border-fg/32 hover:text-fg',
              )}
            >
              {active ? (
                <motion.span
                  layoutId={`spy-pill-${uid}`}
                  transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                  className="absolute inset-0 -z-0 rounded-full bg-[#FFD60A]"
                />
              ) : null}
              {item.num ? (
                <span
                  className={cn(
                    'font-label relative z-10 text-[10.5px] tabular-nums',
                    active ? 'text-[#0b0d10]/75' : 'text-dim',
                  )}
                >
                  {item.num}
                </span>
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="On this page" className={cn('space-y-1', className)}>
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleJump(e, item.id)}
            aria-current={active ? 'location' : undefined}
            className={cn(
              'group relative flex items-baseline gap-3 rounded-lg py-2 pl-3.5 pr-2 text-[14px] transition-colors',
              active
                ? 'bg-[#FFD60A]/[0.06] text-fg'
                : 'text-dim hover:text-fg',
            )}
          >
            {active ? (
              <motion.span
                layoutId={`spy-bar-${uid}`}
                transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                aria-hidden
                className="absolute bottom-1.5 left-0 top-1.5 w-[2px] rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.7)]"
              />
            ) : (
              <span
                aria-hidden
                className="absolute bottom-1.5 left-0 top-1.5 w-[2px] rounded-full bg-transparent transition-colors group-hover:bg-fg/20"
              />
            )}
            {item.num ? (
              <span
                className={cn(
                  'font-label shrink-0 text-[11px] tabular-nums transition-colors',
                  active ? 'text-accent' : 'text-dim group-hover:text-fg/80',
                )}
              >
                {item.num}
              </span>
            ) : null}
            <span className="leading-snug">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

/**
 * Route-keyed OPACITY-ONLY page transition wrapper.
 * Intentionally avoids any CSS transform so position: sticky inside child
 * scenes (ProcessScroll, ResultsDeck, Faq, legal/article TOCs) never breaks.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useHydratedReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={reduced ? { opacity: 1 } : { opacity: 0.01 }}
      animate={{ opacity: 1 }}
      transition={reduced ? { duration: 0 } : { duration: 0.28, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
