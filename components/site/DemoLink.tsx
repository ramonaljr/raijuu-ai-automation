import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getDemoLink, type DemoRef } from '@/lib/site/demos';
import { cn } from './ui';

/** Opens a live demo in a new tab. Demos are separate zones, so this is a plain <a>, not next/link. */
export function DemoLink({ demo, children, className }: { demo: DemoRef; children: ReactNode; className?: string }) {
  return (
    <a
      href={getDemoLink(demo).href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-fg/15 bg-canvas px-3.5 py-1.5 text-[13px] text-fg transition-colors hover:border-[#FFD60A] hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
    >
      {children}
      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
