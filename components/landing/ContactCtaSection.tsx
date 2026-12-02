'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, Loader2, Sparkles, Zap } from 'lucide-react';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { CONTACT_CONTENT } from '@/lib/landing/content';
import {
  submitLandingInquiry,
  type LandingInquiryResult,
} from '@/app/actions/contact';
import { SectionReveal } from '@/components/landing/shared';

export default function ContactCtaSection() {
  const {
    heading,
    deliverables,
    quote,
    quoteAuthor,
    quoteRole,
    serviceOptions,
    revenueOptions,
    stats,
  } = CONTACT_CONTENT;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    serviceOptions[0] ?? 'Workflow Automation',
  ]);
  const [revenue, setRevenue] = useState<string>(revenueOptions[0] ?? '');
  const [challenge, setChallenge] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<LandingInquiryResult | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult(null);

    if (!name.trim() || !email.trim()) {
      setResult({
        ok: false,
        message: 'Please provide your name and work email.',
      });
      return;
    }

    if (selectedServices.length === 0) {
      setResult({
        ok: false,
        message: 'Select at least one automation focus area.',
      });
      return;
    }

    if (!acceptedTerms) {
      setResult({
        ok: false,
        message: 'Please accept the inquiry privacy consent before submitting.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitLandingInquiry({
        name: name.trim(),
        email: email.trim(),
        services: selectedServices,
        revenue,
        challenge: challenge.trim(),
        acceptedTerms,
      });
      setResult(response);
      if (response.ok) {
        setName('');
        setEmail('');
        setChallenge('');
      }
    } catch {
      setResult({
        ok: false,
        message: 'Unable to submit right now. Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-10 text-white md:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#0A0A0A] p-6 sm:p-10 lg:p-14 md:rounded-[36px]">
          {/* Backdrop Image + Dark Scrim */}
          <Image
            src={LANDING_MEDIA.ctaBackdrop.src}
            alt={LANDING_MEDIA.ctaBackdrop.alt}
            width={LANDING_MEDIA.ctaBackdrop.width}
            height={LANDING_MEDIA.ctaBackdrop.height}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A]/95 via-[#0A0A0A]/85 to-[#0A0A0A]/90"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Heading, 3 Deliverables, Bottom Quote */}
            <SectionReveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD400] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#0A0A0A]">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  Book Your Architecture Audit
                </span>
                <h2
                  id="contact-heading"
                  className="mt-5 font-sans text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-white sm:text-5xl"
                >
                  {heading}
                </h2>

                <ul className="mt-8 flex flex-col gap-4">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 text-sm leading-relaxed text-white/90 sm:text-base"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFD400] text-[#0A0A0A]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 rounded-[20px] border border-white/15 bg-white/5 p-6 backdrop-blur-md">
                <div
                  className="flex items-center gap-1.5"
                  aria-label="5 out of 5 rating"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-2.5 w-2.5 rounded-full bg-[#FFD400]"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-xs font-semibold text-white">
                  {quoteAuthor}{' '}
                  <span className="font-normal text-white/65">
                    &middot; {quoteRole}
                  </span>
                </p>
              </div>
            </SectionReveal>

            {/* Right Column: Frosted-Glass Intake Form + Stats */}
            <SectionReveal delay={0.08} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[24px] border border-white/15 bg-white/10 p-6 backdrop-blur-xl sm:p-8"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-white/80"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-2 min-h-[46px] w-full rounded-[14px] border border-white/20 bg-black/40 px-4 text-sm text-white placeholder:text-white/40 focus:border-[#FFD400] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-white/80"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-2 min-h-[46px] w-full rounded-[14px] border border-white/20 bg-black/40 px-4 text-sm text-white placeholder:text-white/40 focus:border-[#FFD400] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Multi-Select Service Pills */}
                <div className="mt-5">
                  <span className="block font-mono text-xs font-medium uppercase tracking-wider text-white/80">
                    What should we automate first?
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {serviceOptions.map((option) => {
                      const active = selectedServices.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(option)}
                          className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400] ${
                            active
                              ? 'bg-[#FFD400] text-[#0A0A0A]'
                              : 'border border-white/20 bg-black/35 text-white/85 hover:border-white/50'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Single-Select Revenue Pills */}
                <div className="mt-5">
                  <span className="block font-mono text-xs font-medium uppercase tracking-wider text-white/80">
                    Monthly Revenue Range
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {revenueOptions.map((option) => {
                      const active = revenue === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setRevenue(option)}
                          className={`min-h-[40px] rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400] ${
                            active
                              ? 'bg-[#FFD400] text-[#0A0A0A]'
                              : 'border border-white/20 bg-black/35 text-white/85 hover:border-white/50'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Challenge Textarea */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-challenge"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-white/80"
                  >
                    Biggest Manual Bottleneck
                  </label>
                  <textarea
                    id="contact-challenge"
                    name="challenge"
                    rows={3}
                    value={challenge}
                    onChange={(e) => setChallenge(e.target.value)}
                    placeholder="Tell us which handoffs, follow-ups, or reporting steps consume the most hours..."
                    className="mt-2 w-full rounded-[14px] border border-white/20 bg-black/40 p-4 text-sm text-white placeholder:text-white/40 focus:border-[#FFD400] focus:outline-none"
                  />
                </div>

                {/* Consent Checkbox */}
                <label className="mt-4 flex min-h-[44px] cursor-pointer items-start gap-3 text-xs leading-relaxed text-white/80">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-black/40 accent-[#FFD400]"
                  />
                  <span>
                    I agree to receive an automation architecture proposal and
                    follow-up communication from Raijuu.
                  </span>
                </label>

                {result && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2.5 rounded-[14px] border px-4 py-3 text-sm ${
                      result.ok
                        ? 'border-[#FFD400]/50 bg-[#FFD400]/15 text-[#FFD400]'
                        : 'border-red-400/50 bg-red-500/15 text-red-200'
                    }`}
                  >
                    {result.ok && (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{result.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FFD400] px-6 py-3.5 text-base font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD400]"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending request...
                    </>
                  ) : (
                    <>
                      Request Custom Automation Plan
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>

              {/* Stats Row */}
              <div className="mt-5 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[18px] border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-md"
                  >
                    <p className="font-mono text-2xl font-bold tracking-[-0.03em] text-[#FFD400] sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-white/75 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
