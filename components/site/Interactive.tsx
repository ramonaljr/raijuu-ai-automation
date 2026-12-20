'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  BUSINESS_TYPES,
  LIVE_LOG,
  NEEDS,
  SERVICES,
  TESTIMONIALS,
  WORK,
  type Img,
} from '@/lib/site/content';
import { Btn, Chip, Container, Odometer, Toast, cn } from './ui';

/* Services: one row open at a time; hover or focus opens a row. */
export function ServicesRows() {
  const [open, setOpen] = useState(0);
  return (
    <ul data-reveal="stagger" className="border-t border-line">
      {SERVICES.map((s, i) => {
        const isOpen = open === i;
        return (
          <li key={s.slug} className="border-b border-line" onMouseEnter={() => setOpen(i)}>
            <Link
              href={`/services/${s.slug}`}
              onFocus={() => setOpen(i)}
              className={cn('group relative grid overflow-hidden transition-colors duration-500 lg:grid-cols-[1fr_1fr]', isOpen && 'bg-mist')}
            >
              <div className="relative z-10 px-5 py-7 sm:px-8">
                <p className="font-display flex items-baseline gap-4 text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold tracking-[-0.035em]">
                  <span className="text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                  {s.name}
                </p>
                <div className={cn('grid transition-all duration-500', isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <div className="overflow-hidden pl-[3.4rem]">
                    <p className="mt-2 text-graphite">{s.short}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={cn(
                  'relative hidden transition-opacity duration-500 lg:block',
                  isOpen ? 'opacity-100' : 'opacity-0',
                )}
              >
                <Image src={s.photo.src} alt="" fill sizes="50vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-mist via-mist/30 to-transparent" />
                <Toast time={s.toast.time} label={s.toast.label} className="absolute bottom-6 left-24" />
              </div>
              <span
                aria-hidden
                className="absolute right-5 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-volt text-ink transition-transform group-hover:translate-x-1 sm:right-8"
              >
                <ArrowRight className="size-4" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* Results: a pinned scroll deck, like the reference. While the section is pinned,
   scrolling deals the cards in one by one: each arrives tilted from below, then settles
   while the cards under it sink back. Reduced motion gets a plain grid instead. */
const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const TILT = [-2.2, 1.8, -1.4, 2.4, -1.8, 1.4];
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function ResultCard({ w, i, total }: { w: (typeof WORK)[number]; i: number; total: number }) {
  return (
    <>
      <div className="relative h-[46%] shrink-0 overflow-hidden rounded-xl bg-ink">
        <Image src={w.photo.src} alt={w.photo.alt} fill sizes="440px" className="object-cover" />
        <Chip className="absolute right-3 top-3">Sample</Chip>
      </div>
      <p className="font-label mt-4 flex justify-between text-[10.5px] uppercase tracking-[0.12em] text-graphite">
        <span>
          Result {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span>{w.industry}</span>
      </p>
      <div className="mt-2 flex items-center gap-3">
        <p className="font-display text-5xl font-semibold tracking-[-0.05em]">{w.metric}</p>
        <Chip active>{w.metricLabel}</Chip>
      </div>
      <p className="mt-2 font-semibold">{w.name}</p>
      <p className="mt-1 line-clamp-2 text-sm text-graphite">{w.summary}</p>
      <Link
        href={`/work/${w.slug}`}
        className="font-label mt-auto inline-flex w-fit items-center gap-2 pt-3 text-xs font-medium uppercase tracking-[0.1em]"
      >
        Open
        <span className="grid size-6 place-items-center rounded-full bg-volt">
          <ArrowRight className="size-3.5" />
        </span>
      </Link>
    </>
  );
}

export function ResultsDeck({ intro }: { intro: ReactNode }) {
  const items = WORK;
  const n = items.length;
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<Array<HTMLElement | null>>([]);
  const counter = useRef<HTMLSpanElement>(null);
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      const pos = p * (n - 1); // 0 → first card on top, n-1 → last card on top
      cards.current.forEach((c, i) => {
        if (!c) return;
        const t = easeOut(Math.min(1, Math.max(0, pos - i + 1))); // 0 waiting below, 1 settled
        const under = Math.min(3, Math.max(0, pos - i)); // cards stacked on top of this one
        const y = (1 - t) * 115;
        const rot = TILT[i % TILT.length] * (0.3 + (1 - t) * 3);
        const scale = 1 - under * 0.045;
        c.style.transform = `translate3d(0, calc(${y.toFixed(2)}% - ${(under * 16).toFixed(1)}px), 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        c.style.filter = under > 0.01 ? `brightness(${(1 - under * 0.07).toFixed(3)})` : '';
      });
      if (counter.current) counter.current.textContent = String(Math.min(n, Math.round(pos) + 1)).padStart(2, '0');
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, n]);

  if (reduced) {
    return (
      <Container className="py-24">
        {intro}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((w, i) => (
            <article key={w.slug} className="flex h-[480px] flex-col rounded-2xl border border-line bg-mist p-4">
              <ResultCard w={w} i={i} total={n} />
            </article>
          ))}
        </div>
      </Container>
    );
  }

  return (
    <div ref={wrap} className="relative" style={{ height: `${n * 75 + 40}vh` }}>
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden">
        <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            {intro}
            <p className="font-label mt-6 text-xs uppercase tracking-[0.12em] text-graphite" aria-hidden>
              Result <span ref={counter}>01</span> / {String(n).padStart(2, '0')}
            </p>
          </div>
          <div className="relative mx-auto h-[min(500px,56svh)] w-full max-w-[420px]">
            {items.map((w, i) => (
              <article
                key={w.slug}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className="absolute inset-0 flex flex-col rounded-2xl border border-line bg-mist p-4 shadow-[0_24px_60px_-20px_rgba(10,10,10,0.35)] will-change-transform"
                style={{ zIndex: i + 1, transform: i === 0 ? `rotate(${TILT[0] * 0.3}deg)` : 'translate3d(0, 115%, 0)' }}
              >
                <ResultCard w={w} i={i} total={n} />
              </article>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}

/* Live log: rows arrive one by one once the panel is on screen. */
/* The night log: a rolling feed of what ran overnight. Every few seconds the list
   scrolls up one row and the newest entry (bottom) becomes the open one, shown in the
   detail card below. Pause, the arrow buttons, or the keyboard (up/down to move,
   right to step) take over. Runs only while on screen; still for reduced motion. */
const LOG_MS = 3000;
const LOG_ROWS = 6;
const LOG_ROW_H = 46;
const logAt = (n: number) => LIVE_LOG[((n % LIVE_LOG.length) + LIVE_LOG.length) % LIVE_LOG.length];

export function LiveLog() {
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(LOG_ROWS - 1);
  const [pick, setPick] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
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
      className="overflow-hidden rounded-xl border border-white/15 bg-ink/75 backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
    >
      <div className="flex items-end justify-between gap-4 border-b border-white/10 px-6 pb-4 pt-6">
        <p className="font-label flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-white">
          <span aria-hidden className="pulse-dot size-2 rounded-full bg-volt" /> Live · Tonight
        </p>
        <div data-reveal="fade" className="text-right">
          <Odometer value={(1286 + step - (LOG_ROWS - 1)).toLocaleString('en-US')} className="font-display block text-[34px] font-semibold leading-none tracking-[-0.04em] text-white" />
          <p className="font-label mt-2 text-[11.5px] uppercase tracking-[0.12em] text-white/75">Tasks tonight</p>
        </div>
      </div>

      <div className="overflow-hidden px-3 pt-2" style={{ height: LOG_ROWS * LOG_ROW_H + 8 }}>
        {/* Re-keyed every step: the whole list slides up one row, the new bottom row fades in. */}
        <ul key={step} className={cn(!reduced && 'log-shift')} style={{ '--row': `${LOG_ROW_H}px` } as CSSProperties}>
          {Array.from({ length: LOG_ROWS }, (_, k) => first + k).map((n, k) => {
            const row = logAt(n);
            const on = n === activeStep;
            return (
              <li key={n} className={cn(k === LOG_ROWS - 1 && !reduced && 'log-row')} style={{ height: LOG_ROW_H }}>
                <button
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setPick(n);
                  }}
                  className="flex size-full items-center gap-4 rounded-lg px-3 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <span
                    aria-hidden
                    className={cn('size-2 shrink-0 rounded-full transition-colors', on ? 'bg-volt shadow-[0_0_0_5px_rgb(255_214_10/0.2)]' : 'bg-white/45')}
                  />
                  <span className="font-label text-[12px] font-medium text-volt/85">{row.time}</span>
                  <span className={cn('min-w-0 flex-1 truncate text-[15.5px] font-medium', on ? 'text-volt' : 'text-white/90')}>{row.text}</span>
                  <span className={cn('font-label hidden text-[11.5px] uppercase tracking-[0.1em] sm:block', on ? 'text-volt' : 'text-white/70')}>
                    {row.tag}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div key={activeStep} className="log-row mx-3 mt-1 flex items-center gap-4 rounded-lg border border-volt/45 bg-volt/[0.04] p-4">
        <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-volt shadow-[0_0_0_5px_rgb(255_214_10/0.2)]" />
        <div className="min-w-0 flex-1">
          <p className="font-label text-[11.5px] uppercase tracking-[0.12em] text-white/70">
            <span className="mr-2 text-volt">{active.time}</span>Workflow
          </p>
          <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-white">{active.workflow}</p>
          <p className="font-label mt-1 text-[11px] uppercase tracking-[0.12em] text-white/50">Result</p>
          <p className="text-[14px] leading-snug text-white/80">{active.result}</p>
        </div>
        <Link
          href="/services/automation"
          aria-label={`How ${active.workflow.toLowerCase()} works`}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-volt text-ink transition-transform hover:scale-105"
        >
          <ArrowUpRight className="size-4" strokeWidth={2.2} />
        </Link>
      </div>

      <div className="flex items-center justify-between gap-4 px-3 pb-4 pt-3">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          <span aria-hidden className="grid size-4 place-items-center rounded-full border border-volt/60">
            <span className={cn('size-2 rounded-full bg-volt', paused && 'opacity-40')} />
          </span>
          {paused ? 'Play' : 'Pause'}
        </button>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Previous entry" onClick={() => move(-1)} className="grid size-8 place-items-center rounded-full text-white/80 hover:bg-white/10">
            ↑
          </button>
          <button type="button" aria-label="Next entry" onClick={() => move(1)} className="grid size-8 place-items-center rounded-full text-white/80 hover:bg-white/10">
            ↓
          </button>
          <span className="font-label ml-2 hidden text-[11px] uppercase tracking-[0.1em] text-white/50 lg:inline">To move, → to step</span>
        </div>
      </div>
    </div>
  );
}

/* Testimonials on the yellow band. Initials only until real clients approve their names.
   Auto-advances every 7s with a filling timer bar (paused on hover or focus, off for reduced motion);
   each new quote comes into focus word by word. */
const QUOTE_MS = 7000;
export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userDriven, setUserDriven] = useState(false);
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);
  const t = TESTIMONIALS[i];
  const pick = (next: number) => {
    setUserDriven(true);
    setI((next + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const auto = !reduced && !paused;

  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % TESTIMONIALS.length), QUOTE_MS);
    return () => window.clearTimeout(id);
  }, [auto, i]);

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-[380px_1fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div data-reveal="" className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
        <Image key={t.photo.src} src={t.photo.src} alt={t.photo.alt} fill sizes="380px" className="intro-photo object-cover" />
        <Toast time="Client" label={t.role.split(',')[0]} className="absolute bottom-4 left-4" />
      </div>
      <figure aria-live={userDriven ? 'polite' : 'off'} data-reveal="" style={{ '--delay': '120ms' } as CSSProperties}>
        <p className="font-label text-[11px] uppercase tracking-[0.14em] text-ink/70">Testimonial · Sample</p>
        <blockquote key={i} className="font-display mt-4 text-[clamp(1.5rem,2.8vw,2.3rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          {`“${t.quote}”`.split(' ').map((w, wi) => (
            <span key={wi} className="blur-word" style={{ '--w': wi } as CSSProperties}>
              {w}&nbsp;
            </span>
          ))}
        </blockquote>
        <figcaption className="mt-6">
          <p className="font-semibold">{t.name}</p>
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-ink/70">{t.role}</p>
        </figcaption>
        <div className="relative mt-8 h-0.5 bg-ink/15" aria-hidden>
          {auto ? <span key={i} className="timer-fill absolute inset-0 bg-ink" style={{ '--dur': `${QUOTE_MS}ms` } as CSSProperties} /> : null}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => pick(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                aria-pressed={idx === i}
                className={cn(
                  'font-label grid size-9 place-items-center rounded-full text-[11px]',
                  idx === i ? 'bg-ink text-white' : 'border border-ink/20 text-ink',
                )}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => pick(i - 1)} aria-label="Previous testimonial" className="grid size-9 place-items-center rounded-full bg-ink text-white">
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => pick(i + 1)} aria-label="Next testimonial" className="grid size-9 place-items-center rounded-full bg-ink text-white">
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </figure>
    </div>
  );
}

/* FAQ accordion; the big number on the photo follows the open question. */
export function Faq({ items, photo }: { items: { q: string; a: string }[]; photo?: Img }) {
  const [open, setOpen] = useState<number | null>(0);
  const shown = (open ?? 0) + 1;
  return (
    <div className={cn('grid gap-10', photo && 'lg:grid-cols-[340px_1fr]')}>
      {photo ? (
        <div className="relative hidden aspect-[3/4] overflow-hidden rounded-2xl bg-ink lg:block">
          <Image src={photo.src} alt="" fill sizes="340px" className="object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <p className="font-display absolute bottom-12 left-6 text-[7rem] font-semibold leading-none tracking-[-0.06em] text-white">
            {String(shown).padStart(2, '0')}
          </p>
          <p className="font-label absolute bottom-6 left-6 text-[11px] uppercase tracking-[0.12em] text-white/60">
            {String(shown).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · Question
          </p>
        </div>
      ) : null}
      <ul className="border-t border-line">
        {items.map((item, idx) => {
          const isOpen = open === idx;
          const id = `faq-${idx}`;
          return (
            <li key={item.q} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="flex w-full items-center gap-5 py-5 text-left"
                >
                  <span className="font-label text-[11px] text-graphite">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="flex-1 text-[17px] font-medium">{item.q}</span>
                  <span className={cn('grid size-7 shrink-0 place-items-center rounded-full transition-colors', isOpen ? 'bg-volt' : 'border border-line')}>
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>
              </h3>
              <div id={id} className={cn('grid transition-all duration-300', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <p className="overflow-hidden pb-0 pl-10 pr-12 text-graphite">
                  <span className="block pb-5">{item.a}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ChoiceRow({ label, options, value, set }: { label: string; options: string[]; value: string | null; set: (v: string) => void }) {
return (
  <div className="flex flex-wrap items-center gap-2">
    <span className="font-label mr-1 w-full text-[10.5px] uppercase tracking-[0.1em] text-graphite sm:w-32">{label}</span>
    {options.map((o) => (
      <button
        key={o}
        type="button"
        aria-pressed={value === o}
        onClick={() => set(o)}
        className={cn(
          'rounded-full border px-3 py-1 text-[13px] transition-colors',
          value === o ? 'border-volt bg-volt' : 'border-line bg-white hover:border-ink',
        )}
      >
        {o}
      </button>
    ))}
  </div>
);
}

/* Homepage booking teaser: picks carry over to the full booking page. */
export function BookTeaser() {
  const [type, setType] = useState<string | null>(null);
  const [need, setNeed] = useState<string | null>(null);
  const qs = new URLSearchParams();
  if (type) qs.set('type', type);
  if (need) qs.set('need', need);
  const href = `/book${qs.size ? `?${qs}` : ''}`;
  const picked = Number(Boolean(type)) + Number(Boolean(need));

  return (
    <div className="rounded-2xl border border-line bg-mist p-6 sm:p-7">
      <p className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.12em]">
        <span className="size-1.5 rounded-full bg-volt" /> Your brief
        <span className="text-graphite">{picked} / 2 picked</span>
      </p>
      <div className="mt-5 space-y-4">
        <ChoiceRow label="Business type" options={BUSINESS_TYPES.slice(0, 5)} value={type} set={setType} />
        <ChoiceRow label="What you need" options={NEEDS} value={need} set={setNeed} />
      </div>
      <Btn href={href} className="mt-6 w-full justify-between">
        Book a 20-minute call
      </Btn>
      <p className="font-label mt-4 text-[10.5px] uppercase tracking-[0.1em] text-graphite">No long-term contract · Live in 14 days</p>
    </div>
  );
}
