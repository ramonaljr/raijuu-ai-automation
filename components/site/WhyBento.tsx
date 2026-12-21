'use client';

/**
 * Bento of small live demos for the homepage "Why" section.
 * Adapted from "Bento Features" by Caliper UI:
 * https://21st.dev/@sarmaasis/components/bento-features
 */

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, CalendarCheck, MessageSquareText, PhoneMissed } from 'lucide-react';
import { PHOTOS } from '@/lib/site/content';
import { EASE_OUT, SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { MediaReveal } from './MediaReveal';
import { ParallaxFrame } from './MotionPrimitives';
import { cn } from './ui';

const TILE =
  'relative flex flex-col justify-between overflow-hidden rounded-2xl border border-fg/14 bg-panel p-6 transition-colors duration-300 hover:border-fg/28';

function TileCopy({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-8">
      <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-fg">{title}</h3>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-dim">{children}</p>
    </div>
  );
}

/* One missed call, followed until it is a booking. */
const TRACE = [
  { Icon: PhoneMissed, time: '21:42:10', title: 'Missed call', text: 'You are on a job. It rings out.' },
  { Icon: MessageSquareText, time: '21:42:15', title: 'Text sent', text: '“Sorry we missed you. Need a hand with something?”' },
  { Icon: CalendarCheck, time: '21:47:02', title: 'Booked', text: 'Thursday, 10:00. It is on your calendar.' },
] as const;
const TRACE_MS = 1500;
/** Extra beats the finished trace stays on screen before it replays. */
const TRACE_HOLD = 3;

function CallTrace() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useHydratedReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(
      () => setTick((n) => (n + 1) % (TRACE.length + TRACE_HOLD)),
      TRACE_MS,
    );
    return () => window.clearInterval(t);
  }, [inView, reduced]);

  const reached = reduced ? TRACE.length - 1 : Math.min(tick, TRACE.length - 1);

  return (
    <div ref={ref} className={cn(TILE, 'lg:col-span-2')}>
      <div className="relative">
        <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-dim">Example lead</p>
        <div className="relative mt-6">
          {/* Track: vertical on phones, horizontal from sm up. */}
          <span
            aria-hidden
            className="absolute bottom-5 left-5 top-5 w-px bg-fg/14 sm:bottom-auto sm:left-5 sm:right-[calc(33.333%-1.25rem)] sm:top-5 sm:h-px sm:w-auto"
          >
            <motion.span
              className="absolute inset-0 origin-top bg-volt sm:hidden"
              initial={false}
              animate={{ scaleY: reached / (TRACE.length - 1) }}
              transition={reduced ? { duration: 0 } : { duration: 0.6, ease: EASE_OUT }}
            />
            <motion.span
              className="absolute inset-0 hidden origin-left bg-volt sm:block"
              initial={false}
              animate={{ scaleX: reached / (TRACE.length - 1) }}
              transition={reduced ? { duration: 0 } : { duration: 0.6, ease: EASE_OUT }}
            />
          </span>
          <ol className="relative grid gap-6 sm:grid-cols-3 sm:gap-5">
            {TRACE.map(({ Icon, time, title, text }, i) => {
              const on = i <= reached;
              return (
                <li key={title} className="flex gap-4 sm:block">
                  <span
                    aria-hidden
                    className={cn(
                      'grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-500',
                      on
                        ? 'border-volt bg-volt text-[#0b0d10]'
                        : 'border-fg/20 bg-panel text-dim',
                    )}
                  >
                    <Icon className="size-4.5" strokeWidth={2} />
                  </span>
                  <div className={cn('transition-opacity duration-500 sm:mt-4', on ? 'opacity-100' : 'opacity-45')}>
                    <p className="font-label text-[11px] tabular-nums text-dim">{time}</p>
                    <p className="mt-1 text-[16px] font-semibold text-fg">{title}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-fg/75">{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <TileCopy title="The callback happens without you">
        The reply goes out in seconds, while the caller still has their phone in hand.
      </TileCopy>
    </div>
  );
}

/* 24 cells, one per hour. Office hours stay grey, the rest light up. */
function HoursTile() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useHydratedReducedMotion();
  const lit = seen || reduced;

  return (
    <div ref={ref} className={TILE}>
      <div>
        <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-fg">24/7</p>
        <div aria-hidden className="mt-6 grid grid-cols-12 gap-1.5">
          {Array.from({ length: 24 }, (_, h) => {
            const office = h >= 9 && h < 17;
            return (
              <span
                key={h}
                className={cn(
                  'h-7 rounded-[5px] transition-colors duration-500',
                  !office && lit ? 'bg-volt' : 'bg-fg/12',
                )}
                style={{ transitionDelay: reduced ? '0ms' : `${h * 35}ms` }}
              />
            );
          })}
        </div>
        <p aria-hidden className="font-label mt-2.5 flex justify-between text-[10.5px] text-dim">
          <span>Midnight</span>
          <span>11 PM</span>
        </p>
      </div>
      <TileCopy title="Covers the hours you don’t">
        Grey is nine to five. Yellow is when your callers used to get voicemail.
      </TileCopy>
    </div>
  );
}

const RULES = ['Text back missed calls', 'Ask me before any refund', 'Request a review after a job'] as const;

function RulesTile() {
  const reduced = useHydratedReducedMotion();
  const [on, setOn] = useState<boolean[]>([true, true, false]);

  return (
    <div className={TILE}>
      <div className="space-y-2.5">
        {RULES.map((rule, i) => (
          <button
            key={rule}
            type="button"
            role="switch"
            aria-checked={on[i]}
            onClick={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))}
            className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-fg/14 bg-canvas/60 px-4 text-left text-[14px] text-fg transition-colors hover:border-fg/32"
          >
            {rule}
            <span
              aria-hidden
              className={cn(
                'flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200',
                on[i] ? 'justify-end bg-volt' : 'justify-start bg-fg/22',
              )}
            >
              <motion.span
                layout={!reduced}
                transition={SPRINGS.snappy}
                className={cn('size-5 rounded-full', on[i] ? 'bg-[#0b0d10]' : 'bg-[#f2f3ee]')}
              />
            </span>
          </button>
        ))}
      </div>
      <TileCopy title="You set the rules">Choose what runs alone and what waits for your OK. Try a switch.</TileCopy>
    </div>
  );
}

