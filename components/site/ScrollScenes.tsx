'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { PROCESS } from '@/lib/site/content';
import { SPRINGS, scrollToPosition, useHydratedReducedMotion } from '@/lib/site/motion';
import { Chip, cn } from './ui';

const WIDE_QUERY = '(min-width: 768px)';
const subscribeWide = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const m = window.matchMedia(WIDE_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

function ScrollWord({
  word,
  progress,
  start,
  end,
  className,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  className?: string;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={cn('inline', className)}>
      {word}
    </motion.span>
  );
}

/**
 * Statement that lights up word by word as it scrolls through the viewport.
 * Smoothed with useSpring(scrollYProgress, SPRINGS.scroll) and zero scroll listeners.
 */
export function ScrollWords({
  text,
  highlight,
  className,
}: {
  text: string;
  highlight: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRINGS.scroll);

  const plain = text.split(' ');
  const hl = highlight.split(' ');
  const total = plain.length + hl.length;

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {text}{' '}
        <span className="hl text-[#0b0d10]">{highlight}</span>
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {plain.map((w, i) => {
        const start = i / total;
        const end = Math.min(1, (i + 1.15) / total);
        return (
          <span key={`p-${i}`}>
            <ScrollWord word={w} progress={smoothProgress} start={start} end={end} />{' '}
          </span>
        );
      })}
      <span className="hl text-[#0b0d10]">
        {hl.map((w, i) => {
          const idx = plain.length + i;
          const start = idx / total;
          const end = Math.min(1, (idx + 1.15) / total);
          return (
            <span key={`h-${i}`}>
              <ScrollWord word={w} progress={smoothProgress} start={start} end={end} />
              {i < hl.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    </p>
  );
}

/**
 * Homepage and /process horizontal scroll scene.
 * Desktop with motion allowed gets a pinned horizontal track driven by framer-motion
 * useScroll + useSpring + useTransform; phones and reduced-motion users get a swipeable row.
 */
export function ProcessScroll({ compact = false }: { compact?: boolean }) {
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => false,
  );
  const reduced = useHydratedReducedMotion();
  // `compact` keeps the short row on desktop too, where the pinned version adds over three screens.
  return wide && !reduced && !compact ? <ProcessPinned /> : <ProcessRow />;
}

function ProcessCardImage({
  src,
  alt,
  isActive,
  progress,
}: {
  src: string;
  alt: string;
  isActive: boolean;
  progress: MotionValue<number>;
}) {
  const imgX = useTransform(progress, [0, 1], [-24, 24]);
  return (
    <motion.div
      style={{ x: imgX }}
      className="pointer-events-none absolute -inset-x-8 inset-y-0 will-change-transform"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="85vw"
        className={cn(
          'object-cover transition-[opacity,transform] duration-700',
          isActive ? 'scale-100 opacity-85' : 'scale-105 opacity-50',
        )}
      />
    </motion.div>
  );
}

function ProcessPinned() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);
  const [active, setActive] = useState(0);
  const n = PROCESS.length;

  useEffect(() => {
    const s = stage.current;
    const t = track.current;
    if (!s || !t) return;
    const measure = () => {
      setMaxShift(Math.max(0, t.scrollWidth - s.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(s);
    ro.observe(t);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrap,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRINGS.scroll);
  const x = useTransform(smoothProgress, [0, 1], [0, -maxShift]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.min(n - 1, Math.round(clamped * (n - 1)));
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const jumpToStep = (i: number) => {
    const w = wrap.current;
    const s = stage.current;
    if (!w || !s) return;
    const rect = w.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, w.offsetHeight - s.clientHeight);
    const targetY = top + (i / (n - 1)) * scrollable;
    scrollToPosition(targetY);
  };

  return (
    <div ref={wrap} style={{ height: `${n * 62 + 40}vh` }} className="relative mt-12">
      <div
        ref={stage}
        className="theme-dark sticky top-20 h-[calc(100svh-5rem)] overflow-hidden border-y border-fg/14 bg-canvas"
      >
        <motion.div ref={track} style={{ x }} className="flex h-full will-change-transform">
          {PROCESS.map((step, i) => {
            const isActive = i === active;
            return (
              <article
                key={step.title}
                className="relative h-full w-[min(78vw,980px)] shrink-0 overflow-hidden border-r border-fg/12 bg-canvas"
              >
                <ProcessCardImage
                  src={step.photo.src}
                  alt={step.photo.alt}
                  isActive={isActive}
                  progress={smoothProgress}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/50 to-transparent" />
                <p
                  aria-hidden
                  className={cn(
                    'font-display absolute right-8 top-6 text-[clamp(8rem,17vw,15rem)] font-semibold leading-none tracking-[-0.06em] text-transparent transition-all duration-500',
                    isActive
                      ? '[-webkit-text-stroke:1.75px_#FFD60A] drop-shadow-[0_0_24px_rgba(255,214,10,0.22)]'
                      : '[-webkit-text-stroke:1.25px_color-mix(in_srgb,var(--color-fg)_22%,transparent)]',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <div className="absolute bottom-28 left-8 max-w-md sm:left-12">
                  <div className="flex items-center gap-3">
                    <Chip active={isActive}>{step.week}</Chip>
                    <span className="font-label text-[11px] uppercase tracking-[0.12em] text-dim">
                      Step {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[17px] leading-relaxed text-fg/80">{step.text}</p>
                </div>
              </article>
            );
          })}
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas via-canvas/90 to-transparent px-8 pb-7 pt-10 sm:px-12">
          <div className="relative h-px bg-fg/18">
            <motion.span
              style={{ scaleX: smoothProgress }}
              className="absolute inset-0 origin-left bg-volt"
            />
          </div>
          <ol className="mt-4 grid grid-cols-5 gap-2">
            {PROCESS.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => jumpToStep(i)}
                    aria-current={isActive ? 'step' : undefined}
                    className="group flex w-full cursor-pointer flex-col items-start rounded-lg px-2 py-1 text-left transition-colors hover:bg-fg/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span
                      className={cn(
                        'font-label inline-block rounded-full px-2 py-0.5 text-[10.5px] uppercase tracking-[0.1em] transition-colors',
                        isActive ? 'bg-volt text-[#0b0d10]' : 'text-dim group-hover:text-fg',
                      )}
                    >
                      {s.week}
                    </span>
                    <span
                      className={cn(
                        'mt-1 text-sm font-medium transition-colors',
                        isActive ? 'text-fg' : 'text-dim group-hover:text-fg',
                      )}
                    >
                      {s.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

function ProcessRow() {
  return (
    <>
      <div
        data-reveal="stagger"
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-1240px)/2+2rem))]"
      >
        {PROCESS.map((step, i) => (
          <article
            key={step.title}
            className="theme-dark group relative aspect-[4/5] w-[78vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-fg/14 bg-panel"
          >
            <Image
              src={step.photo.src}
              alt={step.photo.alt}
              fill
              sizes="300px"
              className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/55 to-transparent" />
            <p
              aria-hidden
              className="font-display absolute left-5 top-3 text-[5.5rem] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_#FFD60A]"
            >
              {String(i + 1).padStart(2, '0')}
            </p>
            <div className="absolute inset-x-5 bottom-5">
              <Chip active>{step.week}</Chip>
              <h3 className="mt-3 text-2xl font-semibold text-fg">{step.title}</h3>
              <p className="mt-1 text-sm text-fg/80">{step.text}</p>
            </div>
          </article>
        ))}
      </div>
      <ol className="mx-auto mt-6 grid max-w-[1240px] grid-cols-5 gap-2 border-t border-fg/14 px-5 sm:px-8">
        {PROCESS.map((s) => (
          <li key={s.title} className="pt-4">
            <p className="font-label text-[10.5px] uppercase tracking-[0.1em] text-dim">{s.week}</p>
            <p className="text-sm font-medium text-fg">{s.title}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
