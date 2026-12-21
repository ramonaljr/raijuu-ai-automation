'use client';

/**
 * Industry photos that expand on hover, tap or keyboard focus.
 * A row on desktop and a stack on phones: flex-grow drives both.
 * Adapted from "Hover Expand" by smoothui.dev:
 * https://21st.dev/@educalvolpz/components/hover-expand
 */

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '@/lib/site/content';
import { EASE_OUT, useHydratedReducedMotion } from '@/lib/site/motion';
import { cn } from './ui';

const ITEMS = INDUSTRIES.slice(0, 6);
const EXPANDED = 6;

export function IndustryPanels() {
  const [active, setActive] = useState(0);
  const reduced = useHydratedReducedMotion();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const step =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = Math.min(ITEMS.length - 1, Math.max(0, i + step));
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="mt-12 flex h-[780px] flex-col gap-2 lg:h-[540px] lg:flex-row">
      {ITEMS.map((ind, i) => {
        const isActive = i === active;
        return (
          <motion.div
            key={ind.slug}
            initial={false}
            animate={{ flexGrow: isActive ? EXPANDED : 1 }}
            transition={reduced ? { duration: 0 } : { type: 'spring', bounce: 0, duration: 0.55 }}
            style={{ flexBasis: 0 }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setActive(i);
            }}
            className={cn(
              'theme-dark relative min-h-0 min-w-0 overflow-hidden rounded-2xl border transition-colors duration-300',
              isActive ? 'border-volt/60' : 'border-fg/14',
            )}
          >
            <Image
              src={ind.photo.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 660px, 100vw"
              className={cn(
                'object-cover transition-opacity duration-500',
                isActive ? 'opacity-100' : 'opacity-45',
              )}
            />
            <div
              aria-hidden
              className={cn(
                'absolute inset-0 bg-gradient-to-t from-canvas to-transparent',
                isActive ? 'via-canvas/65' : 'via-canvas/35',
              )}
            />

            <button
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              aria-expanded={isActive}
              aria-controls={`industry-${ind.slug}`}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:!outline-offset-[-3px]"
            >
              <span className="sr-only">{ind.name}</span>
              <span
                aria-hidden
                className={cn(
                  'font-display absolute bottom-4 left-5 whitespace-nowrap text-[20px] font-semibold tracking-[-0.02em] text-fg transition-opacity duration-200 lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2 lg:rotate-180 lg:[writing-mode:vertical-rl]',
                  isActive ? 'opacity-0' : 'opacity-100 delay-150',
                )}
              >
                {ind.name}
              </span>
            </button>

            <div id={`industry-${ind.slug}`}>
              {isActive ? (
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.5, delay: 0.16, ease: EASE_OUT }}
                  className="pointer-events-none absolute bottom-0 left-0 w-[min(600px,calc(100vw-2.5rem))] p-5 sm:p-8"
                >
                  <h3 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-fg">
                    {ind.name}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-fg/82">{ind.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {ind.typicalWorkflows.map((w) => (
                      <li
                        key={w}
                        className="rounded-full border border-fg/20 bg-canvas/70 px-3 py-1.5 text-[13px] text-fg"
                      >
                        {w}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/industries#${ind.slug}`}
                    className="group pointer-events-auto mt-5 inline-flex min-h-11 items-center gap-2.5 text-[14px] font-medium text-accent"
                  >
                    How it works
                    <span className="sr-only">for {ind.name}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </motion.div>
              ) : null}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
