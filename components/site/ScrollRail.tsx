'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { scrollToPosition, useHydratedReducedMotion } from '@/lib/site/motion';
import { RailArrow } from './RailArrow';

/** The menu's height. The rail holds still just below it (--rail-top in globals.css). */
const MENU = 80;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * A row of cards that holds still while the page scrolls, and slides right to left until
 * the last card has been seen. The spacer under the stage is as tall as the row is long,
 * so a pixel scrolled is a pixel moved. The sizes are plain CSS (.scroll-rail), which is
 * also where it falls back to a row you swipe: on short screens and with reduced motion.
 */
export function ScrollRail({
  label,
  noun,
  count,
  children,
}: {
  label: string;
  noun: string;
  count: number;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number; from: number; at: number } | null>(null);
  const reduced = useHydratedReducedMotion();

  const progress = useMotionValue(0);
  const transform = useMotionTemplate`translate3d(calc(${progress} * -1 * var(--rail-run)), 0, 0)`;
  const [place, setPlace] = useState({ current: 1, atStart: true, atEnd: false });

  /** Where the slide starts and ends on the page. Null while the row is one you swipe. */
  const range = useCallback(() => {
    const run = spacer.current?.offsetHeight ?? 0;
    if (!root.current || run < 1) return null;
    const start = root.current.getBoundingClientRect().top + window.scrollY - MENU;
    return { start, end: start + run, run };
  }, []);

  const sync = useCallback(() => {
    const el = view.current;
    if (!el) return;
    const slide = range();
    const swipeRoom = el.scrollWidth - el.clientWidth;
    const p = slide
      ? clamp((window.scrollY - slide.start) / slide.run, 0, 1)
      : swipeRoom > 0
        ? clamp(el.scrollLeft / swipeRoom, 0, 1)
        : 0;
    progress.set(p);

    const next = {
      current: Math.round(p * (count - 1)) + 1,
      atStart: p <= 0.002,
      atEnd: p >= 0.998,
    };
    setPlace((old) =>
      old.current === next.current && old.atStart === next.atStart && old.atEnd === next.atEnd ? old : next,
    );
  }, [count, progress, range]);

  useEffect(() => {
    const el = view.current;
    if (!el) return;
    // Also fires once on observe, which sets the first position.
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);

    // A sideways trackpad swipe moves the row too, by scrolling the page the same distance.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const slide = range();
      if (!slide || window.scrollY < slide.start - 1 || window.scrollY > slide.end + 1) return;
      e.preventDefault();
      scrollToPosition(clamp(window.scrollY + e.deltaX, slide.start, slide.end), { immediate: true });
    };
    el.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      el.removeEventListener('wheel', onWheel);
    };
  }, [range, sync]);

  /** The width of one card and the gap after it. */
  const cardStep = () => {
    const [first, second] = [...(row.current?.children ?? [])] as HTMLElement[];
    return first && second ? second.offsetLeft - first.offsetLeft : 0;
  };

  /** Slides to the card nearest to a distance along the row. */
  const slideTo = (distance: number) => {
    const slide = range();
    const step = cardStep();
    if (!slide || !step) return;
    scrollToPosition(slide.start + clamp(Math.round(distance / step) * step, 0, slide.run));
  };

  const move = (direction: 1 | -1) => {
    const slide = range();
    const step = cardStep();
    if (!slide) {
      view.current?.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    const at = clamp(window.scrollY - slide.start, 0, slide.run) / step;
    // From between two cards, go to the next whole one rather than past it.
    slideTo((direction > 0 ? Math.floor(at + 0.05) + 1 : Math.ceil(at - 0.05) - 1) * step);
  };

  /** Tabbing to a card that is off to the side brings it into view. */
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const slide = range();
    if (!slide || !view.current || !e.target.matches(':focus-visible')) return;
    const card = ([...(row.current?.children ?? [])] as HTMLElement[]).find((c) => c.contains(e.target));
    if (!card) return;
    const box = card.getBoundingClientRect();
    const frame = view.current.getBoundingClientRect();
    if (window.scrollY >= slide.start && window.scrollY <= slide.end && box.left >= frame.left && box.right <= frame.right)
      return;
    slideTo(card.offsetLeft - ((row.current?.firstElementChild as HTMLElement | null)?.offsetLeft ?? 0));
  };

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'touch' || !range()) return;
    swipe.current = { x: e.clientX, y: e.clientY, from: window.scrollY, at: e.timeStamp };
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    const slide = range();
    if (!swipe.current || !slide || swipe.current.from < slide.start || swipe.current.from > slide.end) return;
    const moved = swipe.current.x - e.clientX;
    if (Math.abs(moved) < 6) return;
    scrollToPosition(clamp(swipe.current.from + moved, slide.start, slide.end), { immediate: true });
  };

  const onPointerUp = (e: ReactPointerEvent) => {
    const start = swipe.current;
    const slide = range();
    swipe.current = null;
    if (!start || !slide) return;
    const moved = start.x - e.clientX;
    if (Math.abs(moved) < 24 || Math.abs(moved) < Math.abs(start.y - e.clientY)) return;
    // A quick flick carries on for a moment, then rests on a card.
    const speed = moved / Math.max(1, e.timeStamp - start.at);
    slideTo(clamp(start.from - slide.start, 0, slide.run) + moved + speed * 220);
  };

  return (
    <div ref={root} className="scroll-rail" style={{ '--rail-count': count } as CSSProperties}>
      <div className="scroll-rail-stage">
        <div
          ref={view}
          role="group"
          aria-label={label}
          onScroll={sync}
          onFocus={onFocus}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipe.current = null;
          }}
          // Lenis cancels swipes that drift off horizontal. Vertical scrolling still reaches the page.
          data-lenis-prevent-horizontal=""
          className="scroll-rail-view no-scrollbar py-1"
        >
          <motion.div ref={row} style={{ transform }} className="scroll-rail-row">
            {children}
          </motion.div>
        </div>

        <div className="mt-4 flex min-h-11 shrink-0 items-center gap-4 sm:gap-6">
          <p className="shrink-0 text-[14px] tabular-nums text-dim">
            <span className="text-fg">{place.current}</span> of {count} <span className="max-sm:sr-only">{noun}s</span>
          </p>
          <div aria-hidden className="h-px flex-1 bg-fg/16">
            <motion.div style={{ scaleX: progress }} className="h-[3px] origin-left -translate-y-px bg-accent" />
          </div>
          <div className="flex shrink-0 gap-2">
            <RailArrow label="Previous" icon={ArrowLeft} disabled={place.atStart} onClick={() => move(-1)} />
            <RailArrow label="Next" icon={ArrowRight} disabled={place.atEnd} onClick={() => move(1)} />
          </div>
        </div>
      </div>
      <div ref={spacer} aria-hidden className="scroll-rail-spacer" />
    </div>
  );
}
