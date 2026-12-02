'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { PRICING_CONTENT } from '@/lib/landing/content';
import { SectionReveal } from '@/components/landing/shared';

export default function PricingSection() {
  const { headingBright, headingMuted, trustNote, discoveryNote, tiers } =
    PRICING_CONTENT;

  const defaultTierId =
    tiers.find((tier) => tier.popular)?.id ?? tiers[0]?.id ?? '';
  const [selectedTierId, setSelectedTierId] = useState<string>(defaultTierId);

  const activeTier =
    tiers.find((tier) => tier.id === selectedTierId) ?? tiers[0];
  const isPopularSelected = Boolean(activeTier?.popular);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-white py-10 text-white md:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-[#0A0A0A] p-6 sm:p-10 lg:p-14 md:rounded-[36px]">
          <SectionReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="pricing-heading"
              className="max-w-3xl font-sans text-4xl font-semibold leading-[1.03] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            >
              <span className="text-white">{headingBright} </span>
              <span className="text-[#8C8C8C]">{headingMuted}</span>
            </h2>

            <div className="flex items-center gap-3.5">
              <div className="flex -space-x-2.5">
                {LANDING_MEDIA.avatars.slice(0, 4).map((avatar, idx) => (
                  <div
                    key={avatar.src + idx}
                    className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#0A0A0A] bg-[#161616]"
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      width={avatar.width}
                      height={avatar.height}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="max-w-[180px] text-xs leading-snug text-white/75">
                {trustNote}
              </p>
            </div>
          </SectionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12">
            {/* Left Column: Radio-style Tier Selector */}
            <div className="flex flex-col justify-between rounded-[24px] bg-[#F5F5F2] p-5 text-[#0A0A0A] sm:p-7 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                  Select Engagement Plan
                </p>

                <div
                  role="radiogroup"
                  aria-label="Raijuu pricing tiers"
                  className="mt-4 flex flex-col gap-3"
                >
                  {tiers.map((tier) => {
                    const isSelected = tier.id === activeTier?.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`group flex min-h-[76px] w-full items-center justify-between gap-4 rounded-[18px] border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                          isSelected
                            ? 'border-[#0A0A0A] bg-white shadow-sm'
                            : 'border-[#E5E5E2] bg-white/60 hover:border-[#0A0A0A]/40 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            aria-hidden="true"
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                              isSelected
                                ? 'border-[#0A0A0A] bg-[#0A0A0A]'
                                : 'border-[#0A0A0A]/30 bg-transparent'
                            }`}
                          >
                            {isSelected && (
                              <span className="h-2 w-2 rounded-full bg-[#FFD400]" />
                            )}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-sans text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                                {tier.name}
                              </span>
                              {tier.popular && (
                                <span className="inline-flex items-center rounded-full bg-[#FFD400] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A]">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-[#525252]">
                              {tier.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="font-mono text-lg font-bold tracking-[-0.02em] text-[#0A0A0A]">
                            {tier.price}
                          </span>
                          {tier.period && (
                            <span className="block font-mono text-[11px] text-[#525252]">
                              {tier.period}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 rounded-[16px] border border-[#E5E5E2] bg-white px-4 py-3.5">
                <p className="text-xs leading-relaxed text-[#525252]">
                  {discoveryNote}
                </p>
              </div>
            </div>

            {/* Right Column: Dynamic Tier Detail Panel */}
            {activeTier && (
              <div
                className={`flex flex-col justify-between rounded-[24px] p-6 transition-colors duration-200 sm:p-9 lg:col-span-7 ${
                  isPopularSelected
                    ? 'bg-[#FFD400] text-[#0A0A0A]'
                    : 'border border-white/10 bg-[#161616] text-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest ${
                        isPopularSelected
                          ? 'bg-[#0A0A0A] text-[#FFD400]'
                          : 'bg-white/10 text-[#FFD400]'
                      }`}
                    >
                      {activeTier.popular ? 'Most Popular Plan' : activeTier.name}
                    </span>
                    <span
                      className={`font-mono text-xs uppercase tracking-wider ${
                        isPopularSelected ? 'text-[#0A0A0A]/80' : 'text-white/60'
                      }`}
                    >
                      Cancel or scale anytime
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-baseline gap-2">
                    <span className="font-sans text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                      {activeTier.price}
                    </span>
                    {activeTier.period && (
                      <span
                        className={`font-mono text-sm ${
                          isPopularSelected
                            ? 'text-[#0A0A0A]/80'
                            : 'text-white/65'
                        }`}
                      >
                        {activeTier.period}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.03em]">
                    {activeTier.name} &mdash; {activeTier.tagline}
                  </h3>
                  <p
                    className={`mt-2 max-w-xl text-sm leading-relaxed sm:text-base ${
                      isPopularSelected ? 'text-[#0A0A0A]/85' : 'text-white/75'
                    }`}
                  >
                    {activeTier.summary}
                  </p>

                  <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeTier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-snug"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isPopularSelected
                              ? 'bg-[#0A0A0A] text-[#FFD400]'
                              : 'bg-[#FFD400] text-[#0A0A0A]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span
                          className={
                            isPopularSelected
                              ? 'font-medium text-[#0A0A0A]'
                              : 'text-white/90'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href={activeTier.ctaHref}
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isPopularSelected
                        ? 'bg-[#0A0A0A] text-white hover:bg-[#161616] focus-visible:outline-[#0A0A0A]'
                        : 'bg-[#FFD400] text-[#0A0A0A] hover:bg-[#F0C400] focus-visible:outline-[#FFD400]'
                    }`}
                  >
                    {activeTier.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="#contact"
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-2 text-xs font-semibold underline-offset-4 hover:underline ${
                      isPopularSelected ? 'text-[#0A0A0A]' : 'text-white/80'
                    }`}
                  >
                    Need custom scope? Talk to engineering
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
