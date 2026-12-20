'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { cn } from './ui';

/**
 * The hero's live workflow: eleven automations we have built, in the order a
 * customer meets them, from first contact to the team that serves them. Each
 * pill names the chore; on its turn (or on hover or click) it flips to
 * "Automated" and says what happened instead.
 *
 * The whole path is always drawn faintly so visitors can see where to go next;
 * steps already run glow brighter, and the newest segment draws itself in.
 *
 * x/y are the pill's dot, in % of the hero. Four columns (x 8, 37, 64, 94) and
 * rows 11% apart (88px at the 800px minimum). An open card is about 80px tall and covers only its own
 * column band, so no open card ever sits on top of another pill. The path snakes
 * left to right, back right to left, then down the right edge, clear of the
 * headline in the bottom-left.
 */
const NODES = [
  { task: 'Find new prospects · B2B', time: '21:30', done: 'Prospects researched', text: 'Scored, with a first email to approve.', x: 8, y: 11, side: 'right' },
  { task: 'Reply to new leads · Solar', time: '21:42', done: 'Answered in under a second', text: 'Scored, assigned, escalated at 15 min.', x: 37, y: 11, side: 'right' },
  { task: 'Book appointments', time: '21:47', done: 'Booked by the voice agent', text: 'Book, move or cancel at any hour.', x: 94, y: 11, side: 'left' },
  { task: 'Move the client pipeline', time: '21:55', done: 'Pipeline moved itself', text: 'Folder, nudges and emails, once each.', x: 64, y: 22, side: 'right' },
  { task: 'Check stock on orders · Store', time: '22:03', done: 'Order confirmed and reserved', text: 'Checked before it is promised.', x: 37, y: 22, side: 'right' },
  { task: 'Answer support chats', time: '22:11', done: 'Answered on WhatsApp', text: 'From your policies. Refunds go to a person.', x: 8, y: 22, side: 'right' },
  { task: 'File client attachments', time: '22:19', done: 'Filed and confirmed', text: 'Named, saved to Drive and logged.', x: 37, y: 33, side: 'right' },
  { task: 'Chase unpaid invoices', time: '22:26', done: 'Reminder sent on policy', text: 'Stops the moment a customer disputes.', x: 94, y: 33, side: 'left' },
  { task: 'Approve supplier invoices', time: '22:34', done: 'Matched, then approved', text: 'Matched to its PO, posted to the books.', x: 94, y: 45, side: 'left' },
  { task: 'Screen job applicants', time: '22:41', done: 'Applicant screened', text: 'Scored against the job, interview booked.', x: 94, y: 57, side: 'left' },
  { task: 'Onboard new hires · Hotel', time: '22:50', done: 'New hire set up', text: 'Tasks and check-ins for the first 30 days.', x: 94, y: 69, side: 'left' },
] as const;

const CYCLE_MS = 4200;
const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

function curve(a: (typeof NODES)[number], b: (typeof NODES)[number], w: number, h: number) {
  // A soft arc that bows to one side of the straight line: upward between pills
  // in a row, outward between pills stacked in a column. Drawn in real pixels so
  // pathLength-based drawing stays exact at any hero size.
  const ax = (a.x / 100) * w, ay = (a.y / 100) * h, bx = (b.x / 100) * w, by = (b.y / 100) * h;
  const dx = bx - ax, dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  let px = dy / len, py = -dx / len;
  if (py > 0 || (py === 0 && px < 0)) [px, py] = [-px, -py];
  const bow = Math.min(len * 0.12, 36);
  const cx = (ax + bx) / 2 + px * bow, cy = (ay + by) / 2 + py * bow;
  return `M ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`;
}

