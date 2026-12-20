import type { ReactNode } from 'react';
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
          <Label>{label}</Label>
          <Heading as="h1" lines={lines} className="mt-5" />
        </div>
        {intro ? <p className="max-w-md text-[17px] leading-relaxed text-graphite">{intro}</p> : null}
      </div>
      {children}
    </Container>
  );
}
