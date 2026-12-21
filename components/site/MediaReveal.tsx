'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { Img } from '@/lib/site/content';
import { cn } from './ui';

const RM_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM_QUERY);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
const getRM = () => window.matchMedia(RM_QUERY).matches;
const getServerRM = () => false;

type RevealVariant = 'up' | 'center' | 'side' | 'diag';

const HIDDEN_CLIP: Record<RevealVariant, string> = {
  up: 'inset(100% 0% 0% 0%)',
  center: 'inset(12% 16% 12% 16%)',
  side: 'inset(0% 100% 0% 0%)',
  diag: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
};

const SHOWN_CLIP: Record<RevealVariant, string> = {
  up: 'inset(0% 0% 0% 0%)',
  center: 'inset(0% 0% 0% 0%)',
  side: 'inset(0% 0% 0% 0%)',
  diag: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
};

/**
 * Scroll-triggered clip-path curtain wipe with a gentle scale(1.08 -> 1) settle.
 * Uses IntersectionObserver (zero scroll listeners) and respects reduced motion.
 */
export function MediaReveal({
  img,
  variant = 'up',
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  preload,
  children,
}: {
  img: Img;
  variant?: RevealVariant;
  className?: string;
  sizes?: string;
  preload?: boolean;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeRM, getRM, getServerRM);
  const [shown, setShown] = useState(Boolean(preload));

  useEffect(() => {
    if (shown || reduced) return;
    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [shown, reduced]);

  const isVisible = Boolean(reduced) || shown;

  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden bg-[#13161b]', className)}
    >
      <div
        className="media-reveal-clip absolute inset-0"
        style={{
          clipPath: isVisible ? SHOWN_CLIP[variant] : HIDDEN_CLIP[variant],
          willChange: isVisible ? 'auto' : 'clip-path',
        }}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          preload={preload}
          className="media-reveal-img object-cover"
          style={{
            transform: isVisible ? 'scale(1)' : 'scale(1.08)',
            willChange: isVisible ? 'auto' : 'transform',
          }}
        />
      </div>
      {children}
    </div>
  );
}
