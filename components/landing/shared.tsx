'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const emptySubscribe = () => () => {};

export function useHydratedReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  return isClient && Boolean(prefersReduced);
}

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandMark({
  className = '',
  inverted = false,
}: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
          inverted
            ? 'bg-[#FFD400] text-[#0A0A0A]'
            : 'bg-[#0A0A0A] text-[#FFD400]'
        }`}
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
        >
          <path
            d="M13.5 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13.5 2Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span
        className={`font-sans text-[1.125rem] font-extrabold tracking-[-0.04em] leading-none ${
          inverted ? 'text-white' : 'text-[#0A0A0A]'
        }`}
      >
        raijuu
        <sup className="ml-0.5 text-[0.6em] font-semibold tracking-normal opacity-75">
          ™
        </sup>
      </span>
    </span>
  );
}

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionReveal({
  children,
  className = '',
  delay = 0,
}: SectionRevealProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 44, scale: 0.96, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
  disableIntro?: boolean;
  disableOutro?: boolean;
}

const TRANSITION_SPRING = {
  stiffness: 150,
  damping: 24,
  mass: 0.55,
} as const;

function formatBlur(blur: number): string {
  return blur < 0.1 ? 'none' : `blur(${blur.toFixed(2)}px)`;
}

export function SectionTransition({
  children,
  className = '',
  disableIntro = false,
  disableOutro = false,
}: SectionTransitionProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: introProgress } = useScroll({
    target: ref,
    offset: disableOutro
      ? ['start 96%', 'end 100%']
      : ['start 92%', 'start 36%'],
  });
  const { scrollYProgress: outroProgress } = useScroll({
    target: ref,
    offset: ['end 52%', 'end 6%'],
  });

  const smoothIntro = useSpring(introProgress, TRANSITION_SPRING);
  const smoothOutro = useSpring(outroProgress, TRANSITION_SPRING);

  const introOpacity = useTransform(smoothIntro, [0, 0.25, 1], [0, 0.35, 1]);
  const introY = useTransform(smoothIntro, [0, 1], [96, 0]);
  const introScale = useTransform(smoothIntro, [0, 1], [0.92, 1]);
  const introBlur = useTransform(smoothIntro, [0, 0.7, 1], [10, 2, 0]);

  const outroOpacity = useTransform(smoothOutro, [0, 0.75, 1], [1, 0.4, 0]);
  const outroY = useTransform(smoothOutro, [0, 1], [0, -72]);
  const outroScale = useTransform(smoothOutro, [0, 1], [1, 0.92]);
  const outroBlur = useTransform(smoothOutro, [0, 0.3, 1], [0, 2, 8]);

  const introFilter = useTransform(introBlur, formatBlur);
  const outroFilter = useTransform(outroBlur, formatBlur);

  const combinedOpacity = useTransform(
    [introOpacity, outroOpacity],
    ([intro, outro]: number[]) => intro * outro
  );
  const combinedY = useTransform(
    [introY, outroY],
    ([intro, outro]: number[]) => intro + outro
  );
  const combinedScale = useTransform(
    [introScale, outroScale],
    ([intro, outro]: number[]) => intro * outro
  );
  const combinedFilter = useTransform(
    [introBlur, outroBlur],
    ([intro, outro]: number[]) => formatBlur(intro + outro)
  );

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  const wrapperClassName =
    `will-change-[opacity,transform,filter] origin-center ${className}`.trim();

  if (disableIntro) {
    return (
      <motion.div
        ref={ref}
        style={
          disableOutro
            ? undefined
            : {
                opacity: outroOpacity,
                y: outroY,
                scale: outroScale,
                filter: outroFilter,
              }
        }
        className={wrapperClassName}
      >
        <motion.div
          initial={{ opacity: 0, y: 56, scale: 0.95, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </motion.div>
    );
  }

  if (disableOutro) {
    return (
      <motion.div
        ref={ref}
        style={{
          opacity: introOpacity,
          y: introY,
          scale: introScale,
          filter: introFilter,
        }}
        className={wrapperClassName}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{
        opacity: combinedOpacity,
        y: combinedY,
        scale: combinedScale,
        filter: combinedFilter,
      }}
      className={wrapperClassName}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useHydratedReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(0);

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return;

    let frameId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, shouldReduceMotion, target]);

  const activeValue = shouldReduceMotion ? target : displayValue;

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(activeValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
