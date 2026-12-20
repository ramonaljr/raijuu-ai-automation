import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { Img } from '@/lib/site/content';

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

/** Mono label with a yellow dot, used above every section heading. */
export function Label({ children, className, dark, intro }: { children: ReactNode; className?: string; dark?: boolean; intro?: boolean }) {
  return (
    <p
      data-reveal={intro ? undefined : 'fade'}
      className={cn(
        intro && 'intro-up',
        'font-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]',
        dark ? 'text-white/70' : 'text-graphite',
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-volt" />
      {children}
    </p>
  );
}

/**
 * Two-line display heading: plain first line, highlighted second line.
 * Each line sits in its own mask and slides up when the heading scrolls in
 * (`intro` plays it on page load instead, for openings above the fold).
 */
export function Heading({
  lines,
  as: Tag = 'h2',
  className,
  dark,
  intro,
  id,
  style,
}: {
  lines: readonly [string, string] | readonly [string];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  dark?: boolean;
  intro?: boolean;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <Tag
      id={id}
      style={style}
      data-reveal={intro ? undefined : 'lines'}
      className={cn(
        'font-display font-semibold tracking-[-0.035em] text-balance leading-[1.04]',
        Tag === 'h1' ? 'text-[clamp(2.6rem,6vw,5.2rem)]' : 'text-[clamp(2rem,4vw,3.4rem)]',
        dark ? 'text-white' : 'text-ink',
        intro && 'intro-lines',
        className,
      )}
    >
      <span className="mask">
        <span>{lines[0]}</span>
      </span>
      {lines[1] ? (
        <span className="mask">
          <span>
            <span className="hl text-ink">{lines[1]}</span>
          </span>
        </span>
      ) : null}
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

type BtnVariant = 'dark' | 'outline' | 'white';

export function Btn({
  href,
  children,
  variant = 'dark',
  className,
  type,
  onClick,
  disabled,
}: {
  href?: string;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}) {
  const styles = cn(
    'group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium transition-colors duration-300 disabled:opacity-60',
    variant === 'dark' && 'bg-ink text-white hover:bg-[#262626]',
    variant === 'outline' && 'border border-ink/80 bg-white text-ink hover:bg-mist',
    variant === 'white' && 'bg-white text-ink hover:bg-volt',
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className={cn(
          'grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5',
          variant === 'outline' ? 'bg-ink text-volt' : 'bg-volt text-ink',
        )}
      >
        <ArrowRight className="size-4" strokeWidth={2.2} />
      </span>
    </>
  );
  if (href) {
    return (
      <Link href={href} className={styles}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type ?? 'button'} onClick={onClick} disabled={disabled} className={styles}>
      {inner}
    </button>
  );
}

/** Timestamp toast that floats over photos: "21:42 · Call booked". */
export function Toast({ time, label, className }: { time: string; label: string; className?: string }) {
  return (
    <div
      className={cn(
        'font-label rounded-lg border border-white/10 bg-ink/80 px-3 py-2 text-[10.5px] uppercase leading-snug tracking-[0.08em] text-white shadow-lg backdrop-blur-md',
        className,
      )}
    >
      <span className="flex items-center gap-1.5 text-white/60">
        <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-volt" />
        {time}
      </span>
      {label}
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
    <div className={cn('relative overflow-hidden bg-mist', className)}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} preload={preload} className="object-cover" />
      {children}
    </div>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1240px] px-5 sm:px-8', className)}>{children}</div>;
}

export function Chip({ children, active, className }: { children: ReactNode; active?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'font-label inline-flex items-center rounded-full border px-2.5 py-1 text-[10.5px] uppercase tracking-[0.08em]',
        active ? 'border-volt bg-volt text-ink' : 'border-line bg-white text-graphite',
        className,
      )}
    >
      {children}
    </span>
  );
}
