'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { PROBLEM_CONTENT } from '@/lib/landing/content';
import {
  SectionReveal,
  useHydratedReducedMotion,
} from '@/components/landing/shared';

interface ScrubbedWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ScrubbedWord({ word, index, total, progress }: ScrubbedWordProps) {
  const start = (index / total) * 0.82;
  const end = Math.min(start + 0.18, 1);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

export function ProblemComparisonSection() {
  const shouldReduceMotion = useHydratedReducedMotion();
  const statementRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = PROBLEM_CONTENT.statement.split(' ');

  return (
    <section
      id="problem"
      className="bg-white px-4 py-20 text-[#0A0A0A] sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Scroll-scrubbed word-by-word contrast reveal */}
        <div ref={statementRef} className="max-w-5xl">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]">
            Why Teams Stall
          </p>

          <h2 className="font-sans text-3xl font-extrabold leading-[1.12] tracking-[-0.04em] text-[#0A0A0A] sm:text-4xl md:text-[2.85rem]">
            {shouldReduceMotion ? (
              PROBLEM_CONTENT.statement
            ) : (
              <>
                <span className="sr-only">{PROBLEM_CONTENT.statement}</span>
                <span aria-hidden="true">
                  {words.map((word, index) => (
                    <ScrubbedWord
                      key={`${word}-${index}`}
                      word={word}
                      index={index}
                      total={words.length}
                      progress={scrollYProgress}
                    />
                  ))}
                </span>
              </>
            )}
          </h2>
        </div>

        {/* 2-card Before Raijuu vs With Raijuu comparison */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-16 lg:grid-cols-2">
          <SectionReveal>
            <div className="flex h-full flex-col rounded-[24px] border border-[#E5E5E2] bg-[#F5F5F2] p-7 text-[#0A0A0A] sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]">
                  01 / Manual Ops
                </span>
                <span className="rounded-full border border-[#E5E5E2] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#525252]">
                  Disconnected Stack
                </span>
              </div>

              <h3 className="mt-5 font-sans text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                {PROBLEM_CONTENT.beforeTitle}
              </h3>

              <ul className="mt-7 flex flex-1 flex-col gap-4">
                {PROBLEM_CONTENT.beforeItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#E5E5E2]/80 bg-white/70 p-4 text-sm leading-relaxed text-[#0A0A0A] sm:text-base"
                  >
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1F1F1F]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <div className="flex h-full flex-col rounded-[24px] border-2 border-[#FFD400] bg-[#0A0A0A] p-7 text-white shadow-xl sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  02 / Automated Loop
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-white/85">
                  Production Ready
                </span>
              </div>

              <h3 className="mt-5 font-sans text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
                {PROBLEM_CONTENT.afterTitle}
              </h3>

              <ul className="mt-7 flex flex-1 flex-col gap-4">
                {PROBLEM_CONTENT.afterItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#161616] p-4 text-sm leading-relaxed text-white/90 sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#FFD400]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
