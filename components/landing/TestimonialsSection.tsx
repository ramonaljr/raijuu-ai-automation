'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { TESTIMONIALS_CONTENT } from '@/lib/landing/content';
import {
  AnimatedCounter,
  BrandMark,
  SectionReveal,
} from '@/components/landing/shared';

export default function TestimonialsSection() {
  const { featured, rating, metrics, cards, founderCta } = TESTIMONIALS_CONTENT;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-20 text-[#0A0A0A] md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <SectionReveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-[#0A0A0A]">
              Client Proof
            </span>
            <h2
              id="testimonials-heading"
              className="mt-4 max-w-2xl font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl"
            >
              Operators measure us in hours reclaimed and pipeline closed.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#525252] md:text-base">
            Verified outcomes across B2B SaaS, agencies, and multi-location
            service operators running Raijuu systems in production.
          </p>
        </SectionReveal>

        {/* Featured Editorial Quote Card */}
        <SectionReveal>
          <div className="relative min-h-[380px] overflow-hidden rounded-[24px] bg-[#0A0A0A] md:min-h-[440px]">
            <Image
              src={LANDING_MEDIA.featuredTestimonialBg.src}
              alt={LANDING_MEDIA.featuredTestimonialBg.alt}
              width={LANDING_MEDIA.featuredTestimonialBg.width}
              height={LANDING_MEDIA.featuredTestimonialBg.height}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20"
            />

            <div className="relative z-10 flex h-full min-h-[380px] items-center p-5 sm:p-8 md:min-h-[440px] md:p-10">
              <div className="max-w-xl rounded-[20px] border border-white/15 bg-black/65 p-6 text-white backdrop-blur-md sm:p-8">
                <div className="flex items-center gap-1.5" aria-label="5 out of 5 rating">
                  {Array.from({ length: 5 }).map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      className="h-2.5 w-2.5 rounded-full bg-[#FFD400]"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 font-sans text-xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-2xl">
                  &ldquo;{featured.quote}&rdquo;
                </blockquote>
                <div className="mt-6 border-t border-white/15 pt-4">
                  <p className="text-sm font-semibold text-white">
                    {featured.author}
                  </p>
                  <p className="text-xs text-white/75">{featured.role}</p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Rating Block + 2x2 AnimatedCounter Metrics Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#E5E5E2] bg-[#0A0A0A] p-7 text-white">
              <div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-3 w-3 rounded-full bg-[#FFD400]"
                    />
                  ))}
                </div>
                <p className="mt-6 font-mono text-5xl font-bold tracking-[-0.04em] text-[#FFD400] sm:text-6xl">
                  {rating.score}
                </p>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/80">
                {rating.caption}
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {metrics.map((metric, idx) => (
              <SectionReveal key={metric.label} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#E5E5E2] bg-[#F5F5F2] p-6">
                  <p className="font-mono text-4xl font-bold tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl">
                    <AnimatedCounter
                      target={metric.target}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                      decimals={metric.decimals}
                    />
                  </p>
                  <p className="mt-4 text-sm font-medium text-[#525252]">
                    {metric.label}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* 3-Column Testimonial Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map((card, idx) => {
            const avatar =
              LANDING_MEDIA.avatars[
                card.avatarIndex % LANDING_MEDIA.avatars.length
              ];

            return (
              <SectionReveal key={card.author} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-[20px] border border-[#E5E5E2] bg-[#FCFCFA] p-6">
                  <div>
                    <div
                      className="flex items-center gap-1.5"
                      aria-label="5 out of 5 rating"
                    >
                      {Array.from({ length: 5 }).map((_, dotIdx) => (
                        <span
                          key={dotIdx}
                          className="h-2 w-2 rounded-full bg-[#FFD400]"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-base leading-relaxed text-[#0A0A0A]">
                      &ldquo;{card.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-center gap-3.5 border-t border-[#E5E5E2] pt-4">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F5F5F2]">
                      <Image
                        src={avatar.src}
                        alt={avatar.alt}
                        width={avatar.width}
                        height={avatar.height}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0A0A0A]">
                        {card.author}
                      </p>
                      <p className="text-xs text-[#525252]">
                        {card.role} &middot; {card.company}
                      </p>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>

        {/* Mid-page Founder CTA 1:2 Split */}
        <SectionReveal delay={0.1} className="mt-10">
          <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] border border-[#E5E5E2] bg-[#F5F5F2] p-7 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:border-r lg:border-[#E5E5E2] lg:pr-8">
              <BrandMark />
              <div className="flex items-center gap-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#0A0A0A]/15 bg-white">
                  <Image
                    src={LANDING_MEDIA.team.ramon.src}
                    alt={LANDING_MEDIA.team.ramon.alt}
                    width={LANDING_MEDIA.team.ramon.width}
                    height={LANDING_MEDIA.team.ramon.height}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0A0A0A]">
                    {founderCta.author}
                  </p>
                  <p className="text-xs text-[#525252]">{founderCta.role}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="font-sans text-2xl font-semibold leading-snug tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                {founderCta.statement}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#525252]">
                &ldquo;{founderCta.quote}&rdquo;
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={founderCta.primaryCtaHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  {founderCta.primaryCtaLabel}
                  <ArrowUpRight className="h-4 w-4 text-[#FFD400]" aria-hidden="true" />
                </Link>
                <Link
                  href={founderCta.secondaryCtaHref}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#0A0A0A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                >
                  {founderCta.secondaryCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
