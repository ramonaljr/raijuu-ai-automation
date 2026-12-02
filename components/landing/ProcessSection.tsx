'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Plus, X } from 'lucide-react';
import { PROCESS_CONTENT } from '@/lib/landing/content';
import { LANDING_MEDIA } from '@/lib/landing/media';
import {
  SectionReveal,
  useHydratedReducedMotion,
} from '@/components/landing/shared';

export function ProcessSection() {
  const shouldReduceMotion = useHydratedReducedMotion();
  const [activePhaseId, setActivePhaseId] = useState<string>(
    PROCESS_CONTENT.phases[0].id
  );
  const [modalOpen, setModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!modalOpen) return;

    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen]);

  const closeModal = () => {
    setModalOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <section
      id="process"
      className="bg-white px-4 py-20 text-[#0A0A0A] sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        <SectionReveal>
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#525252]">
              How We Ship
            </p>
            <h2 className="font-sans text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl">
              {PROCESS_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
              {PROCESS_CONTENT.subtext}
            </p>
          </div>
        </SectionReveal>

        {/* 4-phase interactive horizontal expanding accordion */}
        <div
          className="mt-12 flex flex-col gap-3 lg:h-[420px] lg:flex-row"
          role="region"
          aria-label="Raijuu delivery process phases"
        >
          {PROCESS_CONTENT.phases.map((phase) => {
            const isActive = activePhaseId === phase.id;
            return (
              <button
                key={phase.id}
                type="button"
                aria-expanded={isActive}
                onClick={() => setActivePhaseId(phase.id)}
                className={`group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                  shouldReduceMotion
                    ? ''
                    : 'transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                } ${
                  isActive
                    ? 'flex flex-col justify-between rounded-[24px] border border-[#0A0A0A] bg-[#0A0A0A] p-6 text-white sm:p-8 lg:flex-[3.2]'
                    : 'flex min-h-[76px] flex-col justify-between rounded-[24px] border border-[#E5E5E2] bg-[#F5F5F2] p-5 text-[#0A0A0A] hover:bg-[#ECECE7] sm:p-6 lg:min-w-[120px] lg:flex-[1]'
                }`}
              >
                <span className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider ${
                      isActive
                        ? 'bg-[#FFD400] text-[#0A0A0A]'
                        : 'border border-[#E5E5E2] bg-white text-[#0A0A0A]'
                    }`}
                  >
                    <span>{phase.number}</span>
                    {!isActive && <span className="lg:hidden">{phase.label}</span>}
                    {isActive && <span>{phase.label}</span>}
                  </span>

                  {!isActive && (
                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E5E2] bg-white text-[#0A0A0A] transition-colors group-hover:bg-[#FFD400]"
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  )}
                </span>

                {isActive ? (
                  <span className="mt-6 flex flex-col gap-4">
                    <span className="block font-sans text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-3xl">
                      {phase.title}
                    </span>
                    <span className="block max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                      {phase.description}
                    </span>
                    <span className="mt-2 inline-flex w-fit items-center rounded-xl border border-white/15 bg-white/10 px-4 py-2 font-mono text-xs font-medium text-[#FFD400]">
                      Deliverable: {phase.deliverable}
                    </span>
                  </span>
                ) : (
                  <span className="mt-3 hidden flex-col gap-1.5 lg:flex">
                    <span className="font-sans text-lg font-extrabold tracking-[-0.02em] text-[#0A0A0A]">
                      {phase.label}
                    </span>
                    <span className="line-clamp-2 text-xs leading-relaxed text-[#525252]">
                      {phase.title}
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Wide rounded Process Video showcase card */}
        <SectionReveal delay={0.05}>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label={`Play video: ${PROCESS_CONTENT.videoCard.title}`}
            className="group relative mt-8 block w-full overflow-hidden rounded-[28px] border border-[#E5E5E2] bg-[#0A0A0A] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            <Image
              src={LANDING_MEDIA.processVideo.poster}
              alt={LANDING_MEDIA.processVideo.alt}
              fill
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="object-cover opacity-55 transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/70 to-[#0A0A0A]/45"
            />

            <span className="relative z-10 flex min-h-[260px] flex-col justify-between gap-6 p-7 sm:min-h-[320px] sm:p-10 md:flex-row md:items-end md:p-12">
              <span className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  {PROCESS_CONTENT.videoCard.eyebrow}
                </span>
                <span className="mt-4 block font-sans text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-3xl md:text-4xl">
                  {PROCESS_CONTENT.videoCard.title}
                </span>
                <span className="mt-3 block text-sm text-white/75 sm:text-base">
                  {PROCESS_CONTENT.videoCard.caption}
                </span>
              </span>

              <span className="flex flex-wrap items-center gap-3 self-start md:self-end">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs font-medium text-white backdrop-blur-md">
                  {PROCESS_CONTENT.videoCard.duration}
                </span>
                <span className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FFD400] px-6 py-3 text-sm font-bold text-[#0A0A0A] transition-colors group-hover:bg-[#F0C400]">
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>{PROCESS_CONTENT.videoCard.ctaLabel}</span>
                </span>
              </span>
            </span>
          </button>
        </SectionReveal>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-[#525252]">
          {PROCESS_CONTENT.closingLine}
        </p>
      </div>

      {/* Video Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={PROCESS_CONTENT.videoCard.title}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            onClick={closeModal}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#0A0A0A] p-4 shadow-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#FFD400]">
                  {PROCESS_CONTENT.videoCard.eyebrow} ·{' '}
                  {PROCESS_CONTENT.videoCard.duration}
                </p>
                <h3 className="mt-1 font-sans text-base font-bold text-white sm:text-lg">
                  {PROCESS_CONTENT.videoCard.title}
                </h3>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={closeModal}
                aria-label="Close process video modal"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full bg-white text-[#0A0A0A] transition-colors hover:bg-[#FFD400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <video
              src={LANDING_MEDIA.processVideo.src}
              poster={LANDING_MEDIA.processVideo.poster}
              controls
              autoPlay={!shouldReduceMotion}
              playsInline
              className="aspect-video w-full rounded-2xl bg-black object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
