'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus } from 'lucide-react';
import {
  BUSINESS_TYPES,
  LIVE_LOG,
  NEEDS,
  SERVICES,
  TESTIMONIALS,
  WORK,
  type Img,
} from '@/lib/site/content';
import { Btn, Chip, Toast, cn } from './ui';

/* Services: one row open at a time; hover or focus opens a row. */
export function ServicesRows() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="border-t border-line">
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

/* Results: stacked cards, the front card cycles through the work samples. */
export function ResultsStack() {
  const items = WORK.slice(0, 3);
  const [i, setI] = useState(0);
  const w = items[i];
  return (
    <div className="relative mx-auto h-[380px] w-full max-w-[460px]">
      {[2, 1].map((offset) => {
        const back = items[(i + offset) % items.length];
        return (
          <div
            key={offset}
            aria-hidden
            className="absolute inset-0 overflow-hidden rounded-2xl shadow-xl transition-transform duration-500"
            style={{ transform: `translate(${offset * 34}px, ${-offset * 22}px) rotate(${offset * 4}deg)` }}
          >
            <Image src={back.photo.src} alt="" fill sizes="460px" className="object-cover" />
          </div>
        );
      })}
      <article className="absolute inset-0 flex flex-col rounded-2xl border border-line bg-mist p-7 shadow-2xl">
        <div className="flex items-center gap-3">
          <p className="font-display text-6xl font-semibold tracking-[-0.05em]">{w.metric}</p>
          <Chip active>{w.metricLabel}</Chip>
        </div>
        <p className="mt-6 text-lg font-semibold">{w.name}</p>
        <p className="font-label mt-1 text-[11px] uppercase tracking-[0.1em] text-graphite">{w.services}</p>
        <p className="mt-4 text-graphite">{w.summary}</p>
        <div className="mt-auto flex items-center justify-between">
          <Link href={`/work/${w.slug}`} className="font-label inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.1em]">
            Open
            <span className="grid size-6 place-items-center rounded-full bg-volt">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setI((v) => (v + 1) % items.length)}
            className="font-label rounded-full border border-line bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-graphite hover:border-ink hover:text-ink"
          >
            Sample {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · Next
          </button>
        </div>
      </article>
    </div>
  );
}

/* Live log: rows arrive one by one once the panel is on screen. */
export function LiveLog() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
      <p className="font-label flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-volt">
        <span aria-hidden className="pulse-dot size-2 rounded-full bg-volt" /> Live · Tonight
      </p>
      <p className="mt-4 flex items-baseline gap-3">
        <span className="font-display text-5xl font-semibold tracking-[-0.04em] text-white">128</span>
        <span className="font-label text-xs uppercase tracking-[0.12em] text-white/60">Leads answered</span>
      </p>
      <ul className="font-label mt-6 space-y-1.5 text-[13px]" aria-label="Sample activity log">
        {LIVE_LOG.map((row, idx) => (
          <li
            key={row.time + row.text}
            className={cn(
              'flex items-center justify-between gap-3 rounded-lg px-3 py-2.5',
              row.highlight ? 'border border-volt/80 bg-volt/10 text-white' : 'text-white/80',
              shown ? 'log-row' : 'opacity-0',
            )}
            style={{ animationDelay: `${idx * 260}ms` }}
          >
            <span className="flex gap-4">
              <span className="text-white/50">{row.time}</span>
              {row.text}
            </span>
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-white/60">
              {row.tag}
            </span>
          </li>
        ))}
      </ul>
      <p className="font-label mt-5 text-[10.5px] uppercase tracking-[0.1em] text-white/40">Sample data</p>
    </div>
  );
}

/* Testimonials on the yellow band. Initials only until real clients approve their names. */
export function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (d: number) => setI((v) => (v + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[380px_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
        <Image key={t.photo.src} src={t.photo.src} alt={t.photo.alt} fill sizes="380px" className="object-cover" />
        <Toast time="Client" label={t.role.split(',')[0]} className="absolute bottom-4 left-4" />
      </div>
      <figure aria-live="polite">
        <p className="font-label text-[11px] uppercase tracking-[0.14em] text-ink/70">Testimonial · Sample</p>
        <blockquote className="font-display mt-4 text-[clamp(1.5rem,2.8vw,2.3rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
          “{t.quote}”
        </blockquote>
        <figcaption className="mt-6">
          <p className="font-semibold">{t.name}</p>
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-ink/70">{t.role}</p>
        </figcaption>
        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setI(idx)}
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
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-9 place-items-center rounded-full bg-ink text-white">
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-9 place-items-center rounded-full bg-ink text-white">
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
