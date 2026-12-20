import type { CSSProperties, ReactNode } from 'react';
import { Container, Heading, Label } from './ui';

/** Standard white subpage opening: label, two-line heading, short intro. */
export function PageIntro({
  label,
  lines,
  intro,
  children,
}: {
  label: string;
  lines: readonly [string, string];
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <Container className="pb-12 pt-16 sm:pt-24">
      <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Label intro>{label}</Label>
          <Heading as="h1" lines={lines} intro className="mt-5" style={{ '--step': 1 } as CSSProperties} />
        </div>
        {intro ? (
          <p className="intro-up max-w-md text-[17px] leading-relaxed text-graphite" style={{ '--step': 3 } as CSSProperties}>
            {intro}
          </p>
        ) : null}
      </div>
      <div aria-hidden className="intro-rule mt-12 h-px bg-ink/15" />
      {children}
    </Container>
  );
}
