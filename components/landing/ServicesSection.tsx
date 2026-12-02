'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_CONTENT } from '@/lib/landing/content';
import { LANDING_MEDIA } from '@/lib/landing/media';
import {
  SectionReveal,
  useHydratedReducedMotion,
} from '@/components/landing/shared';

export function ServicesSection() {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <section
      id="services"
      className="bg-white px-4 py-20 text-[#0A0A0A] sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Oversized H2 + split-color statement */}
        <SectionReveal>
          <div className="max-w-4xl">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]">
              Core Systems
            </p>
            <h2 className="font-sans text-4xl font-extrabold leading-[1.03] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl md:text-6xl">
              {SERVICES_CONTENT.heading}
            </h2>
            <p className="mt-6 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#525252] sm:text-2xl md:text-[1.75rem]">
              {SERVICES_CONTENT.highlightPrefix}
              <span className="inline-block rounded-lg bg-[#FFD400] px-2.5 py-0.5 font-extrabold text-[#0A0A0A]">
                {SERVICES_CONTENT.highlightPhrase}
              </span>
              {SERVICES_CONTENT.highlightSuffix}
            </p>
            <p className="mt-3 text-xs text-[#525252] sm:text-sm">
              {SERVICES_CONTENT.footnote}
            </p>
          </div>
        </SectionReveal>

        {/* Animated horizontal comparison bar chart */}
        <SectionReveal delay={0.05}>
          <div className="mt-12 rounded-[24px] border border-[#E5E5E2] bg-[#FCFCFA] p-6 sm:p-8 md:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E2] pb-6 md:flex-row md:items-end">
              <div>
                <h3 className="font-sans text-xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-2xl">
                  {SERVICES_CONTENT.chart.title}
                </h3>
                <p className="mt-1 text-sm text-[#525252]">
                  {SERVICES_CONTENT.chart.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#0A0A0A]">
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-sm bg-[#FFD400]"
                    aria-hidden="true"
                  />
                  {SERVICES_CONTENT.chart.raijuuLegend}
                </span>
                <span className="inline-flex items-center gap-2 text-[#525252]">
                  <span
                    className="h-3 w-3 rounded-sm bg-[#E5E5E2]"
                    aria-hidden="true"
                  />
                  {SERVICES_CONTENT.chart.manualLegend}
                </span>
              </div>
            </div>

            <div className="relative mt-8 space-y-7">
              {/* Dashed vertical gridlines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden grid-cols-4 md:grid"
              >
                <div className="border-r border-dashed border-[#E5E5E2]" />
                <div className="border-r border-dashed border-[#E5E5E2]" />
                <div className="border-r border-dashed border-[#E5E5E2]" />
                <div className="border-r border-dashed border-[#E5E5E2]" />
              </div>

              {SERVICES_CONTENT.chart.rows.map((row, idx) => (
                <div key={row.label} className="relative z-10 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-[#0A0A0A] sm:text-base">
                      {row.label}
                    </span>
                    <span className="font-mono text-xs text-[#525252]">
                      {row.raijuuLabel} vs. {row.manualLabel}
                    </span>
                  </div>

                  {/* Raijuu Electric Yellow bar */}
                  <div className="h-9 w-full overflow-hidden rounded-xl bg-[#F5F5F2] p-1">
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={
                        shouldReduceMotion
                          ? { width: `${row.raijuuValue}%` }
                          : undefined
                      }
                      whileInView={{ width: `${row.raijuuValue}%` }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.75,
                        delay: shouldReduceMotion ? 0 : idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex h-full items-center justify-between rounded-lg bg-[#FFD400] px-3 text-xs font-bold text-[#0A0A0A]"
                    >
                      <span className="truncate">{row.raijuuLabel}</span>
                    </motion.div>
                  </div>

                  {/* Manual baseline bar */}
                  <div className="flex items-center gap-3">
                    <div className="h-6 flex-1 overflow-hidden rounded-lg bg-[#F5F5F2] p-0.5">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={
                          shouldReduceMotion
                            ? { width: `${row.manualValue}%` }
                            : undefined
                        }
                        whileInView={{ width: `${row.manualValue}%` }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.65,
                          delay: shouldReduceMotion ? 0 : idx * 0.08 + 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-md bg-[#E5E5E2]"
                      />
                    </div>
                    <span className="w-28 shrink-0 text-right font-mono text-xs text-[#525252]">
                      {row.manualLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* 5 stacked 50/50 split service cards */}
        <div className="mt-14 space-y-6 md:space-y-8">
          {SERVICES_CONTENT.items.map((item) => {
            const media = LANDING_MEDIA.services[item.mediaKey];
            return (
              <SectionReveal key={item.id}>
                <article className="grid grid-cols-1 items-stretch gap-4 rounded-[28px] border border-[#E5E5E2] bg-[#F5F5F2] p-3 sm:p-4 lg:grid-cols-2">
                  {/* Left panel */}
                  <div className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E2]/80 bg-[#FCFCFA] p-6 sm:p-8 lg:p-10">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center rounded-full border border-[#FFD400] bg-[#FFF6CC] px-3.5 py-1 text-xs font-bold text-[#0A0A0A]">
                          {item.category}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#525252]">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-5 font-sans text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {item.description}
                      </p>

                      {/* 2-col checklist */}
                      <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                        {item.offerings.map((offering) => (
                          <li
                            key={offering}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#0A0A0A]"
                          >
                            <span
                              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFD400] text-[#0A0A0A]"
                              aria-hidden="true"
                            >
                              <Check className="h-3 w-3 stroke-[3]" />
                            </span>
                            <span>{offering}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7">
                        <Link
                          href="#contact"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                        >
                          <span>Scope {item.category}</span>
                          <ArrowRight
                            className="h-4 w-4 text-[#FFD400]"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>

                    {/* Bottom micro-testimonial */}
                    <blockquote className="mt-8 border-t border-[#E5E5E2] pt-5">
                      <p className="text-sm italic leading-relaxed text-[#0A0A0A]">
                        “{item.quote}”
                      </p>
                      <footer className="mt-2 font-mono text-xs text-[#525252]">
                        <span className="font-semibold text-[#0A0A0A]">
                          {item.author}
                        </span>{' '}
                        · {item.role}
                      </footer>
                    </blockquote>
                  </div>

                  {/* Right panel: full-bleed rounded stock photo */}
                  <div className="relative min-h-[280px] overflow-hidden rounded-[20px] bg-[#0A0A0A] sm:min-h-[360px] lg:min-h-full">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
