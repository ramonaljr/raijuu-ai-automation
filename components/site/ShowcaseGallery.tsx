'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  GalleryHorizontal,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';
import { SPRINGS, useHydratedReducedMotion } from '@/lib/site/motion';
import { cardSpans, type CardSpan } from '@/lib/site/showcase-layout';
import { DemoMotion } from './DemoMotion';
import { RailArrow } from './RailArrow';
import { ScrollRail } from './ScrollRail';
import { cn } from './ui';

export type GalleryView = 'grid' | 'rail';

const focusCls = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** Zero-rerender pointer sheen writing --mx/--my straight to the DOM node. */
export function handleSpotlightMove(e: ReactPointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

/** A row of options with a sliding volt pill behind the active one. */
export function PillSwitch<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: T; label: string; icon?: ReactNode }[];
  value: T;
  onChange: (id: T) => void;
}) {
  const uid = useId();
  const reduced = useHydratedReducedMotion();

  return (
    <div
      role="group"
      aria-label={label}
      className="grid shrink-0 grid-cols-2 gap-1 rounded-2xl border border-fg/14 bg-canvas p-1 sm:inline-flex sm:flex-nowrap sm:items-center sm:rounded-full"
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              'relative cursor-pointer rounded-xl px-3 py-2 text-center text-[12px] font-medium whitespace-nowrap transition-colors sm:rounded-full sm:px-4 sm:text-[12.5px]',
              focusCls,
              active ? 'text-[#0b0d10]' : 'text-dim hover:text-fg',
            )}
          >
            {active ? (
              <motion.span
                layoutId={`${uid}-pill`}
                transition={reduced ? { duration: 0 } : SPRINGS.snappy}
                className="absolute inset-0 rounded-xl bg-[#FFD60A] sm:rounded-full"
              />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {option.icon}
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const VIEWS = [
  { id: 'grid', label: 'Grid', icon: <LayoutGrid aria-hidden className="size-3.5" /> },
  { id: 'rail', label: 'Rail', icon: <GalleryHorizontal aria-hidden className="size-3.5" /> },
] as const;

/** The panel above a gallery: what is showing, the gallery's own switch, and Grid or Rail. */
export function ShowcaseControls({
  icon: Icon,
  eyebrow,
  description,
  view,
  onViewChange,
  children,
  footer,
}: {
  icon: LucideIcon;
  eyebrow: string;
  description: string;
  view: GalleryView;
  onViewChange: (view: GalleryView) => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div data-reveal="" className="flex flex-col gap-5 rounded-2xl border border-fg/14 bg-panel/75 p-4 sm:p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Icon aria-hidden className="size-3.5 text-accent" />
            <span className="font-label text-[10.5px] font-medium uppercase tracking-[0.12em] text-dim">{eyebrow}</span>
          </div>
          <p className="mt-1.5 text-[14.5px] text-fg/85" aria-live="polite">
            {description}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {children}
          <PillSwitch label="Layout" options={VIEWS} value={view} onChange={onViewChange} />
        </div>
      </div>
      {footer}
    </div>
  );
}

function WindowChrome({ path, accentHex }: { path: string; accentHex: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 bg-[#111318] px-3.5 py-2.5">
      <div aria-hidden className="flex shrink-0 items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full" style={{ backgroundColor: accentHex, opacity: 0.9 }} />
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/10 bg-black/35 px-2.5 py-1">
        <span className="font-label truncate text-[10.5px] tracking-[0.04em] text-white/72">raijuu.ai{path}</span>
      </div>
      <ExternalLink
        aria-hidden
        className="size-3.5 shrink-0 text-white/45 transition-colors group-hover/card:text-[#FFD60A]"
      />
    </div>
  );
}

/** Pages of this site use the router. Live demos and code open in a new tab. */
function CardLink({
  href,
  newTab,
  label,
  className,
  children,
}: {
  href: string;
  newTab?: boolean;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return newTab ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  );
}

export type ShowcaseCardData = {
  id: string;
  /** Shown in the card's address bar. */
  path: string;
  href: string;
  /** Set when the card's page is a live demo outside this site's router. */
  newTab?: boolean;
  accentHex: string;
  image: { src: string; alt: string };
  /** Plays over the picture on hover: a recording, and a tall picture for touch. */
  motion?: { clip: string; page: string };
  /** Where the picture goes, and the pill shown on it. */
  launch: { href: string; label: string; ariaLabel: string };
  /** Replaces the accent dot beside the eyebrow. */
  mark?: ReactNode;
  eyebrow: string;
  number: string;
  title: string;
  badge?: string;
  summary: string;
  tags: readonly string[];
  /** The large button on wide cards. */
  action: { href: string; label: string };
  links: readonly { href: string; label: string; active?: boolean; newTab?: boolean }[];
};

// Whole class names, so Tailwind can find them.
const DESKTOP_SPAN: Record<CardSpan['desktop'], string> = {
  full: 'lg:col-span-6 lg:grid lg:grid-cols-[1.28fr_1fr]',
  half: 'lg:col-span-3',
  third: 'lg:col-span-2',
};

const IMAGE_SIZES: Record<CardSpan['desktop'], string> = {
  full: '(min-width: 1024px) 680px, 100vw',
  half: '(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw',
  third: '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw',
};

/** One card. Without a `span` it is sized for the rail. `turn` is its place in the row, for the entrance. */
function ShowcaseCard({ card, span, turn }: { card: ShowcaseCardData; span?: CardSpan; turn: number }) {
  const wide = span?.desktop === 'full';
  const reduced = useHydratedReducedMotion();

  return (
    <article
      data-reveal="card"
      style={{ '--delay': `${turn * 110}ms` } as CSSProperties}
      onPointerMove={handleSpotlightMove}
      className={cn(
        'spotlight-card group/card relative flex flex-col overflow-hidden rounded-2xl border border-fg/14 bg-panel transition-colors duration-300 hover:border-fg/30',
        span
          ? cn(span.tabletWide && 'md:col-span-2', DESKTOP_SPAN[span.desktop])
          : 'w-[84vw] max-w-[392px] shrink-0 snap-start',
      )}
    >
      <div className={cn('relative z-10 flex flex-col', wide && 'lg:border-r lg:border-fg/14')}>
        <WindowChrome path={card.path} accentHex={card.accentHex} />
        <CardLink
          href={card.launch.href}
          newTab={card.newTab}
          label={card.launch.ariaLabel}
          className={cn(
            'group/preview relative block aspect-[16/10] w-full overflow-hidden bg-[#0e1015] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FFD60A]',
            wide && 'lg:grow',
          )}
        >
          <Image
            src={card.image.src}
            alt={card.image.alt}
            fill
            sizes={span ? IMAGE_SIZES[span.desktop] : '392px'}
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/preview:scale-[1.035]"
          />
          {card.motion ? (
            <DemoMotion key={card.motion.clip} {...card.motion} lead={wide} reduced={Boolean(reduced)} />
          ) : null}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100"
          />
          <span className="font-label absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0d10]/90 px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.09em] text-white shadow-lg backdrop-blur-md transition-all duration-300 md:translate-y-1 md:opacity-0 md:group-hover/preview:translate-y-0 md:group-hover/preview:border-[#FFD60A] md:group-hover/preview:bg-[#FFD60A] md:group-hover/preview:text-[#0b0d10] md:group-hover/preview:opacity-100 md:group-focus-visible/preview:translate-y-0 md:group-focus-visible/preview:opacity-100">
            <span>{card.launch.label}</span>
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={2.3} />
          </span>
        </CardLink>
      </div>

      <div className={cn('relative z-10 flex flex-1 flex-col', wide ? 'p-6 sm:p-8 lg:p-9' : 'p-5 sm:p-6')}>
        <div className="flex items-center justify-between gap-3">
          <p className="font-label inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.12em] text-dim">
            {card.mark ?? (
              <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ backgroundColor: card.accentHex }} />
            )}
            {card.eyebrow}
          </p>
          <span className="font-label text-[11px] tabular-nums tracking-[0.1em] text-dim">{card.number}</span>
        </div>

        <div className={wide ? 'mt-5' : 'mt-3.5'}>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3
              className={cn(
                'font-display font-semibold tracking-[-0.03em] text-fg',
                wide ? 'text-[clamp(1.65rem,2.7vw,2.35rem)] leading-[1.08]' : 'text-[22px] leading-[1.15]',
              )}
            >
              <CardLink
                href={card.href}
                newTab={card.newTab}
                className={cn('transition-colors hover:text-accent', focusCls)}
              >
                {card.title}
              </CardLink>
            </h3>
            {card.badge ? (
              <span className="font-label inline-flex items-center rounded-full border border-[#FFD60A]/60 bg-[#FFD60A]/18 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
                {card.badge}
              </span>
            ) : null}
          </div>
          <p className={cn('leading-relaxed text-dim', wide ? 'mt-3 max-w-md text-[15.5px]' : 'mt-2 text-[14.5px]')}>
            {card.summary}
          </p>
        </div>

        <ul className={cn('flex flex-wrap gap-1.5', wide ? 'mb-8 mt-5' : 'mb-6 mt-4')}>
          {card.tags.map((tag) => (
            <li
              key={tag}
              className="font-label rounded-full border border-fg/12 bg-raised/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.07em] text-fg/78"
            >
              {tag}
            </li>
          ))}
        </ul>

        {wide ? (
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <CardLink
              href={card.action.href}
              newTab={card.newTab}
              className={cn(
                'inline-flex h-11 items-center gap-2 rounded-full bg-[#FFD60A] px-5 text-[13.5px] font-medium text-[#0b0d10] transition-transform duration-200 hover:bg-[#ffe047] active:scale-[0.97]',
                focusCls,
              )}
            >
              <span>{card.action.label}</span>
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.25} />
            </CardLink>
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-fg/12 pt-4">
          {card.links.map((link) => (
            <CardLink
              key={link.href}
              href={link.href}
              newTab={card.newTab || link.newTab}
              label={`${link.label}: ${card.title}`}
              className={cn(
                'font-label inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.08em] transition-colors',
                focusCls,
                link.active
                  ? 'border-[#FFD60A] bg-[#FFD60A] text-[#0b0d10]'
                  : 'border-fg/14 bg-raised text-fg/80 hover:border-fg/35 hover:text-fg',
              )}
            >
              <span>{link.label}</span>
              <ArrowUpRight aria-hidden className="size-3 shrink-0" strokeWidth={2.25} />
            </CardLink>
          ))}
        </div>
      </div>
    </article>
  );
}

/** One sideways-scrolling row. Swipe it, or use the arrows. */
function Rail({ label, count, children }: { label: string; count: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    if (!track.current) return;
    // Also fires once on observe, which sets the first state.
    const observer = new ResizeObserver(measure);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, [measure]);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div
        ref={track}
        role="group"
        aria-label={label}
        onScroll={measure}
        // Lenis cancels swipes that drift off horizontal. Vertical scrolling still reaches the page.
        data-lenis-prevent-horizontal=""
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-1 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {children}
      </div>
      <div className="mt-5 flex min-h-11 items-center justify-between gap-4">
        <p className="text-[14px] text-dim">{count}</p>
        {atStart && atEnd ? null : (
          <div className="flex gap-2">
            <RailArrow label="Previous" icon={ArrowLeft} disabled={atStart} onClick={() => move(-1)} />
            <RailArrow label="Next" icon={ArrowRight} disabled={atEnd} onClick={() => move(1)} />
          </div>
        )}
      </div>
    </>
  );
}

/** Lays cards out as a grid or as one scrolling row. */
export function GalleryFrame({
  view,
  filterKey,
  label,
  noun,
  count,
  gridClassName,
  slideOnScroll,
  children,
}: {
  view: GalleryView;
  /** Changes when the list is filtered, which replays the entrance and rewinds the rail. */
  filterKey: string;
  label: string;
  /** What one card is, for the count under the rail. */
  noun: string;
  count: number;
  gridClassName: string;
  /** Scrolling down the page slides the rail through every card. */
  slideOnScroll?: boolean;
  children: ReactNode;
}) {
  const reduced = useHydratedReducedMotion();

  return (
    <motion.div
      key={`${view}-${filterKey}`}
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="mt-10"
    >
      {view === 'rail' && slideOnScroll && count > 2 ? (
        <ScrollRail label={label} noun={noun} count={count}>
          {children}
        </ScrollRail>
      ) : view === 'rail' ? (
        <Rail label={label} count={`${count} ${noun}${count === 1 ? '' : 's'}`}>
          {children}
        </Rail>
      ) : (
        <div className={cn('grid gap-5', gridClassName)}>{children}</div>
      )}
    </motion.div>
  );
}

/** The cards, as a grid that opens on a wide card or as one scrolling row. */
export function ShowcaseGallery({
  cards,
  view,
  filterKey,
  lead,
  label,
  noun,
}: {
  cards: readonly ShowcaseCardData[];
  view: GalleryView;
  filterKey: string;
  /** Opens the grid on a wide card. */
  lead?: boolean;
  label: string;
  noun: string;
}) {
  const spans = cardSpans(cards.length, lead);
  // The wide first card has a row to itself, so the rows of three start after it.
  const leads = view === 'grid' && spans[0]?.desktop === 'full' ? 1 : 0;

  return (
    <GalleryFrame
      view={view}
      filterKey={filterKey}
      label={label}
      noun={noun}
      count={cards.length}
      gridClassName="md:grid-cols-2 lg:grid-cols-6"
    >
      {cards.map((card, i) => (
        <ShowcaseCard key={card.id} card={card} span={view === 'grid' ? spans[i] : undefined} turn={Math.max(0, i - leads) % 3} />
      ))}
    </GalleryFrame>
  );
}
