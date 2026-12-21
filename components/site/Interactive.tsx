'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  INDUSTRIES,
  LIVE_LOG,
  SERVICES,
  TESTIMONIALS,
  WORK,
  type Img,
} from '@/lib/site/content';
import { EASE_OUT, SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { MagneticWrap } from './MotionPrimitives';
import { Btn, Chip, Container, Odometer, Toast, cn } from './ui';

/* ───────── Services: full-bleed cross-fading obsidian rows ───────── */

export function ServicesRows() {
  const [open, setOpen] = useState(0);
  const reduced = useHydratedReducedMotion();
  const activeService = SERVICES[open] ?? SERVICES[0];

  return (
    <div className="relative overflow-hidden border-y border-[#f2f3ee]/14 bg-[#0b0d10]">
      {/* Full-bleed cross-fading background photo behind dark veil */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeService.slug}
            initial={reduced ? { opacity: 0.35 } : { opacity: 0, scale: 1.07 }}
            animate={{ opacity: 0.38, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
            transition={reduced ? { duration: 0.15 } : { duration: 0.7, ease: EASE_OUT }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={activeService.photo.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d10] via-[#0b0d10]/88 to-[#0b0d10]/62" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d10]/70 via-transparent to-[#0b0d10]/80" />
      </div>

      <ul className="relative z-10 divide-y divide-[#f2f3ee]/14">
        {SERVICES.map((s, i) => {
          const isOpen = open === i;
          return (
            <li key={s.slug} onMouseEnter={() => setOpen(i)} className="relative">
              <Link
                href={`/services/${s.slug}`}
                onFocus={() => setOpen(i)}
                className={cn(
                  'group relative grid items-center gap-6 px-5 py-8 transition-colors duration-500 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-10 lg:py-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-volt',
                  isOpen && 'bg-[#13161b]/45 backdrop-blur-[2px]',
                )}
              >
                <div className="relative z-10 min-w-0 pr-14">
                  <motion.p
                    animate={
                      reduced
                        ? undefined
                        : {
                            scale: isOpen ? 1 : 0.95,
                            opacity: isOpen ? 1 : 0.52,
                          }
                    }
                    transition={reduced ? { duration: 0 } : SPRINGS.card}
                    className={cn(
                      'font-display flex origin-left items-baseline gap-4 text-[clamp(1.9rem,4vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.04em] sm:gap-6',
                      isOpen ? 'text-[#f2f3ee]' : 'text-[#f2f3ee]/85 group-hover:text-[#f2f3ee]',
                    )}
                  >
                    <span
                      className={cn(
                        'font-label text-[13px] font-medium tracking-[0.12em] transition-colors duration-300',
                        isOpen ? 'text-volt' : 'text-[#9ea39e]',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{s.name}</span>
                  </motion.p>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="body"
                        initial={reduced ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reduced ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
                        transition={reduced ? { duration: 0 } : SPRINGS.card}
                        className="overflow-hidden"
                      >
                        <div className="pl-9 sm:pl-12">
                          <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#f2f3ee]/80">
                            {s.short}
                          </p>
                          <div className="mt-5 flex flex-wrap items-center gap-2">
                            {s.tags.map((t) => (
                              <Chip key={t}>{t}</Chip>
                            ))}
                            <span className="font-label ml-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-volt">
                              Explore service
                              <ArrowRight className="size-3.5" />
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <motion.div
                  animate={
                    reduced
                      ? undefined
                      : {
                          opacity: isOpen ? 1 : 0,
                          y: isOpen ? 0 : 8,
                        }
                  }
                  transition={reduced ? { duration: 0 } : SPRINGS.card}
                  className="relative hidden items-end justify-end pr-16 lg:flex"
                >
                  <Toast time={s.toast.time} label={s.toast.label} />
                </motion.div>

                <motion.span
                  aria-hidden
                  animate={reduced ? undefined : { rotate: isOpen ? 45 : -45 }}
                  transition={reduced ? { duration: 0 } : SPRINGS.card}
                  className={cn(
                    'absolute right-5 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border transition-colors duration-300 sm:right-8 lg:right-10',
                    isOpen
                      ? 'border-volt bg-volt text-[#0b0d10]'
                      : 'border-[#f2f3ee]/24 bg-[#13161b]/80 text-[#f2f3ee]',
                  )}
                >
                  <ArrowRight className="size-4.5" strokeWidth={2.2} />
                </motion.span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ───────── IndustriesIndex: giant display rows + velocity-tilted preview ───────── */

export function IndustriesIndex() {
  const [hovered, setHovered] = useState<number | null>(null);
  const reduced = useHydratedReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.45 });

  // Velocity-driven subtle tilt (±5deg) as the pointer sweeps across rows
  const velX = useVelocity(springX);
  const rawRotate = useTransform(velX, [-900, 900], [-5, 5]);
  const smoothRotate = useSpring(rawRotate, { stiffness: 180, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left + 28);
    mouseY.set(e.clientY - rect.top - 110);
  };

  const items = INDUSTRIES.slice(0, 6);
  const activeInd = hovered !== null ? items[hovered] : null;
  const typicalText = activeInd
    ? (activeInd as typeof activeInd & { typicalWorkflows?: string[] }).typicalWorkflows
        ?.slice(0, 2)
        .join(' · ') ?? activeInd.tags.join(' · ')
    : '';

  return (
    <div
      ref={listRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHovered(null)}
      className="relative mt-12 border-t border-[#f2f3ee]/14"
    >
      <ul className="divide-y divide-[#f2f3ee]/14">
        {items.map((ind, i) => {
          const isHovered = hovered === i;
          const isDimmed = hovered !== null && hovered !== i;
          const workflows = (ind as typeof ind & { typicalWorkflows?: string[] }).typicalWorkflows;
          const subtitle = workflows?.slice(0, 2).join(' · ') ?? `${ind.tags[0]} · ${ind.tags[1]}`;

          return (
            <li key={ind.slug} className="relative">
              <Link
                href={`/industries#${ind.slug}`}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className={cn(
                  'group relative z-10 flex flex-col gap-3 py-5 transition-opacity duration-300 sm:flex-row sm:items-center sm:gap-6 sm:py-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-volt',
                  isDimmed ? 'opacity-55' : 'opacity-100',
                )}
              >
                <span
                  className={cn(
                    'font-label w-8 shrink-0 text-[11px] uppercase tracking-[0.12em] transition-colors duration-300',
                    isHovered ? 'text-volt' : 'text-[#9ea39e]',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <motion.span
                  animate={
                    reduced
                      ? undefined
                      : { x: isHovered ? 18 : 0 }
                  }
                  transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                  className="font-display flex-1 text-[clamp(2.4rem,5.8vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#f2f3ee]"
                >
                  {ind.name}
                </motion.span>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e] sm:text-right">
                    {subtitle}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      'grid size-11 shrink-0 place-items-center rounded-full bg-volt text-[#0b0d10] transition-all duration-300',
                      isHovered
                        ? 'scale-100 opacity-100'
                        : 'scale-75 opacity-0 max-sm:scale-100 max-sm:opacity-100',
                    )}
                  >
                    <ArrowUpRight className="size-4.5" strokeWidth={2.2} />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Pointer-tracking velocity-tilted floating preview (desktop mouse only) */}
      {!reduced ? (
        <motion.div
          aria-hidden
          style={{ x: springX, y: springY, rotate: smoothRotate }}
          className="pointer-events-none absolute left-0 top-0 z-30 hidden w-[300px] overflow-hidden rounded-2xl border border-[#f2f3ee]/18 bg-[#13161b] shadow-[0_32px_70px_-16px_rgba(0,0,0,0.8)] will-change-transform lg:block"
          initial={false}
          animate={{
            opacity: activeInd ? 1 : 0,
            scale: activeInd ? 1 : 0.9,
          }}
          transition={SPRINGS.snappy}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <AnimatePresence mode="sync">
              {activeInd ? (
                <motion.div
                  key={activeInd.slug}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeInd.photo.src}
                    alt=""
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/88 via-[#0b0d10]/15 to-transparent" />
            {activeInd ? (
              <div className="absolute inset-x-3 bottom-3 rounded-lg border border-[#f2f3ee]/16 bg-[#13161b]/82 px-3 py-2 backdrop-blur-md">
                <p className="font-label text-[10px] uppercase tracking-[0.1em] text-volt">
                  Typical systems
                </p>
                <p className="mt-0.5 truncate text-[12.5px] font-medium text-[#f2f3ee]">
                  {typicalText}
                </p>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}

/* ───────── ResultsDeck: sticky stacking pile with smooth spring scroll & image zoom ───────── */

const TILT = [-2.1, 1.7, -1.3, 2.2, -1.6, 1.3];

function ResultCard({
  w,
  i,
  total,
  imgScale,
}: {
  w: (typeof WORK)[number];
  i: number;
  total: number;
  imgScale?: MotionValue<number>;
}) {
  const statusLabel = (w as (typeof WORK)[number] & { statusLabel?: string }).statusLabel ?? 'Blueprint';
  return (
    <>
      <div className="relative h-[46%] shrink-0 overflow-hidden rounded-xl border border-[#f2f3ee]/10 bg-[#0b0d10]">
        <motion.div
          style={imgScale ? { scale: imgScale } : undefined}
          className="relative size-full will-change-transform"
        >
          <Image src={w.photo.src} alt={w.photo.alt} fill sizes="440px" className="object-cover" />
        </motion.div>
        <Chip className="absolute right-3 top-3 border-[#f2f3ee]/20 bg-[#0b0d10]/80 text-[#f2f3ee] backdrop-blur-md">
          {statusLabel}
        </Chip>
      </div>
      <p className="font-label mt-4 flex justify-between text-[10.5px] uppercase tracking-[0.12em] text-[#9ea39e]">
        <span>
          Build {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="truncate pl-2">{w.industry}</span>
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <p className="font-display text-5xl font-semibold tracking-[-0.05em] text-[#f2f3ee]">
          {w.metric}
        </p>
        <Chip active>{w.metricLabel}</Chip>
      </div>
      <p className="mt-2 text-[17px] font-semibold text-[#f2f3ee]">{w.name}</p>
      <p className="mt-1 line-clamp-2 text-sm text-[#9ea39e]">{w.summary}</p>
      <Link
        href={`/work/${w.slug}`}
        className="font-label mt-auto inline-flex w-fit items-center gap-2 pt-3 text-xs font-medium uppercase tracking-[0.1em] text-[#f2f3ee] transition-colors hover:text-volt"
      >
        Open build
        <span className="grid size-6 place-items-center rounded-full bg-volt text-[#0b0d10]">
          <ArrowRight className="size-3.5" />
        </span>
      </Link>
    </>
  );
}

function ResultDeckCard({
  w,
  i,
  total,
  progress,
}: {
  w: (typeof WORK)[number];
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const denom = Math.max(1, total - 1);
  const tilt = TILT[i % TILT.length];

  const y = useTransform(progress, (p) => {
    const pos = p * denom;
    const raw = Math.min(1, Math.max(0, pos - i + 1));
    const eased = 1 - Math.pow(1 - raw, 3);
    const under = Math.min(4, Math.max(0, pos - i));
    if (i === 0) return -under * 14;
    return (1 - eased) * 560 - under * 14;
  });

  const rotate = useTransform(progress, (p) => {
    const pos = p * denom;
    const raw = Math.min(1, Math.max(0, pos - i + 1));
    const eased = 1 - Math.pow(1 - raw, 3);
    if (i === 0) return tilt * 0.3;
    return tilt * (0.3 + (1 - eased) * 2.5);
  });

  const scale = useTransform(progress, (p) => {
    const pos = p * denom;
    const under = Math.min(4, Math.max(0, pos - i));
    return 1 - under * 0.042;
  });

  const imgScale = useTransform(progress, (p) => {
    const pos = p * denom;
    const raw = Math.min(1, Math.max(0, pos - i + 1));
    const under = Math.min(2, Math.max(0, pos - i));
    return 1 + (1 - raw) * 0.08 + under * 0.03;
  });

  const contentOpacity = useTransform(progress, (p) => {
    const pos = p * denom;
    const under = Math.min(2, Math.max(0, pos - i));
    return Math.max(0.28, 1 - under * 0.42);
  });

  return (
    <motion.article
      style={{ y, rotate, scale, zIndex: i + 1 }}
      className="absolute inset-0 flex flex-col rounded-2xl border border-[#f2f3ee]/16 bg-[#13161b] p-4 shadow-[0_28px_64px_-20px_rgba(0,0,0,0.72)] will-change-transform"
    >
      <motion.div style={{ opacity: contentOpacity }} className="flex h-full flex-col">
        <ResultCard w={w} i={i} total={total} imgScale={imgScale} />
      </motion.div>
    </motion.article>
  );
}

function ResultsTelemetryBar({ reduced }: { reduced: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#f2f3ee]/14 pt-4">
      <p className="font-label flex items-center gap-2.5 text-[11px] uppercase tracking-[0.12em] text-[#f2f3ee]/85">
        <span aria-hidden className={cn('size-2 rounded-full bg-volt', !reduced && 'pulse-dot')} />
        1,284 automated tasks run across active blueprints
      </p>
      <Link
        href="/work"
        className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-volt transition-opacity hover:opacity-80"
      >
        See all work
        <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}

export function ResultsDeck({ intro }: { intro: ReactNode }) {
  const items = WORK;
  const n = items.length;
  const wrap = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const [activeIdx, setActiveIdx] = useState(1);

  const { scrollYProgress } = useScroll({
    target: wrap,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRINGS.scroll);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.min(n, Math.round(clamped * (n - 1)) + 1);
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  if (reduced) {
    return (
      <Container className="py-24">
        {intro}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((w, i) => (
            <article
              key={w.slug}
              className="flex h-[490px] flex-col rounded-2xl border border-[#f2f3ee]/16 bg-[#13161b] p-4"
            >
              <ResultCard w={w} i={i} total={n} />
            </article>
          ))}
        </div>
        <ResultsTelemetryBar reduced />
      </Container>
    );
  }

  return (
    <div ref={wrap} className="relative" style={{ height: `${n * 68 + 40}vh` }}>
      <div className="sticky top-20 flex h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              {intro}
              <p
                className="font-label mt-6 text-xs uppercase tracking-[0.12em] text-[#9ea39e]"
                aria-hidden
              >
                Build{' '}
                <span className="text-volt">{String(activeIdx).padStart(2, '0')}</span> /{' '}
                {String(n).padStart(2, '0')}
              </p>
            </div>
            <div className="relative mx-auto h-[min(500px,54svh)] w-full max-w-[430px]">
              {items.map((w, i) => (
                <ResultDeckCard
                  key={w.slug}
                  w={w}
                  i={i}
                  total={n}
                  progress={smoothProgress}
                />
              ))}
            </div>
          </div>
          <ResultsTelemetryBar reduced={false} />
        </Container>
      </div>
    </div>
  );
}

/* ───────── LiveLog: AnimatePresence + layout spring row slide & crossfade ───────── */

const LOG_MS = 3000;
const LOG_ROWS = 6;
const LOG_ROW_H = 46;
const logAt = (n: number) => LIVE_LOG[((n % LIVE_LOG.length) + LIVE_LOG.length) % LIVE_LOG.length];

export function LiveLog() {
  const reduced = useHydratedReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(LOG_ROWS - 1);
  const [pick, setPick] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = inView && !paused && !reduced;
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => {
      setStep((v) => v + 1);
      setPick(null);
    }, LOG_MS);
    return () => window.clearTimeout(t);
  }, [auto, step]);

  const first = step - LOG_ROWS + 1;
  const activeStep = pick ?? step;
  const active = logAt(activeStep);

  const move = (d: number) => {
    setPaused(true);
    setPick((p) => Math.min(step, Math.max(first, (p ?? step) + d)));
  };
  const next = () => {
    setStep((v) => v + 1);
    setPick(null);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') move(-1);
    else if (e.key === 'ArrowDown') move(1);
    else if (e.key === 'ArrowRight') next();
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="group"
      aria-label="Sample night log. Up and down arrows move, right arrow steps."
      onKeyDown={onKey}
      className="overflow-hidden rounded-2xl border border-[#f2f3ee]/16 bg-[#13161b]/82 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.75)] backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
    >
      <div className="flex items-end justify-between gap-4 border-b border-[#f2f3ee]/12 px-6 pb-4 pt-6">
        <p className="font-label flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#f2f3ee]">
          <span
            aria-hidden
            className={cn('size-2 rounded-full bg-volt', !reduced && !paused && 'pulse-dot')}
          />
          Live · Tonight
        </p>
        <div data-reveal="fade" className="text-right">
          <Odometer
            value={(1284 + step - (LOG_ROWS - 1)).toLocaleString('en-US')}
            className="font-display block text-[34px] font-semibold leading-none tracking-[-0.04em] text-[#f2f3ee]"
          />
          <p className="font-label mt-2 text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
            Tasks tonight
          </p>
        </div>
      </div>

      <div
        className="relative overflow-hidden px-3 pt-2"
        aria-live="off"
        style={{ height: LOG_ROWS * LOG_ROW_H + 8 }}
      >
        <ul className="flex flex-col">
          <AnimatePresence initial={false} mode="popLayout">
            {Array.from({ length: LOG_ROWS }, (_, k) => first + k).map((n) => {
              const row = logAt(n);
              const on = n === activeStep;
              return (
                <motion.li
                  key={n}
                  layout={!reduced}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -18 }}
                  transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                  style={{ height: LOG_ROW_H }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setPick(n);
                    }}
                    className="flex size-full cursor-pointer items-center gap-4 rounded-lg px-3 text-left transition-colors hover:bg-[#f2f3ee]/[0.05] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-volt"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'size-2 shrink-0 rounded-full transition-colors',
                        on
                          ? 'bg-volt shadow-[0_0_0_5px_rgba(255,214,10,0.2)]'
                          : 'bg-[#f2f3ee]/40',
                      )}
                    />
                    <span className="font-label text-[12px] font-medium text-volt/90">
                      {row.time}
                    </span>
                    <span
                      className={cn(
                        'min-w-0 flex-1 truncate text-[15px] font-medium',
                        on ? 'text-volt' : 'text-[#f2f3ee]/90',
                      )}
                    >
                      {row.text}
                    </span>
                    <span
                      className={cn(
                        'font-label hidden text-[11px] uppercase tracking-[0.1em] sm:block',
                        on ? 'text-volt' : 'text-[#9ea39e]',
                      )}
                    >
                      {row.tag}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      <div className="mx-3 mt-1 overflow-hidden rounded-xl border border-volt/45 bg-volt/[0.06]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_OUT }}
            className="flex items-center gap-4 p-4"
          >
            <span
              aria-hidden
              className="size-2.5 shrink-0 rounded-full bg-volt shadow-[0_0_0_5px_rgba(255,214,10,0.2)]"
            />
            <div className="min-w-0 flex-1">
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
                <span className="mr-2 text-volt">{active.time}</span>Workflow
              </p>
              <p className="mt-1 text-[21px] font-semibold tracking-[-0.02em] text-[#f2f3ee]">
                {active.workflow}
              </p>
              <p className="font-label mt-1 text-[10.5px] uppercase tracking-[0.12em] text-[#9ea39e]">
                Result
              </p>
              <p className="text-[14px] leading-snug text-[#f2f3ee]/85">{active.result}</p>
            </div>
            <Link
              href="/services/automation"
              aria-label={`How ${active.workflow.toLowerCase()} works`}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-volt text-[#0b0d10] transition-transform hover:scale-105"
            >
              <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 px-3 pb-4 pt-3">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#f2f3ee]/24 px-4 py-2 text-sm font-medium text-[#f2f3ee] transition-colors hover:bg-[#f2f3ee]/10"
        >
          <span
            aria-hidden
            className="grid size-4 place-items-center rounded-full border border-volt/60"
          >
            <span className={cn('size-2 rounded-full bg-volt', paused && 'opacity-40')} />
          </span>
          {paused ? 'Play' : 'Pause'}
        </button>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous entry"
            onClick={() => move(-1)}
            className="grid size-8 cursor-pointer place-items-center rounded-full text-[#f2f3ee]/80 hover:bg-[#f2f3ee]/10"
          >
            ↑
          </button>
          <button
            type="button"
            aria-label="Next entry"
            onClick={() => move(1)}
            className="grid size-8 cursor-pointer place-items-center rounded-full text-[#f2f3ee]/80 hover:bg-[#f2f3ee]/10"
          >
            ↓
          </button>
          <span className="font-label ml-2 hidden text-[10.5px] uppercase tracking-[0.1em] text-[#9ea39e] lg:inline">
            ↑ ↓ move, → step
          </span>
        </div>
      </div>
    </div>
  );
}

/* ───────── Testimonials: SINGLE deliberate light bone band (.reviews-light) ───────── */

const QUOTE_MS = 7000;

export function Testimonials() {
  const [[i, dir], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [userDriven, setUserDriven] = useState(false);
  const reduced = useHydratedReducedMotion();
  const total = TESTIMONIALS.length;
  const t = TESTIMONIALS[i] ?? TESTIMONIALS[0];

  const pick = (next: number) => {
    setUserDriven(true);
    const target = ((next % total) + total) % total;
    const nextDir = next > i ? 1 : next < i ? -1 : 1;
    setSlide([target, nextDir]);
  };

  const auto = !reduced && !paused;
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
    }, QUOTE_MS);
    return () => window.clearTimeout(id);
  }, [auto, i, total]);

  const roleParts = t.role.split(',');
  const badgeTitle = roleParts.length > 1 ? roleParts.slice(1).join(',').trim() : t.role;

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-[400px_1fr] lg:gap-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Direction-aware vertical portrait curtain wipe */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#0b0d10] sm:aspect-[4/3] lg:aspect-[4/5]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={t.photo.src + i}
            custom={dir}
            variants={{
              enter: (d: number) =>
                reduced
                  ? { opacity: 0 }
                  : {
                      clipPath: d >= 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
                      scale: 1.06,
                    },
              center: reduced
                ? { opacity: 1 }
                : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
              exit: (d: number) =>
                reduced
                  ? { opacity: 0 }
                  : {
                      clipPath: d >= 0 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)',
                      scale: 1.02,
                    },
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduced ? 0.15 : 0.62, ease: EASE_OUT }}
            className="absolute inset-0"
          >
            <Image
              src={t.photo.src}
              alt={t.photo.alt}
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10]/70 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Dark-glass company badge */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
          <div className="font-label inline-flex items-center gap-2 rounded-lg border border-[#f2f3ee]/16 bg-[#0b0d10]/82 px-3 py-2 text-[10.5px] uppercase tracking-[0.1em] text-[#f2f3ee] backdrop-blur-md">
            <span aria-hidden className="size-1.5 rounded-full bg-volt" />
            {badgeTitle}
          </div>
          <span className="font-label rounded-full border border-[#f2f3ee]/16 bg-[#0b0d10]/82 px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#f2f3ee] backdrop-blur-md">
            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      <figure aria-live={userDriven ? 'polite' : 'off'} className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-label inline-flex items-center gap-2 rounded-full bg-[#0b0d10] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#f2f3ee]">
            <span aria-hidden className="size-1.5 rounded-full bg-volt" />
            Client review
          </span>
          <span className="font-label text-[11px] uppercase tracking-[0.12em] text-[#4d524e]">
            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={i}
            custom={dir}
            variants={{
              enter: (d: number) =>
                reduced ? { opacity: 0 } : { opacity: 0, y: d >= 0 ? 16 : -16 },
              center: { opacity: 1, y: 0 },
              exit: (d: number) =>
                reduced ? { opacity: 0 } : { opacity: 0, y: d >= 0 ? -12 : 12 },
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduced ? 0.15 : 0.42, ease: EASE_OUT }}
          >
            <blockquote className="font-display mt-6 text-[clamp(1.6rem,3vw,2.55rem)] font-semibold leading-[1.14] tracking-[-0.035em] text-[#0b0d10]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-7">
              <p className="text-[17px] font-semibold text-[#0b0d10]">{t.name}</p>
              <p className="font-label mt-1 text-[11px] uppercase tracking-[0.1em] text-[#4d524e]">
                {t.role}
              </p>
            </figcaption>
          </motion.div>
        </AnimatePresence>

        {/* Traveling 3px volt hairline progress bar */}
        <div className="relative mt-9 h-[3px] overflow-hidden rounded-full bg-[#0b0d10]/12" aria-hidden>
          {auto ? (
            <span
              key={i}
              className="timer-fill absolute inset-0 bg-volt"
              style={
                {
                  '--dur': `${QUOTE_MS}ms`,
                  transformOrigin: dir >= 0 ? 'left' : 'right',
                } as CSSProperties
              }
            />
          ) : (
            <span
              className="absolute inset-y-0 left-0 bg-volt transition-all duration-300"
              style={{ width: `${((i + 1) / total) * 100}%` }}
            />
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => pick(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                aria-pressed={idx === i}
                className={cn(
                  'font-label grid size-9 cursor-pointer place-items-center rounded-full text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0d10]',
                  idx === i
                    ? 'bg-[#0b0d10] text-[#f2f3ee]'
                    : 'border border-[#0b0d10]/20 text-[#0b0d10] hover:border-[#0b0d10]/60',
                )}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => pick(i - 1)}
              aria-label="Previous testimonial"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-[#0b0d10]/15 bg-[#0b0d10] text-[#f2f3ee] transition-colors hover:bg-volt hover:text-[#0b0d10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0d10]"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => pick(i + 1)}
              aria-label="Next testimonial"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-[#0b0d10]/15 bg-[#0b0d10] text-[#f2f3ee] transition-colors hover:bg-volt hover:text-[#0b0d10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0d10]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </figure>
    </div>
  );
}

/* ───────── FAQ: AnimatePresence accordion + vertical rolling counter ───────── */

export function Faq({ items, photo }: { items: { q: string; a: string }[]; photo?: Img }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useHydratedReducedMotion();
  const shown = (open ?? 0) + 1;

  return (
    <div className={cn('grid gap-10', photo && 'lg:grid-cols-[340px_1fr] lg:items-start lg:gap-14')}>
      {photo ? (
        <div className="hidden lg:sticky lg:top-28 lg:block">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b]">
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="340px"
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/35 to-transparent" />
            <div className="absolute bottom-12 left-6 h-[7rem] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={shown}
                  initial={reduced ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
                  transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                  className="font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] text-[#f2f3ee]"
                >
                  {String(shown).padStart(2, '0')}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="font-label absolute bottom-6 left-6 text-[11px] uppercase tracking-[0.12em] text-[#9ea39e]">
              {String(shown).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · Question
            </p>
          </div>
          <div className="mt-5 rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b] p-5">
            <p className="text-[15px] font-medium text-[#f2f3ee]">Still have a question?</p>
            <p className="mt-1 text-sm text-[#9ea39e]">Send a quick note and we reply within one business day.</p>
            <Btn href="/contact" variant="outline" className="mt-4">
              Ask us
            </Btn>
          </div>
        </div>
      ) : null}

      <ul className="border-t border-[#f2f3ee]/14">
        {items.map((item, idx) => {
          const isOpen = open === idx;
          const id = `faq-${idx}`;
          return (
            <li key={item.q} className="border-b border-[#f2f3ee]/14">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center gap-5 py-5 text-left transition-colors hover:text-volt focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-volt"
                >
                  <span
                    className={cn(
                      'font-label w-6 shrink-0 text-[11px] transition-colors',
                      isOpen ? 'text-volt' : 'text-[#9ea39e]',
                    )}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-[17.5px] font-medium text-[#f2f3ee]">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-full border transition-colors',
                      isOpen
                        ? 'border-volt bg-volt text-[#0b0d10]'
                        : 'border-[#f2f3ee]/20 text-[#f2f3ee]',
                    )}
                  >
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={id}
                    key={id}
                    initial={reduced ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduced ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 pl-11 pr-12 text-[15.5px] leading-relaxed text-[#9ea39e]">
                      {item.a}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {photo ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#f2f3ee]/14 bg-[#13161b] p-5 lg:hidden">
          <p className="text-[15px] font-medium text-[#f2f3ee]">Still have a question?</p>
          <Btn href="/contact" variant="outline">
            Ask us
          </Btn>
        </div>
      ) : null}
    </div>
  );
}

/* ───────── ChoiceRow: shared obsidian pill selector with spring feedback ───────── */

export function ChoiceRow({
  label,
  options,
  value,
  set,
}: {
  label: string;
  options: readonly string[] | string[];
  value: string | null;
  set: (v: string) => void;
}) {
  const reduced = useHydratedReducedMotion();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-label mr-1 w-full text-[10.5px] uppercase tracking-[0.1em] text-[#9ea39e] sm:w-32">
        {label}
      </span>
      {options.map((o) => {
        const active = value === o;
        return (
          <motion.button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => set(o)}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            animate={reduced ? undefined : { scale: active ? 1.03 : 1 }}
            transition={reduced ? { duration: 0 } : SPRINGS.snappy}
            className={cn(
              'cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt',
              active
                ? 'border-volt bg-volt font-medium text-[#0b0d10]'
                : 'border-[#f2f3ee]/18 bg-[#0b0d10]/65 text-[#f2f3ee]/85 hover:border-[#f2f3ee]/45 hover:text-[#f2f3ee]',
            )}
          >
            {o}
          </motion.button>
        );
      })}
    </div>
  );
}

/* ───────── BookTeaser: frosted dark-glass configurator + MagneticWrap CTA ───────── */

const TEAM_SIZES = ['1-5', '6-20', '21-100', '100+'] as const;
const FOCUS_OPTIONS = ['AI Automation', 'Web Development', 'Funnels', 'All three'] as const;

export function BookTeaser() {
  const [team, setTeam] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const qs = new URLSearchParams();
  if (team) qs.set('team', team);
  if (focus) qs.set('focus', focus);
  const href = `/book${qs.size ? `?${qs.toString()}` : ''}`;
  const picked = Number(Boolean(team)) + Number(Boolean(focus));

  return (
    <div className="rounded-2xl border border-[#f2f3ee]/16 bg-[#13161b]/82 p-6 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#f2f3ee]">
          <span aria-hidden className="size-1.5 rounded-full bg-volt" />
          Your brief
        </p>
        <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#9ea39e]">
          {picked} / 2 picked
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <ChoiceRow label="Team size" options={TEAM_SIZES} value={team} set={setTeam} />
        <ChoiceRow label="Focus" options={FOCUS_OPTIONS} value={focus} set={setFocus} />
      </div>

      <MagneticWrap className="mt-8 w-full">
        <Btn href={href} variant="volt" className="w-full justify-between">
          Book a 20-minute call
        </Btn>
      </MagneticWrap>
      <p className="font-label mt-4 text-[10.5px] uppercase tracking-[0.1em] text-[#9ea39e]">
        No long-term contract · Live in 14 days
      </p>
    </div>
  );
}
