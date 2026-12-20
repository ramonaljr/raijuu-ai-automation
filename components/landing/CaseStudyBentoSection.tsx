'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '@/lib/landing/portfolio';
import {
  SectionReveal,
  useHydratedReducedMotion,
} from '@/components/landing/shared';

function splitLogicSteps(logic: string): string[] {
  return logic
    .split('→')
    .map((step) => step.trim())
    .filter(Boolean);
}

export default function CaseStudyBentoSection() {
  const [activeProject, setActiveProject] = useState<PortfolioProject>(
    PORTFOLIO_PROJECTS[0]
  );
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');
  const [modalProject, setModalProject] = useState<PortfolioProject | null>(
    null
  );

  const prefersReducedMotion = useHydratedReducedMotion();

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter(
          (project) => project.category === selectedCategory
        );

  const getCategoryCount = (category: PortfolioCategory): number => {
    if (category === 'All') return PORTFOLIO_PROJECTS.length;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === category).length;
  };

  useEffect(() => {
    if (!modalProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalProject]);

  const activeLogicSteps = splitLogicSteps(activeProject.logic);
  const modalLogicSteps = modalProject
    ? splitLogicSteps(modalProject.logic)
    : [];

  return (
    <section
      id="case-study"
      aria-labelledby="case-study-heading"
      className="relative scroll-mt-24 bg-white py-12 text-[#0A0A0A] md:py-20"
    >
      <span id="projects-section" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-[28px] border border-[#E5E5E2] bg-[#F5F5F2] p-5 sm:p-8 lg:p-12">
          {/* Part A — Interactive Spotlight Bento */}
          <div id="case-study-spotlight" className="scroll-mt-24">
            <SectionReveal className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#0A0A0A]">
                    Portfolio &middot; {activeProject.category} &middot;{' '}
                    {activeProject.platform}
                  </span>
                  {activeProject.sampleClient && (
                    <span className="inline-flex items-center rounded-full border border-[#0A0A0A]/15 bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#525252]">
                      Sample-Data Working Build
                    </span>
                  )}
                </div>

                <h2
                  id="case-study-heading"
                  className="mt-4 max-w-3xl font-sans text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#0A0A0A] sm:text-4xl md:text-5xl"
                >
                  <span className="mr-2 font-mono text-2xl font-bold text-[#525252] sm:text-3xl">
                    {activeProject.index}
                  </span>
                  {activeProject.title}
                </h2>
              </div>

              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                View GitHub Repo
                <ExternalLink
                  className="h-4 w-4 text-[#FFD400]"
                  aria-hidden="true"
                />
              </a>
            </SectionReveal>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Left Column: Metadata + Failsafe Card + All 3 ROI Stat Cards */}
              <div className="flex flex-col gap-5 lg:col-span-5">
                <SectionReveal>
                  <div className="rounded-[22px] border border-[#E5E5E2] bg-white p-6 sm:p-7">
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                      Architecture Metadata
                    </p>
                    <dl className="mt-5 divide-y divide-[#E5E5E2]">
                      <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#525252]">
                          Organisation
                        </dt>
                        <dd className="text-right text-sm font-semibold text-[#0A0A0A]">
                          {activeProject.organisation}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#525252]">
                          Platform
                        </dt>
                        <dd className="text-right font-mono text-sm font-semibold text-[#0A0A0A]">
                          {activeProject.platform}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 rounded-[16px] border border-[#E5E5E2] bg-[#FCFCFA] p-4 sm:p-5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFD400] ring-4 ring-[#FFF6CC] ${
                            prefersReducedMotion ? '' : 'animate-pulse'
                          }`}
                          aria-hidden="true"
                        />
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#525252]">
                          Failsafe Guardrail
                        </p>
                      </div>
                      <p className="mt-2 font-sans text-base font-semibold text-[#0A0A0A]">
                        {activeProject.failsafeHeadline}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#525252] sm:text-sm">
                        {activeProject.failsafeDesc}
                      </p>
                    </div>
                  </div>
                </SectionReveal>

                <div className="grid grid-cols-1 gap-4">
                  {activeProject.roi.map((item, idx) => (
                    <SectionReveal key={`${activeProject.slug}-${item.label}`} delay={idx * 0.04}>
                      <div className="rounded-[20px] border border-[#E5E5E2] bg-white p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="inline-flex items-center rounded-full bg-[#FFD400] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A]">
                            {item.label}
                          </span>
                          <p className="font-mono text-2xl font-bold tracking-[-0.04em] text-[#0A0A0A] sm:text-3xl">
                            {item.value}
                          </p>
                        </div>
                        {item.desc && (
                          <p className="mt-3 text-xs leading-relaxed text-[#525252] sm:text-sm">
                            {item.desc}
                          </p>
                        )}
                      </div>
                    </SectionReveal>
                  ))}
                </div>
              </div>

              {/* Right Column: Integrations + Logic Pipeline + Problem/Solution + Image + Dual CTA */}
              <div className="flex flex-col gap-5 lg:col-span-7">
                <SectionReveal delay={0.04}>
                  <div className="rounded-[22px] border border-[#E5E5E2] bg-white p-6 sm:p-7">
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                      Connected Integrations
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeProject.integrations.map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex items-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] px-3 py-1 font-mono text-xs font-medium text-[#0A0A0A]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-[#E5E5E2] pt-5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                        Workflow Logic Pipeline
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {activeLogicSteps.map((step, stepIdx) => (
                          <div
                            key={`${activeProject.slug}-step-${stepIdx}`}
                            className="flex items-center gap-1.5"
                          >
                            <span className="inline-flex items-center rounded-full border border-[#0A0A0A]/15 bg-[#FCFCFA] px-3 py-1 text-xs font-medium text-[#0A0A0A]">
                              <span className="mr-1.5 font-mono text-[10px] font-bold text-[#525252]">
                                {String(stepIdx + 1).padStart(2, '0')}
                              </span>
                              {step}
                            </span>
                            {stepIdx < activeLogicSteps.length - 1 && (
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-[#525252]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E5E5E2] pt-5 sm:grid-cols-2">
                      <div className="rounded-[16px] bg-[#F5F5F2] p-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#525252]">
                          The Bottleneck
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#0A0A0A]/90 sm:text-sm">
                          {activeProject.problem}
                        </p>
                      </div>
                      <div className="rounded-[16px] border border-[#FFD400]/60 bg-[#FFF6CC]/45 p-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0A0A0A]">
                          The Production Build
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#0A0A0A]/90 sm:text-sm">
                          {activeProject.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                </SectionReveal>

                <SectionReveal delay={0.08}>
                  <div className="relative overflow-hidden rounded-[22px] bg-[#0A0A0A] p-3">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
                      <Image
                        src={activeProject.image}
                        alt={activeProject.title}
                        width={1200}
                        height={800}
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                          {activeProject.outcome.value} &middot;{' '}
                          {activeProject.outcome.label}
                        </span>
                        <span className="rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
                          {activeProject.platform} Workflow
                        </span>
                      </div>
                    </div>
                  </div>
                </SectionReveal>

                <SectionReveal delay={0.12}>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Link
                      href="/demo"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FFD400] px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:text-base"
                    >
                      Build Something Like This
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#0A0A0A]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#FCFCFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:text-base"
                    >
                      Inspect Source on GitHub
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </SectionReveal>
              </div>
            </div>
          </div>

          {/* Part B — All 11 Portfolio Projects Filterable Grid */}
          <div className="mt-14 border-t border-[#E5E5E2] pt-12 lg:mt-16 lg:pt-14">
            <SectionReveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#0A0A0A]/15 bg-white px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#0A0A0A]">
                  Workflow Library
                </span>
                <h3 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                  All 11 Automation Builds
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  Working demonstration builds using sample data — inspect any
                  workflow architecture or view the full repository on GitHub.
                </p>
              </div>

              {/* Accessible Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter automation builds by category"
                className="flex flex-wrap gap-2"
              >
                {PORTFOLIO_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  const count = getCategoryCount(category);
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:text-sm ${
                        isActive
                          ? 'bg-[#FFD400] text-[#0A0A0A] shadow-xs'
                          : 'border border-[#E5E5E2] bg-white text-[#525252] hover:border-[#0A0A0A]/35 hover:text-[#0A0A0A]'
                      }`}
                    >
                      {category}{' '}
                      <span
                        className={`ml-1 font-mono text-[11px] ${
                          isActive ? 'text-[#0A0A0A]/80' : 'text-[#525252]'
                        }`}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </SectionReveal>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => {
                const isSelected = activeProject.slug === project.slug;
                const visibleIntegrations = project.integrations.slice(0, 4);
                const overflowCount =
                  project.integrations.length - visibleIntegrations.length;

                return (
                  <article
                    key={project.slug}
                    className={`flex h-full flex-col justify-between overflow-hidden rounded-[22px] border bg-white transition-all duration-200 ${
                      isSelected
                        ? 'border-[#0A0A0A] ring-2 ring-[#FFD400]'
                        : 'border-[#E5E5E2] hover:border-[#0A0A0A]/35 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={1200}
                          height={800}
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25"
                        />
                        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full bg-[#0A0A0A] px-3 py-1 font-mono text-[11px] font-semibold text-white">
                            {project.platform}
                          </span>
                          <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3 py-1 font-mono text-[11px] font-semibold text-[#0A0A0A]">
                            {project.outcome.value} {project.outcome.label}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
                          <span>{project.index}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{project.organisation}</span>
                        </div>

                        <h4 className="mt-2.5 font-sans text-lg font-semibold leading-snug tracking-[-0.02em] text-[#0A0A0A]">
                          {project.title}
                        </h4>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#525252]">
                          {project.description}
                        </p>

                        <div className="mt-4 flex items-center gap-2 rounded-[12px] border border-[#E5E5E2] bg-[#FCFCFA] px-3 py-2">
                          <ShieldCheck
                            className="h-4 w-4 shrink-0 text-[#0A0A0A]"
                            aria-hidden="true"
                          />
                          <span className="truncate text-xs font-medium text-[#0A0A0A]">
                            {project.failsafeHeadline}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {visibleIntegrations.map((tool) => (
                            <span
                              key={tool}
                              className="inline-flex items-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0A0A0A]"
                            >
                              {tool}
                            </span>
                          ))}
                          {overflowCount > 0 && (
                            <span className="inline-flex items-center rounded-full border border-[#E5E5E2] bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#525252]">
                              +{overflowCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 border-t border-[#E5E5E2] px-5 py-4 sm:px-6">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProject(project);
                          setModalProject(project);
                        }}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FFD400] px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:text-sm"
                      >
                        Inspect Build
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#0A0A0A]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:text-sm"
                      >
                        GitHub
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Detail Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setModalProject(null)}
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-[#E5E5E2] bg-white p-6 text-[#0A0A0A] shadow-2xl sm:p-8"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                    {modalProject.index} &middot; {modalProject.category} &middot;{' '}
                    {modalProject.platform}
                  </span>
                  <span className="rounded-full border border-[#E5E5E2] bg-[#F5F5F2] px-3 py-1 font-mono text-xs text-[#525252]">
                    {modalProject.organisation}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close build inspection modal"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] text-[#0A0A0A] transition-colors hover:bg-[#FFD400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <h3
                id="portfolio-modal-title"
                className="mt-4 font-sans text-2xl font-semibold leading-snug tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl"
              >
                {modalProject.title}
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] bg-[#F5F5F2] p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#525252]">
                    Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]">
                    {modalProject.problem}
                  </p>
                </div>
                <div className="rounded-[16px] border border-[#FFD400]/60 bg-[#FFF6CC]/45 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#0A0A0A]">
                    Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]">
                    {modalProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-[18px] border border-[#E5E5E2] bg-[#FCFCFA] p-4 sm:p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                  Full Logic Pipeline
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {modalLogicSteps.map((step, idx) => (
                    <div
                      key={`${modalProject.slug}-modal-step-${idx}`}
                      className="flex items-center gap-1.5"
                    >
                      <span className="inline-flex items-center rounded-full border border-[#0A0A0A]/15 bg-white px-3 py-1 text-xs font-medium text-[#0A0A0A]">
                        <span className="mr-1.5 font-mono text-[10px] font-bold text-[#525252]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {step}
                      </span>
                      {idx < modalLogicSteps.length - 1 && (
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#525252]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {modalProject.roi.map((item) => (
                  <div
                    key={`${modalProject.slug}-modal-roi-${item.label}`}
                    className="rounded-[16px] border border-[#E5E5E2] bg-[#F5F5F2] p-4"
                  >
                    <p className="font-mono text-2xl font-bold tracking-[-0.04em] text-[#0A0A0A]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                      {item.label}
                    </p>
                    {item.desc && (
                      <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                        {item.desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[16px] border border-[#0A0A0A]/15 bg-[#0A0A0A] p-4 text-white">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#FFD400]"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FFD400]">
                    Failsafe: {modalProject.failsafeHeadline}
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  {modalProject.failsafeDesc}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E2] pt-5">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={modalProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFD400] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400]"
                  >
                    View GitHub Repo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/demo"
                    onClick={() => setModalProject(null)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#161616]"
                  >
                    Build Something Like This
                    <ArrowUpRight
                      className="h-4 w-4 text-[#FFD400]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#E5E5E2] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:border-[#0A0A0A]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
