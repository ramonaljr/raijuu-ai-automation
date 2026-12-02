'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { CASE_STUDY_CONTENT } from '@/lib/landing/content';
import { SectionReveal } from '@/components/landing/shared';

export default function CaseStudyBentoSection() {
  const {
    eyebrow,
    title,
    meta,
    stats,
    tags,
    quote,
    author,
    role,
    company,
    ctaLabel,
    ctaHref,
  } = CASE_STUDY_CONTENT;

  return (
    <section
      id="case-study"
      aria-labelledby="case-study-heading"
      className="bg-white py-12 text-[#0A0A0A] md:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-[28px] border border-[#E5E5E2] bg-[#F5F5F2] p-6 sm:p-8 lg:p-12">
          <SectionReveal className="mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#0A0A0A]">
                {eyebrow}
              </span>
              <h2
                id="case-study-heading"
                className="mt-4 max-w-3xl font-sans text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#0A0A0A] sm:text-4xl md:text-5xl"
              >
                {title}
              </h2>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-[#0A0A0A]/15 bg-white px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
              {company}
            </span>
          </SectionReveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Column: Metadata Tile + 2-Tile Stat Row */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <SectionReveal className="flex-1">
                <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#E5E5E2] bg-white p-6 sm:p-7">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                      Engagement Overview
                    </p>
                    <dl className="mt-5 divide-y divide-[#E5E5E2]">
                      {meta.map((entry) => (
                        <div
                          key={entry.label}
                          className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                        >
                          <dt className="text-xs font-medium uppercase tracking-wider text-[#525252]">
                            {entry.label}
                          </dt>
                          <dd className="text-right text-sm font-semibold text-[#0A0A0A]">
                            {entry.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-6 rounded-[16px] border border-[#E5E5E2] bg-[#FCFCFA] p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#525252]">
                      Production Status
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full bg-[#FFD400] ring-4 ring-[#FFF6CC]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-[#0A0A0A]">
                        Live revenue &amp; ops workflows running 24/7
                      </span>
                    </div>
                  </div>
                </div>
              </SectionReveal>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {stats.map((stat, idx) => (
                  <SectionReveal key={stat.label} delay={idx * 0.06}>
                    <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#E5E5E2] bg-white p-6">
                      <span className="inline-flex w-fit items-center rounded-full bg-[#FFD400] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A]">
                        Verified Lift
                      </span>
                      <div className="mt-6">
                        <p className="font-mono text-4xl font-bold tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl">
                          {stat.value}
                          <span className="text-[#0A0A0A]">{stat.suffix}</span>
                        </p>
                        <p className="mt-2 text-sm leading-snug text-[#525252]">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>

            {/* Right Column: Stack Tags + Quote + Framed Photo + CTA */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <SectionReveal delay={0.05}>
                <div className="rounded-[22px] border border-[#E5E5E2] bg-white p-6 sm:p-7">
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] px-3 py-1 font-mono text-xs font-medium text-[#0A0A0A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <blockquote className="mt-6 font-sans text-xl font-medium leading-snug tracking-[-0.02em] text-[#0A0A0A] sm:text-2xl">
                    &ldquo;{quote}&rdquo;
                  </blockquote>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E2] pt-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0A0A0A]">
                        {author}
                      </p>
                      <p className="text-xs text-[#525252]">
                        {role}, {company}
                      </p>
                    </div>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, dotIdx) => (
                        <span
                          key={dotIdx}
                          className="h-2 w-2 rounded-full bg-[#FFD400]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.1}>
                <div className="relative overflow-hidden rounded-[22px] bg-[#0A0A0A] p-3">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px]">
                    <Image
                      src={LANDING_MEDIA.caseStudyFeature.src}
                      alt={LANDING_MEDIA.caseStudyFeature.alt}
                      width={LANDING_MEDIA.caseStudyFeature.width}
                      height={LANDING_MEDIA.caseStudyFeature.height}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                        {company}
                      </span>
                      <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
                        Autonomous Pipeline &amp; Ops
                      </span>
                    </div>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.14}>
                <Link
                  href={ctaHref}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FFD400] px-6 py-3.5 text-base font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  {ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </SectionReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
