'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { cn } from './ui';

type HeroNode = {
  pillar: string;
  task: string;
  time: string;
  done: string;
  text: string;
  href: string;
  x: number;
  y: number;
  side: 'left' | 'right';
};

/**
 * Six non-overlapping interactive workflow pins spanning Web Development,
 * Funnels, and AI Automation. Positioned along the top band and right edge
 * so open cards never overlap one another or the hero headline in bottom-left.
 */
const NODES: readonly HeroNode[] = [
  {
    pillar: 'Web Development',
    task: 'Site chat · Clinic',
    time: '21:30',
    done: 'Enquiry captured in 2s',
    text: 'Answered hours, prices, and offered slots.',
    href: '/services/web-development',
    x: 6,
    y: 16,
    side: 'right',
  },
  {
    pillar: 'Funnels',
    task: 'Ad lead · Landing page',
    time: '21:34',
    done: 'Form scored and routed',
    text: 'Filtered by fit and synced to pipeline.',
    href: '/services/funnels',
    x: 37,
    y: 16,
    side: 'right',
  },
  {
    pillar: 'AI Automation',
    task: 'Missed call · Text back',
    time: '21:42',
    done: 'Replied in 4 seconds',
    text: 'Sent SMS reply with a booking link.',
    href: '/services/automation',
    x: 94,
    y: 16,
    side: 'left',
  },
  {
    pillar: 'AI Automation',
    task: 'Voice booking · After hours',
    time: '21:49',
    done: 'Slot locked on calendar',
    text: 'Booked Thu 10:00 with reminders queued.',
    href: '/services/automation',
    x: 94,
    y: 31,
    side: 'left',
  },
  {
    pillar: 'Funnels',
    task: 'Quote follow-up · Roofing',
    time: '22:08',
    done: 'Polite nudge queued',
    text: 'Checks in automatically until signed.',
    href: '/services/funnels',
    x: 94,
    y: 46,
    side: 'left',
  },
  {
    pillar: 'Web Development',
    task: 'Owner report · Night log',
    time: '22:24',
    done: 'Daily summary built',
    text: 'Leads, bookings, and spend on one screen.',
    href: '/work',
    x: 94,
    y: 61,
    side: 'left',
  },
];

const CYCLE_MS = 4000;

const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const useHydratedReducedMotion = () =>
  useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);

function curve(a: HeroNode, b: HeroNode, w: number, h: number) {
  const ax = (a.x / 100) * w;
  const ay = (a.y / 100) * h;
  const bx = (b.x / 100) * w;
  const by = (b.y / 100) * h;
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  let px = dy / len;
  let py = -dx / len;
  if (py > 0 || (py === 0 && px < 0)) {
    px = -px;
    py = -py;
  }
  const bow = Math.min(len * 0.12, 34);
  const cx = (ax + bx) / 2 + px * bow;
  const cy = (ay + by) / 2 + py * bow;
  return `M ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`;
}

