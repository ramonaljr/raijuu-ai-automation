import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { Img } from '@/lib/site/content';

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

/** Mono label with a glowing volt dot, used above every section heading. */
export function Label({
  children,
  className,
  dark,
  light,
  intro,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  light?: boolean;
  intro?: boolean;
}) {
  const onLight = Boolean(light) && !dark;
  return (
    <p
      data-reveal={intro ? undefined : 'fade'}
      className={cn(
        intro && 'intro-up',
        'font-label inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em]',
        onLight ? 'text-[#4d524e]' : 'text-dim',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-1.5 shrink-0 rounded-full',
          onLight
            ? 'bg-[#0b0d10]'
            : 'bg-[#FFD60A] shadow-[0_0_10px_rgba(255,214,10,0.55)]',
        )}
      />
      {children}
    </p>
  );
}

/**
 * Multi-line display heading: crisp first line, highlighted volt second line.
 * Each line sits inside its own reveal mask and rises on scroll (or on mount
 * when `intro` is true).
 */
export function Heading({
  lines,
  as: Tag = 'h2',
  className,
  dark,
  light,
  plainSecond,
  tone = 'band',
  enter = 'lines',
  intro,
  id,
  style,
}: {
  lines: readonly string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  dark?: boolean;
  light?: boolean;
  plainSecond?: boolean;
  /** Second line: volt highlighter band (key moments only) or volt text. */
  tone?: 'band' | 'text';
  /** Scroll entrance: rise from a mask, sharpen from a blur, or wipe in. */
  enter?: 'lines' | 'focus' | 'wipe';
  intro?: boolean;
  id?: string;
  style?: CSSProperties;
}) {
  const onLight = Boolean(light) && !dark;
  return (
    <Tag
      id={id}
      style={style}
      data-reveal={intro ? undefined : enter}
      className={cn(
        'font-display isolate font-semibold leading-[1.03] tracking-[-0.035em] text-balance',
        Tag === 'h1'
          ? 'text-[clamp(2.55rem,5.9vw,5.15rem)]'
          : Tag === 'h3'
            ? 'text-[clamp(1.55rem,2.6vw,2.2rem)]'
            : 'text-[clamp(2rem,4.1vw,3.5rem)]',
        onLight ? 'text-[#0b0d10]' : 'text-fg',
        intro && 'intro-lines',
        className,
      )}
    >
      {/* Earlier lines stack on top so the band never covers their descenders. */}
      {lines.map((line, idx) => (
        <span className="mask relative" style={{ zIndex: lines.length - idx }} key={idx}>
          <span>
            {idx === 1 && !plainSecond ? (
              <span className={tone === 'band' ? 'hl text-[#0b0d10]' : 'hl-line'}>{line}</span>
            ) : (
              line
            )}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Digits that roll into place like an odometer. Non-digits stay put. Wrap in a data-reveal block. */
export function Odometer({ value, className }: { value: string; className?: string }) {
  let col = 0;
  return (
    <span className={cn('tabular-nums', className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {value.split('').map((ch, i) => {
          if (!/[0-9]/.test(ch)) return <span key={i}>{ch === ' ' ? '\u00a0' : ch}</span>;
          const d = Number(ch);
          const c = col++;
          return (
            <span key={i} className="odo">
              <span className="odo-col" style={{ '--to': `-${d}em`, '--col': c } as CSSProperties}>
                {DIGITS.map((n) => (
                  <span key={n} className="block h-[1em]">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export type BtnVariant = 'volt' | 'light' | 'ghost' | 'dark' | 'outline' | 'white';

/**
 * Runbook-grade 52px pill button with embedded circular arrow (-45deg -> 0deg),
 * clip-path volt flood fill on hover, tactile active press, and pulsing volt lamp
 * on the ghost variant.
 */
export function Btn({
  href,
  children,
  variant = 'volt',
  light,
  className,
  type,
  onClick,
  disabled,
  ariaLabel,
  target,
  rel,
}: {
  href?: string;
  children: ReactNode;
  variant?: BtnVariant;
  light?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  target?: string;
  rel?: string;
}) {
  const isVolt = variant === 'volt';
  const isLight = variant === 'light' || variant === 'white';
  const isGhost = variant === 'ghost';
  const isDark = variant === 'dark';
  const isOutline = variant === 'outline';

  const base = cn(
    'rb-btn group h-[52px] shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full text-[14px] font-medium transition-[color,border-color,background-color,transform] duration-200 active:scale-[0.965] disabled:pointer-events-none disabled:opacity-55',
    !(className && /\bhidden\b/.test(className)) && 'inline-flex',
    isGhost ? 'px-5' : 'pl-5 pr-2',
    isVolt && 'bg-[#FFD60A] text-[#0b0d10] hover:text-[#0b0d10]',
    isLight && 'bg-fg text-canvas hover:text-[#0b0d10]',
    isDark &&
      'border border-fg/18 bg-canvas text-fg hover:border-[#FFD60A] hover:text-[#0b0d10]',
    isOutline &&
      (light
        ? 'border border-[#0b0d10]/30 bg-transparent text-[#0b0d10] hover:border-[#0b0d10] hover:text-[#0b0d10]'
        : 'border border-fg/28 bg-transparent text-fg hover:border-[#FFD60A] hover:text-[#0b0d10]'),
    isGhost &&
      (light
        ? 'border border-[#0b0d10]/16 bg-[#0b0d10]/[0.05] text-[#0b0d10] hover:border-[#0b0d10]/40 hover:bg-[#0b0d10]/[0.09]'
        : 'border border-fg/18 bg-panel/75 text-fg backdrop-blur-md hover:border-[#FFD60A]/65 hover:bg-raised/90'),
    className,
  );

  const floodBg = isVolt
    ? 'bg-flood'
    : isGhost
      ? null
      : 'bg-[#FFD60A]';

  const arrowColors = isVolt
    ? 'bg-[#0b0d10] text-[#FFD60A]'
    : isLight
      ? 'bg-[#FFD60A] text-[#0b0d10] group-hover:bg-[#0b0d10] group-hover:text-[#FFD60A]'
      : isDark
        ? 'bg-[#FFD60A] text-[#0b0d10] group-hover:bg-[#0b0d10] group-hover:text-[#FFD60A]'
        : isOutline
          ? light
            ? 'bg-[#0b0d10] text-[#FFD60A]'
            : 'bg-[#FFD60A] text-[#0b0d10] group-hover:bg-[#0b0d10] group-hover:text-[#FFD60A]'
          : '';

  const inner = (
    <>
      {floodBg ? <span aria-hidden className={cn('rb-btn-flood', floodBg)} /> : null}
      {isGhost ? (
        <span
          aria-hidden
          className={cn(
            'pulse-dot size-2 shrink-0 rounded-full',
            light
              ? 'bg-[#0b0d10]'
              : 'bg-[#FFD60A] shadow-[0_0_12px_rgba(255,214,10,0.85)]',
          )}
        />
      ) : null}
      <span className="relative z-10">{children}</span>
      {isGhost ? (
        <ArrowRight
          aria-hidden
          className="rb-btn-arrow relative z-10 size-4 shrink-0"
          strokeWidth={2.2}
        />
      ) : (
        <span
          aria-hidden
          className={cn(
            'rb-btn-arrow relative z-10 grid size-9 shrink-0 place-items-center rounded-full',
            arrowColors,
          )}
        >
          <ArrowRight className="size-4" strokeWidth={2.25} />
        </span>
      )}
    </>
  );

  // Same-page jumps stay native, so they work before the router is ready.
  if (href?.startsWith('#')) {
    return (
      <a href={href} className={base} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={base} aria-label={ariaLabel} target={target} rel={rel}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      type={type ?? 'button'}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={base}
    >
      {inner}
    </button>
  );
}

/** Timestamp toast that floats over photos: "21:42 · Call booked". */
export function Toast({ time, label, className }: { time: string; label: string; className?: string }) {
  return (
    <div
      className={cn(
        'font-label rounded-xl border border-fg/14 bg-panel/88 px-3.5 py-2.5 text-[10.5px] uppercase leading-snug tracking-[0.09em] text-fg shadow-[0_14px_30px_-10px_var(--shade)] backdrop-blur-md',
        className,
      )}
    >
      <span className="flex items-center gap-2 text-dim">
        <span
          aria-hidden
          className="pulse-dot size-1.5 rounded-full bg-[#FFD60A] shadow-[0_0_8px_rgba(255,214,10,0.75)]"
        />
        {time}
      </span>
      <span className="mt-0.5 block">{label}</span>
    </div>
  );
}

export function Photo({
  img,
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  preload,
  children,
}: {
  img: Img;
  className?: string;
  sizes?: string;
  preload?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cn('relative overflow-hidden bg-panel', className)}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} preload={preload} className="object-cover" />
      {children}
    </div>
  );
}

/** The page's content column. Inside main it fades in and out with the scroll (.section-fade in globals.css). */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('section-fade mx-auto w-full max-w-[1280px] px-5 sm:px-8', className)}>{children}</div>;
}

export function Chip({
  children,
  active,
  light,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'font-label inline-flex items-center rounded-full border px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.09em]',
        active
          ? 'border-[#FFD60A] bg-[#FFD60A] text-[#0b0d10]'
          : light
            ? 'border-[#0b0d10]/16 bg-white/70 text-[#4d524e]'
            : 'border-fg/14 bg-panel text-dim',
        className,
      )}
    >
      {children}
    </span>
  );
}
