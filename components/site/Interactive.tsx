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
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  LIVE_LOG,
  SERVICES,
  TESTIMONIALS,
  AUTOMATION_BUILDS,
  WORK,
  type Img,
} from '@/lib/site/content';
import { EASE_OUT, SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { MagneticWrap } from './MotionPrimitives';
import { Btn, Chip, Container, Toast, cn } from './ui';

/* ───────── Services: full-bleed cross-fading obsidian rows ───────── */

export function ServicesRows() {
  const [open, setOpen] = useState(0);
  const reduced = useHydratedReducedMotion();
  const activeService = SERVICES[open] ?? SERVICES[0];

  return (
    <div className="theme-dark relative overflow-hidden border-y border-fg/14 bg-canvas">
      {/* Full-bleed cross-fading background photo behind dark veil */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeService.slug}
            initial={reduced ? { opacity: 0.8 } : { opacity: 0, scale: 1.07 }}
            animate={{ opacity: 0.8, scale: 1 }}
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
        <div className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/75 to-canvas/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/50 via-transparent to-canvas/50" />
      </div>

      <ul className="relative z-10 divide-y divide-fg/14">
        {SERVICES.map((s, i) => {
          const isOpen = open === i;
          return (
            <li key={s.slug} onMouseEnter={() => setOpen(i)} className="relative">
              <Link
                href={`/services/${s.slug}`}
                onFocus={() => setOpen(i)}
                className={cn(
                  'group relative grid items-center gap-6 px-5 py-8 transition-colors duration-500 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-10 lg:py-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent',
                  isOpen && 'bg-panel/45 backdrop-blur-[2px]',
                )}
              >
                <div className="relative z-10 min-w-0 pr-14">
                  <motion.p
                    animate={
                      reduced
                        ? undefined
                        : {
                            scale: isOpen ? 1 : 0.95,
                            opacity: isOpen ? 1 : 0.8,
                          }
                    }
                    transition={reduced ? { duration: 0 } : SPRINGS.card}
                    className={cn(
                      'font-display flex origin-left items-baseline gap-4 text-[clamp(1.9rem,4vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.04em] sm:gap-6',
                      'text-fg',
                    )}
                  >
                    <span
                      className={cn(
                        'font-label text-[13px] font-medium tracking-[0.12em] transition-colors duration-300',
                        isOpen ? 'text-accent' : 'text-dim',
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
                          <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-fg/80">
                            {s.short}
                          </p>
                          <div className="mt-5 flex flex-wrap items-center gap-2">
                            {s.tags.map((t) => (
                              <Chip key={t}>{t}</Chip>
                            ))}
                            <span className="font-label ml-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-accent">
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
                      : 'border-fg/24 bg-panel/80 text-fg',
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
  return (
    <>
      <div className="relative h-[46%] min-h-0 overflow-hidden rounded-xl border border-fg/10 bg-canvas">
        <motion.div
          style={imgScale ? { scale: imgScale } : undefined}
          className="relative size-full will-change-transform"
        >
          <Image src={w.photo.src} alt={w.photo.alt} fill sizes="440px" className="object-cover" />
        </motion.div>
        <Chip className="absolute right-3 top-3 border-fg/20 bg-canvas/80 text-fg backdrop-blur-md">
          {w.platform ?? w.statusLabel}
        </Chip>
      </div>
      <p className="font-label mt-4 flex justify-between text-[10.5px] uppercase tracking-[0.12em] text-dim">
        <span>
          Build {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="truncate pl-2">{w.industry}</span>
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <p className="font-display text-5xl font-semibold tracking-[-0.05em] text-fg">
          {w.metric}
        </p>
        <Chip active>{w.metricLabel}</Chip>
      </div>
      <p className="mt-2 text-[17px] font-semibold text-fg">{w.name}</p>
      <p className="mt-1 line-clamp-2 shrink-0 text-sm text-dim">{w.summary}</p>
      <Link
        href={`/work/${w.slug}`}
        className="font-label mt-auto inline-flex w-fit items-center gap-2 pt-3 text-xs font-medium uppercase tracking-[0.1em] text-fg transition-colors hover:text-accent"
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

  // Cards still waiting their turn stay hidden, so they never cover the links under the deck.
  const cardOpacity = useTransform(progress, (p) => Math.min(1, Math.max(0, p * denom - i + 1) * 6));

  const visibility = useTransform(cardOpacity, (o) => (o > 0 ? 'visible' : 'hidden'));

  const contentOpacity = useTransform(progress, (p) => {
    const pos = p * denom;
    const under = Math.min(2, Math.max(0, pos - i));
    return Math.max(0.28, 1 - under * 0.42);
  });

  return (
    <motion.article
      style={{ y, rotate, scale, opacity: cardOpacity, visibility, zIndex: i + 1 }}
      className="absolute inset-0 flex flex-col rounded-2xl border border-fg/16 bg-panel p-4 shadow-[0_28px_64px_-20px_var(--shade)] will-change-transform"
    >
      <motion.div style={{ opacity: contentOpacity }} className="flex h-full flex-col">
        <ResultCard w={w} i={i} total={total} imgScale={imgScale} />
      </motion.div>
    </motion.article>
  );
}

function ResultsTelemetryBar({ reduced }: { reduced: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-fg/14 pt-4">
      <p className="font-label flex items-center gap-2.5 text-[11px] uppercase tracking-[0.12em] text-fg/85">
        <span aria-hidden className={cn('size-2 rounded-full bg-volt', !reduced && 'pulse-dot')} />
        {AUTOMATION_BUILDS.length} working builds<span className="hidden sm:inline">, each documented step by step</span>
      </p>
      <Link
        href="/work"
        className="font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-accent transition-opacity hover:opacity-80"
      >
        See all work
        <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}

/** Every build by name beside the deck, so all of them are one click away. */
function BuildIndex({ active }: { active: number }) {
  return (
    <ul className="mt-4 hidden border-t border-fg/14 lg:grid lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-6 lg:gap-x-8">
      {AUTOMATION_BUILDS.map((w, i) => (
        <li key={w.slug} className="border-b border-fg/10">
          <Link
            href={`/work/${w.slug}`}
            className={cn(
              'flex items-baseline justify-between gap-3 py-2 text-[13.5px] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              i === active ? 'font-semibold text-fg' : 'text-dim',
            )}
          >
            <span className="truncate">{w.name}</span>
            <span className="shrink-0 text-xs font-normal text-dim">{w.platform}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ResultsDeck({ intro }: { intro: ReactNode }) {
  const items = AUTOMATION_BUILDS;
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
              className="flex h-[490px] flex-col rounded-2xl border border-fg/16 bg-panel p-4"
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
    <div ref={wrap} className="relative" style={{ height: `${n * 26 + 60}vh` }}>
      <div className="sticky top-20 flex h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              {intro}
              <p
                className="font-label mt-6 text-xs uppercase tracking-[0.12em] text-dim"
                aria-hidden
              >
                Build{' '}
                <span className="text-accent">{String(activeIdx).padStart(2, '0')}</span> /{' '}
                {String(n).padStart(2, '0')}
              </p>
              <BuildIndex active={activeIdx - 1} />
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
      className="overflow-hidden rounded-2xl border border-fg/16 bg-panel/82 shadow-[0_30px_70px_-24px_var(--shade)] backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div className="flex items-center justify-between gap-4 border-b border-fg/12 px-6 py-5">
        <p className="font-label flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-fg">
          <span
            aria-hidden
            className={cn('size-2 rounded-full bg-volt', !reduced && !paused && 'pulse-dot')}
          />
          One night
        </p>
        <p className="text-[13px] text-dim">Sample log</p>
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
                    className="flex size-full cursor-pointer items-center gap-4 rounded-lg px-3 text-left transition-colors hover:bg-fg/[0.05] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'size-2 shrink-0 rounded-full transition-colors',
                        on
                          ? 'bg-volt shadow-[0_0_0_5px_rgba(255,214,10,0.2)]'
                          : 'bg-fg/40',
                      )}
                    />
                    <span className="font-label text-[12px] font-medium text-accent/90">
                      {row.time}
                    </span>
                    <span
                      className={cn(
                        'min-w-0 flex-1 truncate text-[15px] font-medium',
                        on ? 'text-accent' : 'text-fg/90',
                      )}
                    >
                      {row.text}
                    </span>
                    <span
                      className={cn(
                        'font-label hidden text-[11px] uppercase tracking-[0.1em] sm:block',
                        on ? 'text-accent' : 'text-dim',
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
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-dim">
                <span className="mr-2 text-accent">{active.time}</span>Workflow
              </p>
              <p className="mt-1 text-[21px] font-semibold tracking-[-0.02em] text-fg">
                {active.workflow}
              </p>
              <p className="font-label mt-1 text-[10.5px] uppercase tracking-[0.12em] text-dim">
                Result
              </p>
              <p className="text-[14px] leading-snug text-fg/85">{active.result}</p>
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
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-fg/24 px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-fg/10"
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
            className="grid size-8 cursor-pointer place-items-center rounded-full text-fg/80 hover:bg-fg/10"
          >
            ↑
          </button>
          <button
            type="button"
            aria-label="Next entry"
            onClick={() => move(1)}
            className="grid size-8 cursor-pointer place-items-center rounded-full text-fg/80 hover:bg-fg/10"
          >
            ↓
          </button>
          <span className="font-label ml-2 hidden text-[10.5px] uppercase tracking-[0.1em] text-dim lg:inline">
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
            Sample review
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
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-fg/14 bg-panel">
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="340px"
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/35 to-transparent" />
            <div className="absolute bottom-12 left-6 h-[7rem] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={shown}
                  initial={reduced ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
                  transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                  className="font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] text-fg"
                >
                  {String(shown).padStart(2, '0')}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="font-label absolute bottom-6 left-6 text-[11px] uppercase tracking-[0.12em] text-dim">
              {String(shown).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · Question
            </p>
          </div>
          <div className="mt-5 rounded-2xl border border-fg/14 bg-panel p-5">
            <p className="text-[15px] font-medium text-fg">Still have a question?</p>
            <p className="mt-1 text-sm text-dim">Send a quick note and we reply within one business day.</p>
            <Btn href="/contact" variant="outline" className="mt-4">
              Ask us
            </Btn>
          </div>
        </div>
      ) : null}

      <ul className="border-t border-fg/14">
        {items.map((item, idx) => {
          const isOpen = open === idx;
          const id = `faq-${idx}`;
          return (
            <li key={item.q} className="border-b border-fg/14">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center gap-5 py-5 text-left transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                >
                  <span
                    className={cn(
                      'font-label w-6 shrink-0 text-[11px] transition-colors',
                      isOpen ? 'text-accent' : 'text-dim',
                    )}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-[17.5px] font-medium text-fg">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-full border transition-colors',
                      isOpen
                        ? 'border-volt bg-volt text-[#0b0d10]'
                        : 'border-fg/20 text-fg',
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
                    <p className="pb-6 pl-11 pr-12 text-[15.5px] leading-relaxed text-dim">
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
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-fg/14 bg-panel p-5 lg:hidden">
          <p className="text-[15px] font-medium text-fg">Still have a question?</p>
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
    <div className="flex flex-col gap-2.5 sm:flex-row">
      <span className="font-label shrink-0 text-[10.5px] uppercase tracking-[0.1em] text-dim sm:w-24 sm:pt-3">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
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
              'min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              active
                ? 'border-volt bg-volt font-medium text-[#0b0d10]'
                : 'border-fg/18 bg-canvas/65 text-fg/85 hover:border-fg/45 hover:text-fg',
            )}
          >
            {o}
          </motion.button>
        );
      })}
      </div>
    </div>
  );
}

/* ───────── BookTeaser: brief that answers back as options are picked ───────── */

const TEAM_SIZES = ['1-5', '6-20', '21-100', '100+'] as const;
const FOCUS_OPTIONS = ['AI Automation', 'Web Development', 'Funnels', 'All three'] as const;

const FIRST_LOOK: Record<(typeof FOCUS_OPTIONS)[number], string> = {
  'AI Automation': 'We start with your missed calls and slow replies, then map the first workflow to automate.',
  'Web Development': 'We start with your current site, then map the pages that turn a visit into a booking.',
  Funnels: 'We start with where your ad clicks land, then map one offer page and its follow-up.',
  'All three': 'We follow one lead from click to booking, then pick the leak worth fixing first.',
};

export function BookTeaser() {
  const reduced = useHydratedReducedMotion();
  const [team, setTeam] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const qs = new URLSearchParams();
  if (team) qs.set('team', team);
  if (focus) qs.set('focus', focus);
  const href = `/book${qs.size ? `?${qs.toString()}` : ''}`;
  const picked = Number(Boolean(team)) + Number(Boolean(focus));
  const plan = focus
    ? FIRST_LOOK[focus as (typeof FOCUS_OPTIONS)[number]]
    : 'Pick a focus and we will tell you where the call starts.';

  return (
    <div className="rounded-2xl border border-fg/16 bg-panel/88 p-6 shadow-[0_30px_70px_-24px_var(--shade)] backdrop-blur-md sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[17px] font-semibold text-fg">Your brief</p>
        <span className="text-[13px] text-dim">{picked} of 2 picked</span>
      </div>
      <div aria-hidden className="mt-4 h-[3px] overflow-hidden rounded-full bg-fg/12">
        <motion.span
          className="block h-full origin-left rounded-full bg-volt"
          initial={false}
          animate={{ scaleX: picked / 2 }}
          transition={reduced ? { duration: 0 } : { duration: 0.6, ease: EASE_OUT }}
        />
      </div>

      <div className="mt-6 space-y-5">
        <ChoiceRow label="Team size" options={TEAM_SIZES} value={team} set={setTeam} />
        <ChoiceRow label="Focus" options={FOCUS_OPTIONS} value={focus} set={setFocus} />
      </div>

      <div className="mt-6 min-h-[92px] rounded-xl bg-canvas/60 p-4" aria-live="polite">
        <p className="text-[13px] font-medium text-accent">On the call</p>
        <motion.p
          key={plan}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT }}
          className="mt-1 text-[15px] leading-relaxed text-fg/88"
        >
          {plan}
        </motion.p>
      </div>

      <MagneticWrap className="mt-6 w-full">
        <Btn href={href} variant="volt" className="w-full justify-between">
          Book a 20-minute call
        </Btn>
      </MagneticWrap>
      <p className="mt-4 text-[13px] text-dim">No long-term contract. Most builds go live in 14 days.</p>
    </div>
  );
}