export function HeroFlow() {
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM_QUERY).matches, () => false);
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number] | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height]));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // "Automate this" replaces the cursor anywhere in the hero (mouse only) and
  // goes away as soon as the pointer leaves it. Moved straight on the DOM so
  // pointer moves never re-render the hero.
  useEffect(() => {
    const hero = box.current?.parentElement;
    const el = tag.current;
    if (!hero || !el) return;
    hero.classList.add('hero-cursor');
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      el.dataset.on = '';
    };
    const hide = () => delete el.dataset.on;
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', hide);
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      hero.classList.remove('hero-cursor');
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', hide);
      window.removeEventListener('scroll', hide);
    };
  }, []);

  useEffect(() => {
    if (reduced || hovering) return;
    // A steady beat down the journey. The last step holds a little longer with
    // the whole trail drawn, then the run starts again from the top.
    const last = active === NODES.length - 1;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % NODES.length), last ? CYCLE_MS * 1.6 : CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [active, reduced, hovering]);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
      {size ? (
        <svg aria-hidden viewBox={`0 0 ${size[0]} ${size[1]}`} className="intro-toast absolute inset-0 size-full" style={{ '--step': 5 } as CSSProperties}>
          {/* The full path is always there: the road ahead as a faint dashed line so
              the next stop is easy to find, steps already run as a solid trail, and
              while a pill is hovered the segment to the next pill lights up. */}
          {NODES.slice(1).map((n, k) => {
            const ran = k + 1 <= active;
            const next = hovering && k === active;
            return (
              <path
                key={n.task}
                d={curve(NODES[k], n, size[0], size[1])}
                fill="none"
                stroke="var(--color-volt)"
                strokeWidth={1.5}
                strokeOpacity={next ? 0.85 : ran ? 0.5 : 0.4}
                strokeDasharray={ran || next ? undefined : '4 6'}
                className="transition-[stroke-opacity] duration-500"
              />
            );
          })}
          {/* The newest segment draws itself in on top. Keyed by step so it replays. */}
          {active > 0 ? (
            <path
              key={active}
              d={curve(NODES[active - 1], NODES[active], size[0], size[1])}
              pathLength={1}
              fill="none"
              stroke="var(--color-volt)"
              strokeWidth={1.75}
              strokeOpacity={0.95}
              className="flow-line"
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
            className={cn('intro-toast absolute', on ? 'z-20' : 'z-0')}
            style={{ left: `${n.x}%`, top: `${n.y}%`, '--step': i * 0.35 } as CSSProperties}
          >
            <span
              aria-hidden
              className={cn(
                'absolute top-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500',
                on ? 'bg-volt shadow-[0_0_0_6px_rgb(255_214_10/0.18)]' : ran ? 'bg-volt/55' : 'bg-white/70',
              )}
            />
            <button
              type="button"
              aria-expanded={on}
              aria-label={`${n.task}. Automated: ${n.done}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => {
                setActive(i);
                setHovering(true);
              }}
              onPointerLeave={() => setHovering(false)}
              onFocus={() => setActive(i)}
              className={cn(
                'pointer-events-auto absolute -top-[18px] block cursor-pointer overflow-hidden rounded-md border text-left backdrop-blur-md transition-[border-color,width,background-color] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt',
                n.side === 'right' ? 'left-6' : 'right-6',
                // Open card is solid so pills it covers never show through its copy.
                on ? 'w-[320px] border-volt/60 bg-ink shadow-2xl shadow-black/50' : 'w-max border-white/15 bg-ink/75 hover:bg-ink/85',
              )}
            >
              {/* Closed: the chore. Open: the same slot flips to "Automated". Both share one grid cell. */}
              <p className="font-label grid whitespace-nowrap px-3 py-2 text-[11.5px] font-medium uppercase tracking-[0.08em]">
                <span
                  className={cn(
                    'col-start-1 row-start-1 flex items-center gap-2 text-white transition-[opacity,translate] duration-400',
                    on ? '-translate-y-2 opacity-0' : 'opacity-100',
                  )}
                >
                  <span aria-hidden className={cn('size-2.5 rounded-sm border transition-colors duration-500', ran ? 'border-volt bg-volt/80' : 'border-white/50')} />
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
              <div
                className={cn(
                  'pointer-events-none grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                {/* Zero width while closed so the hidden copy never stretches the pill. */}
                <div className={cn('overflow-hidden', on ? 'w-[318px]' : 'w-0')}>
                  <div className="flex items-center gap-3 px-3 pb-2">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[17px] font-semibold leading-[1.2] tracking-[-0.02em] text-white">{n.done}</p>
                      <p className="truncate text-[12.5px] leading-[1.35] text-white/75">{n.text}</p>
                    </div>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-volt text-ink">
                      <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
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
