'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, Minus, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { FAQ_CONTENT, INSIGHTS_CONTENT } from '@/lib/landing/content';
import {
  SectionReveal,
  useHydratedReducedMotion,
} from '@/components/landing/shared';

type FaqCategory = (typeof FAQ_CONTENT.categories)[number];
type InsightArticle = (typeof INSIGHTS_CONTENT.articles)[number];

export default function FaqInsightsSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>(
    FAQ_CONTENT.categories[0] ?? 'General'
  );
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    FAQ_CONTENT.items[0]?.question ?? null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(
    null
  );
  const prefersReducedMotion = useHydratedReducedMotion();

  const supportEmail = FAQ_CONTENT.supportEmail || 'hello@raijuu.ai';

  const filteredFaqs = FAQ_CONTENT.items.filter(
    (item) => item.category === activeCategory
  );

  const handleCategoryChange = (category: FaqCategory) => {
    setActiveCategory(category);
    const firstInCat = FAQ_CONTENT.items.find(
      (item) => item.category === category
    );
    setOpenQuestion(firstInCat?.question ?? null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(supportEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* FAQ Section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <SectionReveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-[#0A0A0A]">
              Questions &amp; Answers
            </span>
            <h2
              id="faq-heading"
              className="mt-4 font-sans text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl"
            >
              {FAQ_CONTENT.heading}
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.06} className="mt-10 md:mt-12">
            <div className="mx-auto max-w-4xl rounded-[28px] border border-[#E5E5E2] bg-[#F5F5F2] p-5 sm:p-8 lg:p-10">
              {/* Category Tabs */}
              <div
                role="tablist"
                aria-label="FAQ categories"
                className="flex flex-wrap justify-center gap-2"
              >
                {FAQ_CONTENT.categories.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(category)}
                      className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                        isActive
                          ? 'bg-[#FFD400] text-[#0A0A0A] shadow-xs'
                          : 'border border-[#E5E5E2] bg-white text-[#525252] hover:border-[#0A0A0A]/30 hover:text-[#0A0A0A]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Accordions */}
              <div className="mt-7 flex flex-col gap-3">
                {filteredFaqs.map((item, idx) => {
                  const isOpen = openQuestion === item.question;
                  const answerId = `faq-answer-${activeCategory}-${idx}`;

                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-[18px] border border-[#E5E5E2] bg-white"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : item.question)
                        }
                        className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FCFCFA] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A] sm:px-6"
                      >
                        <span className="font-sans text-base font-semibold tracking-[-0.01em] text-[#0A0A0A] sm:text-lg">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? 'border-[#0A0A0A] bg-[#FFD400] text-[#0A0A0A]'
                              : 'border-[#E5E5E2] bg-[#F5F5F2] text-[#0A0A0A]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={answerId}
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
                            <div className="border-t border-[#E5E5E2] px-5 py-4 text-sm leading-relaxed text-[#525252] sm:px-6 sm:text-base">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Support Pill */}
              <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-full border border-[#E5E5E2] bg-white px-5 py-3 sm:flex-row">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {LANDING_MEDIA.avatars.slice(0, 3).map((avatar, idx) => (
                      <div
                        key={avatar.src + idx}
                        className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-[#F5F5F2]"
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
                  <p className="text-xs font-medium text-[#525252] sm:text-sm">
                    Still have a technical question? Talk directly with an
                    architect.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#0A0A0A] px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#FFD400]"
                        aria-hidden="true"
                      />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-[#FFD400]"
                        aria-hidden="true"
                      />
                      {supportEmail}
                    </>
                  )}
                </button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Insights / Playbooks Section */}
      <section
        id="insights"
        aria-labelledby="insights-heading"
        className="border-t border-[#E5E5E2] bg-[#FCFCFA] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Intro */}
            <SectionReveal className="flex flex-col justify-between lg:col-span-4">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#E5E5E2] bg-white px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-[#0A0A0A]">
                  Playbooks &amp; Field Notes
                </span>
                <h2
                  id="insights-heading"
                  className="mt-4 font-sans text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl"
                >
                  {INSIGHTS_CONTENT.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  {INSIGHTS_CONTENT.description}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href={INSIGHTS_CONTENT.ctaHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  {INSIGHTS_CONTENT.ctaLabel}
                  <ArrowUpRight
                    className="h-4 w-4 text-[#FFD400]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </SectionReveal>

            {/* Right 2 Tall Image-Backed Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {INSIGHTS_CONTENT.articles.map((article, idx) => {
                const media =
                  LANDING_MEDIA.insights[article.imageIndex] ??
                  LANDING_MEDIA.insights[idx % LANDING_MEDIA.insights.length];

                return (
                  <SectionReveal key={article.id} delay={idx * 0.08}>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="group relative flex min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#0A0A0A] p-6 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:min-h-[420px] sm:p-7"
                    >
                      <Image
                        src={media.src}
                        alt={media.alt}
                        width={media.width}
                        height={media.height}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25"
                      />

                      <div className="relative z-10 flex w-full items-center justify-between gap-3">
                        <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                          {article.category}
                        </span>
                        <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
                          {article.date}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <p className="font-mono text-xs uppercase tracking-widest text-[#FFD400]">
                          {article.readTime}
                        </p>
                        <h3 className="mt-2 font-sans text-2xl font-semibold leading-snug tracking-[-0.03em] text-white">
                          {article.title}
                        </h3>
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/80">
                          {article.excerpt}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFD400]">
                          Read playbook
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Playbook Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="playbook-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#E5E5E2] bg-white p-6 text-[#0A0A0A] shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#FFD400] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                  {activeArticle.category}
                </span>
                <span className="font-mono text-xs text-[#525252]">
                  {activeArticle.date} &middot; {activeArticle.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close playbook modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] text-[#0A0A0A] transition-colors hover:bg-[#FFD400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="playbook-modal-title"
              className="mt-5 font-sans text-2xl font-semibold leading-snug tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl"
            >
              {activeArticle.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#525252]">
              {activeArticle.excerpt}
            </p>

            <div className="mt-6 rounded-[18px] border border-[#E5E5E2] bg-[#F5F5F2] p-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A0A0A]">
                Key Implementation Takeaways
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {activeArticle.takeaways.map((takeaway) => (
                  <li
                    key={takeaway}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#0A0A0A]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFD400] text-[#0A0A0A]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E2] pt-5">
              <Link
                href="/demo"
                onClick={() => setActiveArticle(null)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFD400] px-6 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400]"
              >
                Run the 60s AI Audit
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#E5E5E2] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:border-[#0A0A0A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
