import type { CSSProperties } from 'react';

/** One fixed headline, so the first thing a visitor reads stays put. Plays the page-load mask rise once. */
export function HeroHeadline({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <h1 className={`intro-lines ${className ?? ''}`} style={style}>
      <span className="mask">
        <span>Every inquiry,</span>
      </span>{' '}
      <span className="mask">
        <span>
          always <span className="hl-line">answered.</span>
        </span>
      </span>
    </h1>
  );
}
