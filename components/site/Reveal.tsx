import type { CSSProperties, ReactNode } from 'react';
import { cn } from './ui';

type RevealKind = 'up' | 'fade' | 'stagger' | 'lines' | 'rule';

/**
 * Marks a block for the site-wide MotionObserver (components/site/Motion.tsx).
 * It stays hidden until it scrolls into view, then rises in. `stagger` reveals
 * the direct children one after another. Reduced motion shows it at once.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  kind = 'up',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  kind?: RevealKind;
  as?: 'div' | 'ul' | 'ol' | 'section' | 'li';
}) {
  return (
    <Tag
      data-reveal={kind === 'up' ? '' : kind}
      className={cn(className)}
      style={delay ? ({ '--delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}

/** Spreads reveal props onto any element without a wrapper. */
export function reveal(kind: RevealKind = 'up', delay = 0) {
  return {
    'data-reveal': kind === 'up' ? '' : kind,
    style: delay ? ({ '--delay': `${delay}ms` } as CSSProperties) : undefined,
  };
}
