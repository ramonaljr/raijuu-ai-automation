'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { animate, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
import { Check, ChevronsLeftRight } from 'lucide-react';
import type { Img } from '@/lib/site/content';
import { EASE_OUT, useHydratedReducedMotion } from '@/lib/site/motion';
import { cn } from './ui';

/**
 * The same job on both sides of the line: waiting on the left, done on the
 * right. x and y are percentages of the hero, so the pair swaps in place.
 * `phone` gives a job its own spot on small screens; without it the job waits
 * for md, or for lg when `lg` is set.
 */
type Job = { x: number; y: number; todo: string; done: string; phone?: [number, number]; lg?: boolean };

const JOBS: readonly Job[] = [
  { x: 11, y: 44, todo: 'Missed call, 21:42', done: 'Texted back', phone: [22, 43] },
  { x: 26, y: 51, todo: 'Quote not sent', done: 'Quote sent', lg: true },
  { x: 42, y: 46, todo: 'Invoice 14 days late', done: 'Reminder sent' },
  { x: 12, y: 58, todo: 'Web form waiting', done: 'Form answered' },
  { x: 27, y: 65, todo: '40 unread emails', done: 'Inbox sorted', phone: [21, 59] },
  { x: 40, y: 58, todo: 'Review not asked', done: 'Review requested', lg: true },
  { x: 65, y: 48, todo: 'Lead went quiet', done: 'Followed up', lg: true },
  { x: 83, y: 45, todo: 'No-show Thursday', done: 'Rebooked', phone: [77, 46] },
  { x: 66, y: 62, todo: 'Weekly report due', done: 'Report sent' },
  { x: 87, y: 61, todo: 'Contract unsigned', done: 'Contract signed', phone: [80, 59] },
];

const MIN = 6;
const MAX = 94;
const REST = 52;
const clamp = (v: number) => Math.min(MAX, Math.max(MIN, v));

function JobChips({ side }: { side: 'todo' | 'done' }) {
  return (
    <ul>
      {JOBS.map((job) => (
        <li
          key={job.todo}
          style={
            {
              '--x': `${job.x}%`,
              '--y': `${job.y}%`,
              '--px': `${job.phone?.[0] ?? job.x}%`,
              '--py': `${job.phone?.[1] ?? job.y}%`,
            } as CSSProperties
          }
          className={cn(
            'absolute left-[var(--px)] top-[var(--py)] md:left-[var(--x)] md:top-[var(--y)] -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] md:px-3.5 md:py-2 md:text-[13px] font-medium shadow-[0_10px_24px_-10px_var(--shade)]',
            job.phone ? (job.phone[1] > 50 ? 'hidden min-[380px]:flex' : 'flex') : job.lg ? 'hidden lg:flex' : 'hidden md:flex',
            side === 'todo' ? 'bg-raised text-fg' : 'bg-volt text-[#0b0d10]',
          )}
        >
          {side === 'todo' ? (
            <span aria-hidden className="size-2 rounded-full border-2 border-fg/45" />
          ) : (
            <Check aria-hidden className="size-3.5" strokeWidth={3} />
          )}
          {job[side]}
        </li>
      ))}
    </ul>
  );
}

/** Sized by .hero-photo so the laptop always starts below the headline. */
function DeskPhoto({ img }: { img: Img }) {
  return (
    <div className="hero-photo">
      <Image src={img.src} alt={img.alt} fill preload sizes="(max-aspect-ratio: 16/9) 178vh, 100vw" className="object-cover" />
    </div>
  );
}

/** Keeps the headline and copy readable. Sits under the chips in both layers. */
function Fades() {
  return (
    <>
      <div aria-hidden className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-canvas via-canvas/70 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[46%] lg:h-[36%] bg-gradient-to-t from-canvas via-canvas/85 to-transparent" />
    </>
  );
}

/**
 * Before/after hero. One motion value drives the clip on the "before" layer and
 * the handle, so dragging never re-renders React except when a job flips.
 */
