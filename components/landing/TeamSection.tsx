'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { TEAM_CONTENT } from '@/lib/landing/content';
import {
  SectionReveal,
  useHydratedReducedMotion,
} from '@/components/landing/shared';

export default function TeamSection() {
  const [expandedMember, setExpandedMember] = useState<string | null>(
    TEAM_CONTENT.members[0]?.number ?? null
  );
  const prefersReducedMotion = useHydratedReducedMotion();

  const toggleMember = (memberNumber: string) => {
    setExpandedMember((prev) => (prev === memberNumber ? null : memberNumber));
  };

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative bg-[#FFD400] py-20 text-[#0A0A0A] md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <SectionReveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0A0A0A]/20 bg-[#0A0A0A]/5 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-[#0A0A0A]">
              Operators &amp; Engineers
            </span>
            <h2
              id="team-heading"
              className="mt-4 max-w-2xl font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl md:text-6xl"
            >
              {TEAM_CONTENT.heading}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#0A0A0A]/80 md:text-lg">
            Senior automation architects, applied AI engineers, and revenue
            systems specialists shipping directly into your stack.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_CONTENT.members.map((member, index) => {
            const portrait = LANDING_MEDIA.team[member.mediaKey];
            const isExpanded = expandedMember === member.number;
            const panelId = `team-specialty-${member.number}`;

            return (
              <SectionReveal key={member.number} delay={index * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-[20px] border border-[#0A0A0A]/10 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#0A0A0A]/15 bg-[#F5F5F2]">
                          <Image
                            src={portrait.src}
                            alt={portrait.alt}
                            width={portrait.width}
                            height={portrait.height}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-sans text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                            {member.name}
                          </h3>
                          <p className="mt-0.5 text-sm text-[#525252]">
                            {member.role}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono text-xs font-semibold tracking-wider text-[#525252]">
                        {member.number}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-[#E5E5E2] pt-4">
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#525252]">
                              Specialty
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#0A0A0A]/85">
                              {member.specialty}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E2]/80 pt-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#525252]">
                      {isExpanded ? 'Hide focus' : 'View focus'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleMember(member.number)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      aria-label={
                        isExpanded
                          ? `Collapse specialty for ${member.name}`
                          : `Expand specialty for ${member.name}`
                      }
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#0A0A0A]/15 bg-[#F5F5F2] text-[#0A0A0A] transition-colors hover:bg-[#FFD400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                    >
                      {isExpanded ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal delay={0.15} className="mt-8">
          <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[24px] bg-[#0A0A0A] p-6 text-white sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#FFD400]">
                Careers at Raijuu
              </span>
              <h3 className="mt-4 font-sans text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                {TEAM_CONTENT.hiring.title}
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
                {TEAM_CONTENT.hiring.description}
              </p>
              <div className="mt-6">
                <Link
                  href={TEAM_CONTENT.hiring.ctaHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFD400] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400]"
                >
                  {TEAM_CONTENT.hiring.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-white/10 bg-[#161616]">
                <Image
                  src={LANDING_MEDIA.careersPhoto.src}
                  alt={LANDING_MEDIA.careersPhoto.alt}
                  width={LANDING_MEDIA.careersPhoto.width}
                  height={LANDING_MEDIA.careersPhoto.height}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