export function HeroFlow() {
  const reduced = useHydratedReducedMotion();
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number] | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setSize([entry.contentRect.width, entry.contentRect.height]);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || hovering) return;
    const isLast = active === NODES.length - 1;
    const t = window.setTimeout(
      () => setActive((prev) => (prev + 1) % NODES.length),
      isLast ? CYCLE_MS * 1.45 : CYCLE_MS,
    );
    return () => window.clearTimeout(t);
  }, [active, reduced, hovering]);

  const current = NODES[active];

  return (
    <>
      {/* Desktop: interactive 6-node SVG-linked workflow overlay */}
      <div ref={box} className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
        {size ? (
          <svg
            aria-hidden
            viewBox={`0 0 ${size[0]} ${size[1]}`}
            className="intro-toast absolute inset-0 size-full"
            style={{ '--step': 4 } as CSSProperties}
          >
            {NODES.slice(1).map((node, k) => {
              const ran = k + 1 <= active;
              const next = hovering && k === active;
              const d = curve(NODES[k], node, size[0], size[1]);
              return (
                <path
                  key={node.task}
                  d={d}
                  fill="none"
                  stroke="#FFD60A"
                  strokeWidth={ran || next ? 1.5 : 1.25}
                  strokeOpacity={next ? 0.9 : ran ? 0.55 : 0.28}
                  strokeDasharray={ran || next ? undefined : '4 7'}
                  className="transition-[stroke-opacity] duration-500"
                />
              );
            })}
            {active > 0 ? (
              <motion.path
                key={active}
                d={curve(NODES[active - 1], NODES[active], size[0], size[1])}
                fill="none"
                stroke="#FFD60A"
                strokeWidth={2}
                strokeOpacity={0.95}
                initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={reduced ? { duration: 0 } : { duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              />
            ) : null}
          </svg>
        ) : null}

        {NODES.map((n, i) => {
          const on = i === active;
          const ran = i < active;
          return (
            <div
              key={n.task}
              className={cn('intro-toast absolute', on ? 'z-20' : 'z-10')}
              style={{ left: `${n.x}%`, top: `${n.y}%`, '--step': i * 0.4 } as CSSProperties}
              onMouseEnter={() => {
                setActive(i);
                setHovering(true);
              }}
              onMouseLeave={() => setHovering(false)}
            >
              {/* Node anchor dot with pulsing volt halo when active */}
              <span
                aria-hidden
                className={cn(
                  'absolute top-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500',
                  on
                    ? 'bg-volt shadow-[0_0_0_6px_rgba(255,214,10,0.22),0_0_20px_rgba(255,214,10,0.55)]'
                    : ran
                      ? 'bg-volt/65'
                      : 'bg-[#f2f3ee]/60',
                )}
              >
                {on && !reduced ? (
                  <span className="absolute inset-0 animate-ping rounded-full bg-volt/50 motion-reduce:hidden" />
                ) : null}
              </span>

              <div
                className={cn(
                  'pointer-events-auto absolute -top-[18px] overflow-hidden rounded-lg border backdrop-blur-md transition-[border-color,width,background-color,box-shadow] duration-500',
                  n.side === 'right' ? 'left-6' : 'right-6',
                  on
                    ? 'w-[308px] border-volt/65 bg-[#0b0d10]/95 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.72),0_0_0_1px_rgba(255,214,10,0.16)]'
                    : 'w-max border-[#f2f3ee]/16 bg-[#13161b]/82 hover:border-[#f2f3ee]/32 hover:bg-[#13161b]/95',
                )}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  aria-label={`${n.task}. Automated: ${n.done}`}
                  onClick={() => setActive(i)}
                  onFocus={() => {
                    setActive(i);
                    setHovering(true);
                  }}
                  onBlur={() => setHovering(false)}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-volt"
                >
                  <p className="font-label grid whitespace-nowrap px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.08em]">
                    <span
                      className={cn(
                        'col-start-1 row-start-1 flex items-center gap-2 text-[#f2f3ee] transition-[opacity,translate] duration-400',
                        on ? '-translate-y-2 opacity-0' : 'opacity-100',
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          'size-2 rounded-sm border transition-colors duration-500',
                          ran ? 'border-volt bg-volt/80' : 'border-[#f2f3ee]/45',
                        )}
                      />
                      {n.task}
                    </span>
                    <span
                      className={cn(
                        'col-start-1 row-start-1 flex items-center gap-2 text-volt transition-[opacity,translate] duration-400',
                        on ? 'opacity-100' : 'translate-y-2 opacity-0',
                      )}
                    >
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                      Automated · {n.time}
                    </span>
                  </p>
                </button>

                <div
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                    on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className={cn('overflow-hidden', on ? 'w-[306px]' : 'w-0')}>
                    <div className="flex items-center gap-3 px-3.5 pb-3 pt-0.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15.5px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#f2f3ee]">
                          {n.done}
                        </p>
                        <p className="mt-0.5 truncate text-[12.5px] leading-[1.35] text-[#9ea39e]">
                          {n.text}
                        </p>
                      </div>
                      <Link
                        href={n.href}
                        tabIndex={on ? 0 : -1}
                        aria-label={`Explore ${n.pillar}: ${n.done}`}
                        className="grid size-8 shrink-0 place-items-center rounded-full bg-volt text-[#0b0d10] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2f3ee]"
                      >
                        <ArrowUpRight className="size-4" strokeWidth={2.2} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet: compact active-workflow telemetry pill */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-10 px-5 sm:px-8 xl:hidden">
        <Link
          href={current.href}
          className="pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-full border border-[#f2f3ee]/16 bg-[#13161b]/82 px-3.5 py-2 backdrop-blur-md transition-colors hover:border-volt/50"
        >
          <span aria-hidden className="relative flex size-2 shrink-0">
            {!reduced ? (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt opacity-70 motion-reduce:hidden" />
            ) : null}
            <span className="relative inline-flex size-2 rounded-full bg-volt" />
          </span>
          <span className="font-label shrink-0 text-[10.5px] font-medium uppercase tracking-[0.1em] text-volt">
            {current.time}
          </span>
          <span className="min-w-0 truncate text-[12.5px] font-medium text-[#f2f3ee]">
            {current.done}
          </span>
          <ArrowUpRight aria-hidden className="size-3.5 shrink-0 text-volt" />
        </Link>
      </div>
    </>
  );
}
