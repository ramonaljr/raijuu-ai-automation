import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from './ui';

/** Frosted pane for anything that sits on a GlassStage. */
export const GLASS = cn(
  'rounded-[28px] border bg-[#0b0d10]/30 bg-linear-to-br from-white/[0.18] via-white/[0.04] to-white/[0.1] text-fg backdrop-blur-xl backdrop-saturate-150',
  'shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_0_32px_rgba(255,255,255,0.07),0_28px_60px_-28px_rgba(0,0,0,0.85)]',
);

/** A dark, softened photo that the glass panes blur. */
export function GlassStage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'theme-dark relative overflow-clip rounded-[32px] bg-canvas px-3 py-4 sm:px-6 sm:py-10 lg:py-12',
        className,
      )}
    >
      {/* The photo stays in view while tall content scrolls over it. */}
      <div aria-hidden className="absolute inset-0">
        <div className="sticky top-0 h-[min(100svh,100%)] overflow-hidden">
          <Image
            src="/media/site/hero.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="scale-105 object-cover object-[70%_center] blur-[2px]"
          />
          <div className="absolute inset-0 bg-[#0b0d10]/45" />
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
