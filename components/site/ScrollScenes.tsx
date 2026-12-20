'use client';

import Image from 'next/image';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { PROCESS } from '@/lib/site/content';
import { Chip, cn } from './ui';

const RM_QUERY = '(prefers-reduced-motion: reduce)';
const WIDE_QUERY = '(min-width: 768px)';
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function subscribeQueries(cb: () => void) {
  const qs = [window.matchMedia(RM_QUERY), window.matchMedia(WIDE_QUERY)];
  qs.forEach((q) => q.addEventListener('change', cb));
  return () => qs.forEach((q) => q.removeEventListener('change', cb));
}
const reducedNow = () => window.matchMedia(RM_QUERY).matches;
/** Pinned scenes only make sense on a wide screen with motion allowed. */
const pinnedNow = () => window.matchMedia(WIDE_QUERY).matches && !reducedNow();

/** Calls `update` at most once a frame while the page scrolls or resizes. */
function useScrollFrame(update: () => void, enabled: boolean) {
  const fn = useRef(update);
  useEffect(() => {
    fn.current = update;
  });
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      fn.current();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled]);
}

/**
 * A statement that lights up word by word as it scrolls through the screen,
 * like reading along. `highlight` is the closing phrase on the yellow band.
 */
export function ScrollWords({ text, highlight, className }: { text: string; highlight: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const last = useRef(-1);
  const reduced = useSyncExternalStore(subscribeQueries, reducedNow, () => false);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>('[data-w]');
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 when the top of the text reaches 85% down the screen, 1 when its bottom passes 45%.
    const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.4));
    const lit = p * words.length;
    const key = Math.round(lit * 12);
    if (key === last.current) return;
    last.current = key;
    words.forEach((w, i) => {
      w.style.opacity = String(0.16 + 0.84 * clamp(lit - i));
    });
  }, !reduced);

  const plain = text.split(' ');
  const hl = highlight.split(' ');
  return (
    <p ref={ref} className={className}>
      {plain.map((w, i) => (
        <span key={`p${i}`} data-w className="scroll-word">
          {w}{' '}
        </span>
      ))}
      <span className="hl text-ink">
        {hl.map((w, i) => (
          <span key={`h${i}`} data-w className="scroll-word">
            {w}
            {i < hl.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </p>
  );
}

/**
 * Homepage process: the section pins and the five steps slide past sideways as
 * you scroll, with a timeline that fills underneath. Phones and reduced motion
 * get a swipeable row of cards instead.
 */
export function ProcessScroll() {
  const pinned = useSyncExternalStore(subscribeQueries, pinnedNow, () => false);
  return pinned ? <ProcessPinned /> : <ProcessRow />;
}

function ProcessPinned() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const steps = useRef<Array<HTMLLIElement | null>>([]);
  const active = useRef(-1);
  const n = PROCESS.length;

  useScrollFrame(() => {
    const w = wrap.current;
    const s = stage.current;
    const t = track.current;
    if (!w || !s || !t) return;
    const r = w.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - s.clientHeight));
    t.style.transform = `translate3d(${-p * (t.scrollWidth - s.clientWidth)}px,0,0)`;
    if (fill.current) fill.current.style.transform = `scaleX(${p})`;
    const a = Math.min(n - 1, Math.round(p * (n - 1)));
    if (a !== active.current) {
      active.current = a;
      steps.current.forEach((el, i) => el?.toggleAttribute('data-active', i === a));
    }
  }, true);

  return (
    <div ref={wrap} style={{ height: `${n * 65 + 40}vh` }} className="relative mt-12">
      <div ref={stage} className="on-dark sticky top-16 h-[calc(100svh-4rem)] overflow-hidden bg-ink">
        <div ref={track} className="flex h-full will-change-transform">
          {PROCESS.map((step, i) => (
            <article key={step.title} className="relative h-full w-[min(78vw,1000px)] shrink-0 overflow-hidden border-r border-white/10">
              <Image src={step.photo.src} alt="" fill sizes="78vw" className="object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
              <p
                aria-hidden
                className="font-display absolute right-8 top-6 text-[clamp(8rem,17vw,15rem)] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_#FFD60A]"
              >
                {String(i + 1).padStart(2, '0')}
              </p>
              <div className="absolute bottom-28 left-8 max-w-md sm:left-12">
                <div className="flex items-center gap-3">
                  <Chip active>{step.week}</Chip>
                  <span className="font-label text-[11px] uppercase tracking-[0.12em] text-white/60">
                    Step {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-white">{step.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-white/75">{step.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 px-8 pb-7 sm:px-12">
          <div className="relative h-px bg-white/20">
            <span ref={fill} className="absolute inset-0 origin-left scale-x-0 bg-volt" />
          </div>
          <ol className="mt-4 grid grid-cols-5">
            {PROCESS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                className="group/step"
              >
                <span className="font-label inline-block rounded-full px-2 py-0.5 text-[10.5px] uppercase tracking-[0.1em] text-white/50 transition-colors group-data-[active]/step:bg-volt group-data-[active]/step:text-ink">
                  {s.week}
                </span>
                <p className="mt-1 text-sm font-medium text-white/60 transition-colors group-data-[active]/step:text-white">{s.title}</p>
              </li>
            ))}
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
          <article key={step.title} className="group relative aspect-[4/5] w-[78vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink">
            <Image src={step.photo.src} alt="" fill sizes="300px" className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <p
              aria-hidden
              className="font-display absolute left-5 top-3 text-[5.5rem] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_#FFD60A]"
            >
              {String(i + 1).padStart(2, '0')}
            </p>
            <div className="absolute inset-x-5 bottom-5">
              <Chip active>{step.week}</Chip>
              <h3 className="mt-3 text-2xl font-semibold text-white">{step.title}</h3>
              <p className="mt-1 text-sm text-white/75">{step.text}</p>
            </div>
          </article>
        ))}
      </div>
      <ol className={cn('mx-auto mt-6 grid max-w-[1240px] grid-cols-5 border-t border-line px-5 sm:px-8')}>
        {PROCESS.map((s) => (
          <li key={s.title} className="pt-4">
            <p className="font-label text-[10.5px] uppercase tracking-[0.1em] text-graphite">{s.week}</p>
            <p className="text-sm font-medium">{s.title}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
