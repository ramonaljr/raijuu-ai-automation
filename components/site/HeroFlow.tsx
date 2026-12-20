'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import type React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from './ui';

/**
 * The hero's live workflow: five event nodes float over the photo. Every few
 * seconds one expands to say what just ran, and a thin volt line draws from
 * the node that ran before it. x/y are the node's dot, in % of the hero.
 */
const NODES = [
  { time: '21:42', event: 'New lead captured', title: 'Lead capture', text: 'Every form, call and DM lands in one inbox, source attached.', x: 37, y: 13, side: 'right' },
  { time: '21:44', event: 'Quote sent · Contractor', title: 'Quotes', text: 'Estimates go out from the site visit form, with a nudge if they sit.', x: 60, y: 19, side: 'right' },
  { time: '21:47', event: 'Call booked', title: 'Booking', text: 'Leads pick a slot on your calendar. No back and forth.', x: 93, y: 12, side: 'left' },
  { time: '21:52', event: 'Text reply sent', title: 'Instant reply', text: 'Missed calls and forms get a text back in seconds.', x: 37, y: 31, side: 'right' },
  { time: '21:58', event: 'Order shipped · Store', title: 'E-commerce', text: 'Order updates, abandoned cart nudges and restock alerts on autopilot.', x: 93, y: 25.5, side: 'left' },
  { time: '22:05', event: 'Client docs in · CPA', title: 'Client intake', text: 'Tax docs and signed letters collected, with reminders until they land.', x: 60, y: 46, side: 'right' },
  { time: '22:10', event: 'Review request sent', title: 'Follow-up', text: 'Reminders, no-show nudges and review asks go out alone.', x: 93, y: 39, side: 'left' },
  { time: '22:18', event: 'Proposal signed · Consulting', title: 'Onboarding', text: 'A signed proposal sends the invoice, welcome email and kickoff link.', x: 93, y: 52.5, side: 'left' },
  { time: '22:31', event: 'Win-back offer sent · Retail', title: 'Repeat visits', text: 'Customers who went quiet get a timed offer to come back in.', x: 93, y: 66, side: 'left' },
] as const;

const CYCLE_MS = 4200;
const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

function curve(a: (typeof NODES)[number], b: (typeof NODES)[number], w: number, h: number) {
  // A loose arc that bows upward between the two dots, like the reference's connector.
  // Drawn in real pixels so pathLength-based drawing stays exact at any hero size.
  const ax = (a.x / 100) * w, ay = (a.y / 100) * h, bx = (b.x / 100) * w, by = (b.y / 100) * h;
  const mx = (ax + bx) / 2;
  const lift = Math.min(ay, by) - h * 0.12;
  return `M ${ax} ${ay} C ${mx} ${lift}, ${mx} ${lift}, ${bx} ${by}`;
}

export function HeroFlow() {
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);
  const [active, setActive] = useState(NODES.length - 1);
  const [hovering, setHovering] = useState(false);
  const prev = (active - 1 + NODES.length) % NODES.length;
  const box = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  // Cursor label: moved straight on the DOM so pointer moves never re-render the hero.
  const moveTag = (e: React.PointerEvent) => {
    const el = tag.current;
    if (!el || e.pointerType !== 'mouse') return;
    el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    el.dataset.on = '';
  };
  const hideTag = () => {
    if (tag.current) delete tag.current.dataset.on;
  };
  const [size, setSize] = useState<[number, number] | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height]));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || hovering) return;
    // First switch waits for the intro to finish; after that, a steady beat.
    const t = window.setTimeout(() => setActive((i) => (i + 1) % NODES.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [active, reduced, hovering]);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
      {size ? (
        <svg aria-hidden viewBox={`0 0 ${size[0]} ${size[1]}`} className="intro-toast absolute inset-0 size-full" style={{ '--step': 5 } as CSSProperties}>
          <path
            key={active}
            d={curve(NODES[prev], NODES[active], size[0], size[1])}
            pathLength={1}
            fill="none"
            stroke="var(--color-volt)"
            strokeWidth={1.5}
            strokeOpacity={0.85}
            className="flow-line"
          />
        </svg>
      ) : null}
      {NODES.map((n, i) => {
        const on = i === active;
        return (
          <div
            key={n.event}
            className={cn('intro-toast absolute', on ? 'z-20' : 'z-0')}
            style={{ left: `${n.x}%`, top: `${n.y}%`, '--step': i * 0.5 } as CSSProperties}
          >
            <span
              aria-hidden
              className={cn(
                'absolute top-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500',
                on ? 'bg-volt shadow-[0_0_0_6px_rgb(255_214_10/0.18)]' : 'bg-white/70',
              )}
            />
            <button
              type="button"
              aria-expanded={on}
              aria-label={`${n.title}: ${n.event}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => {
                setActive(i);
                setHovering(true);
              }}
              onPointerMove={moveTag}
              onPointerLeave={() => {
                hideTag();
                setHovering(false);
              }}
              onFocus={() => setActive(i)}
              className={cn(
                'pointer-events-auto absolute -top-[18px] block cursor-pointer [@media(pointer:fine)]:cursor-none overflow-hidden rounded-md border bg-ink/75 text-left backdrop-blur-md transition-[border-color,width,background-color] duration-500 hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt',
                n.side === 'right' ? 'left-6' : 'right-6',
                on ? 'w-[300px] border-volt/60' : 'w-max border-white/15',
              )}
            >
              <p className="font-label whitespace-nowrap px-3 py-2 text-[11.5px] font-medium uppercase tracking-[0.08em] text-white">
                <span className="mr-2 text-volt">{n.time}</span>
                {n.event}
              </p>
              <div
                className={cn(
                  'pointer-events-none grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                {/* Zero width while closed so the hidden copy never stretches the pill. */}
                <div className={cn('overflow-hidden', on ? 'w-[298px]' : 'w-0')}>
                  <div className="flex items-center gap-3 px-3 pb-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-[19px] font-semibold tracking-[-0.02em] text-white">{n.title}</p>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-white/75">{n.text}</p>
                    </div>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-volt text-ink">
                      <ArrowUpRight className="size-4" strokeWidth={2.2} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </div>
        );
      })}
      <div
        ref={tag}
        aria-hidden
        className="font-label pointer-events-none fixed left-0 top-0 z-[60] scale-75 whitespace-nowrap rounded-full bg-volt px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-ink opacity-0 transition-[opacity,scale] duration-200 data-[on]:scale-100 data-[on]:opacity-100"
      >
        Automate this
      </div>
    </div>
  );
}
