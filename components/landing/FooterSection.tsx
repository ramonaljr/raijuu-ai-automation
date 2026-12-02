'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { FOOTER_CONTENT } from '@/lib/landing/content';
import { BrandMark } from '@/components/landing/shared';

export default function FooterSection() {
  const {
    tagline,
    location,
    founderQuote,
    founderName,
    founderRole,
    email,
    socials,
    links,
    copyright,
  } = FOOTER_CONTENT;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="bg-[#FFD400] p-3 text-[#0A0A0A] sm:p-5 lg:p-6">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[28px] border border-[#0A0A0A]/10 bg-[#F5F5F2]">
        <div className="p-6 sm:p-10 lg:p-14">
          {/* Top 2-Col Grid */}
          <div className="grid grid-cols-1 gap-10 border-b border-[#E5E5E2] pb-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <BrandMark />
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#525252]">
                {tagline}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-[#525252]">
                {location}
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-6 max-w-md"
                aria-label="Automation dispatch newsletter"
              >
                <label
                  htmlFor="footer-newsletter"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]"
                >
                  Weekly AI Ops Dispatch
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="you@company.com"
                    className="min-h-[44px] flex-1 rounded-full border border-[#E5E5E2] bg-white px-4 text-sm text-[#0A0A0A] placeholder:text-[#525252]/60 focus:border-[#0A0A0A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  >
                    {subscribed ? 'Subscribed' : 'Subscribe'}
                  </button>
                </div>
                {subscribed && (
                  <p className="mt-2 text-xs font-medium text-[#0A0A0A]">
                    You&apos;re on the list for practical workflow breakdowns.
                  </p>
                )}
              </form>
            </div>

            <div className="flex flex-col justify-between rounded-[22px] border border-[#E5E5E2] bg-white p-6 sm:p-7 lg:col-span-6">
              <div>
                <blockquote className="font-sans text-lg font-medium leading-snug tracking-[-0.02em] text-[#0A0A0A] sm:text-xl">
                  &ldquo;{founderQuote}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#0A0A0A]/15 bg-[#F5F5F2]">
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
                      {founderName}
                    </p>
                    <p className="text-xs text-[#525252]">{founderRole}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E5E2] pt-5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0A0A0A]/15 bg-[#F5F5F2] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FFD400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {email}
                    </>
                  )}
                </button>

                <Link
                  href="/demo"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FFD400] px-5 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F0C400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  Try 60s Demo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Middle Grid: Socials + Quick Links */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                Socials
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#E5E5E2] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525252]">
                Quick Links
              </p>
              <nav
                aria-label="Footer navigation"
                className="mt-3 flex flex-wrap gap-2"
              >
                {links.map((link) => (
                  <Link
                    key={link.label + link.href}
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#E5E5E2] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FFD400]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Signature Dark Plate */}
        <div className="bg-[#0A0A0A] px-6 pb-8 pt-8 text-white sm:px-10 lg:px-14">
          <div className="overflow-hidden">
            <p
              aria-label="raijuu"
              className="select-none text-center font-sans text-[22vw] font-extrabold leading-[0.82] tracking-[-0.06em] text-[#FFD400] sm:text-[18vw] lg:text-[13.5rem]"
            >
              raijuu
            </p>
          </div>
          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/65 sm:flex-row">
            <p>{copyright}</p>
            <div className="flex items-center gap-4">
              <Link href="/app" className="hover:text-[#FFD400]">
                Client Portal
              </Link>
              <Link href="/demo" className="hover:text-[#FFD400]">
                60s AI Audit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
