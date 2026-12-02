'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Pause, Play, Star } from 'lucide-react';
import { HERO_CONTENT } from '@/lib/landing/content';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { useHydratedReducedMotion } from '@/components/landing/shared';

export function HeroSection() {
  const shouldReduceMotion = useHydratedReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);

  const isPlaying = userPaused !== null ? !userPaused : !shouldReduceMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.play().catch(() => {
        // Autoplay may be blocked by browser policy; poster remains visible.
      });
    } else {
      video.pause();
    }
  }, [isPlaying]);

  const toggleMotion = () => {
    setUserPaused(isPlaying);
  };

  return (
    <section
      aria-label="Raijuu Hero"
      className="bg-[#FFD400] p-2.5 sm:p-4 md:p-5"
    >
      <div className="relative mx-auto flex min-h-[88vh] max-w-[1440px] flex-col justify-between overflow-hidden rounded-[28px] border border-black/15 bg-[#0A0A0A] px-5 pb-7 pt-24 text-white sm:px-8 sm:pb-9 sm:pt-28 md:rounded-[36px] md:px-12 md:pb-12 md:pt-32">
        {/* Background looping video + dark scrim */}
        <video
          ref={videoRef}
          src={LANDING_MEDIA.heroVideo.src}
          poster={LANDING_MEDIA.heroVideo.poster}
          muted
          loop
          playsInline
          autoPlay={!shouldReduceMotion}
          aria-label={LANDING_MEDIA.heroVideo.alt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/60 to-[#0A0A0A]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#FFD400]/10 blur-[120px]"
        />

        {/* Top row: Eyebrow + Motion toggle */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-mono uppercase tracking-wider text-white backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full bg-[#FFD400]"
              aria-hidden="true"
            />
            <span>{HERO_CONTENT.badge}</span>
          </div>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={!isPlaying}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#FFD400]" aria-hidden="true" />
                <span>Pause motion</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#FFD400]" aria-hidden="true" />
                <span>Play motion</span>
              </>
            )}
          </button>
        </div>

        {/* Center-left primary stack */}
        <div className="relative z-10 my-10 max-w-4xl md:my-14">
          <h1
            className="font-sans font-extrabold leading-[1.02] tracking-[-0.04em] text-white"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)' }}
          >
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:mt-6 md:text-xl">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFD400] px-7 py-3 text-sm font-bold text-[#0A0A0A] shadow-sm transition-colors hover:bg-[#F0C400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400] sm:text-base"
            >
              <span>{HERO_CONTENT.secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        {/* Bottom row: Trust strip + marquee on left, Featured Result floating card on right */}
        <div className="relative z-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7 xl:col-span-8">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5">
                {LANDING_MEDIA.avatars.map((avatar, idx) => (
                  <div
                    key={avatar.src}
                    className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#0A0A0A] bg-[#161616]"
                    style={{ zIndex: LANDING_MEDIA.avatars.length - idx }}
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#FFD400] text-[#FFD400]"
                    />
                  ))}
                </div>
                <p className="text-xs font-medium text-white/85 sm:text-sm">
                  {HERO_CONTENT.trustLabel}
                </p>
              </div>
            </div>

            {/* Seamless horizontal CSS marquee */}
            <div
              className="relative overflow-hidden border-t border-white/10 pt-4"
              aria-label="Industries and platforms supported"
            >
              {shouldReduceMotion ? (
                <div className="flex flex-wrap gap-2">
                  {HERO_CONTENT.marqueeItems.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="flex w-max animate-marquee items-center gap-3">
                  {[...HERO_CONTENT.marqueeItems, ...HERO_CONTENT.marqueeItems].map(
                    (item, index) => (
                      <span
                        key={`${item}-${index}`}
                        aria-hidden={index >= HERO_CONTENT.marqueeItems.length}
                        className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-white/80"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#FFD400]"
                          aria-hidden="true"
                        />
                        {item}
                      </span>
                    )
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom-right floating Featured Result card */}
          <div className="lg:col-span-5 xl:col-span-4 lg:justify-self-end w-full max-w-sm">
            <Link
              href={HERO_CONTENT.floatingCase.href}
              className="group block rounded-[20px] border border-black/10 bg-[#FCFCFA] p-4 text-[#0A0A0A] shadow-2xl transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400] sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#0A0A0A] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                  {HERO_CONTENT.floatingCase.badge}
                </span>
                <span className="inline-flex items-center rounded-lg bg-[#FFD400] px-2.5 py-1 font-mono text-xl font-extrabold tracking-tight text-[#0A0A0A]">
                  {HERO_CONTENT.floatingCase.metric}
                </span>
              </div>

              <div className="relative mt-3.5 aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#161616]">
                <Image
                  src={LANDING_MEDIA.caseStudyHero.src}
                  alt={LANDING_MEDIA.caseStudyHero.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-3.5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-base font-extrabold tracking-[-0.02em] text-[#0A0A0A]">
                    {HERO_CONTENT.floatingCase.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#525252]">
                    {HERO_CONTENT.floatingCase.subtitle}
                  </p>
                  <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A]">
                    {HERO_CONTENT.floatingCase.metricLabel}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F2] text-[#0A0A0A] transition-colors group-hover:bg-[#FFD400]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