export function HeroCompare({
  before,
  after,
  headline,
  children,
}: {
  before: Img;
  after: Img;
  headline: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const dragging = useRef(false);
  const reduced = useHydratedReducedMotion();
  const pos = useMotionValue(REST);
  const rest = useTransform(pos, (v) => 100 - v);
  const clipPath = useMotionTemplate`inset(0 ${rest}% 0 0)`;
  const left = useMotionTemplate`${pos}%`;
  const [value, setValue] = useState(REST);

  // Only the rounded value matters to the UI, so most frames bail out here.
  useMotionValueEvent(pos, 'change', (v) => setValue(Math.round(v)));

  // One sweep on load shows that the line moves. Any input cancels it.
  useEffect(() => {
    if (reduced) {
      pos.set(REST);
      return;
    }
    const run = animate(pos, [MAX, 38, REST], { duration: 2.6, delay: 0.5, ease: EASE_OUT, times: [0, 0.6, 1] });
    const stop = () => run.stop();
    const el = ref.current;
    el?.addEventListener('hero-grab', stop);
    return () => {
      el?.removeEventListener('hero-grab', stop);
      run.stop();
    };
  }, [pos, reduced]);

  const grab = () => ref.current?.dispatchEvent(new Event('hero-grab'));

  const moveTo = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) pos.set(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    grab();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const onPointerEnd = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next =
      e.key === 'ArrowLeft' || e.key === 'ArrowDown'
        ? pos.get() - 5
        : e.key === 'ArrowRight' || e.key === 'ArrowUp'
          ? pos.get() + 5
          : e.key === 'Home'
            ? MIN
            : e.key === 'End'
              ? MAX
              : null;
    if (next === null) return;
    e.preventDefault();
    grab();
    pos.set(clamp(next));
  };

  const done = JOBS.filter((job) => job.x > value).length;

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="hero-compare relative isolate flex min-h-[max(800px,100svh)] md:min-h-[max(700px,100svh)] flex-col overflow-clip bg-canvas"
    >
      {/* After: the calm desk, underneath. */}
      <div className="hero-layer absolute inset-0 -z-20">
        <DeskPhoto img={after} />
        <Fades />
        <JobChips side="done" />
      </div>

      {/* Before: the overloaded desk, clipped at the line. */}
      <motion.div style={{ clipPath }} className="hero-layer absolute inset-0 -z-20">
        <DeskPhoto img={before} />
        <Fades />
        <JobChips side="todo" />
      </motion.div>

      {/* The line and its handle. */}
      <motion.div style={{ left }} className="pointer-events-none absolute inset-y-0 z-10 w-0">
        <span aria-hidden className="absolute -left-px bottom-[26%] top-[42%] w-0.5 rounded-full bg-fg" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare the desk before and after automation"
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={value}
          aria-valuetext={`${done} of ${JOBS.length} jobs handled`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute top-[56%] grid size-16 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-pan-y select-none place-items-center rounded-full border-2 border-fg bg-volt text-[#0b0d10] shadow-[0_14px_34px_-10px_var(--shade)] transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <ChevronsLeftRight aria-hidden className="size-6" strokeWidth={2.25} />
        </div>
        <p aria-hidden className="absolute right-4 top-[68%] hidden whitespace-nowrap text-[13px] font-semibold text-fg sm:block">
          Before
        </p>
        <p aria-hidden className="absolute left-4 top-[68%] hidden whitespace-nowrap text-[13px] font-semibold text-fg sm:block">
          With Raijuu
        </p>
      </motion.div>

      <div className="hero-fade pointer-events-none relative z-20 flex flex-1 flex-col justify-between px-5 pb-10 pt-28 sm:px-8 lg:pb-12">
        <div className="text-center">{headline}</div>
        <div className="mx-auto flex w-full max-w-[1216px] flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="pointer-events-auto">{children}</div>
          <div className="intro-up hidden w-[230px] rounded-2xl border border-fg/14 bg-raised p-5 lg:block">
            <p className="font-display text-[44px] font-semibold leading-none tracking-[-0.04em] text-fg tabular-nums">
              {done}
              <span className="text-dim"> / {JOBS.length}</span>
            </p>
            <p className="mt-2 text-[14px] leading-snug text-dim">jobs off your desk. Drag the line to clear the rest.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