const PILLARS = [
  { name: 'Website', href: '/services/web-development' },
  { name: 'Funnel', href: '/services/funnels' },
  { name: 'Automation', href: '/services/automation' },
] as const;

function PartnerTile() {
  return (
    <div className={TILE}>
      <ul>
        {PILLARS.map((p) => (
          <li key={p.name} className="border-b border-fg/14 first:border-t">
            <Link
              href={p.href}
              className="group flex min-h-12 items-center justify-between py-2.5 text-fg transition-colors hover:text-accent"
            >
              <span className="font-display text-[22px] font-semibold tracking-[-0.03em]">{p.name}</span>
              <ArrowUpRight
                aria-hidden
                className="size-4.5 text-dim transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          </li>
        ))}
      </ul>
      <TileCopy title="Three jobs, one partner">
        The person who builds your site also wires up what happens after the click.
      </TileCopy>
    </div>
  );
}

export function WhyBento() {
  return (
    <div data-reveal="stagger" className="mt-14 grid gap-4 lg:grid-cols-3">
      <CallTrace />
      <div className="relative min-h-[300px]">
        <ParallaxFrame
          distance={24}
          className="!absolute inset-0 rounded-2xl border border-fg/14 bg-panel"
        >
          <MediaReveal img={PHOTOS.owner} variant="up" className="size-full" />
        </ParallaxFrame>
      </div>
      <HoursTile />
      <RulesTile />
      <PartnerTile />
    </div>
  );
}
