'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/landing/content';
import { LANDING_MEDIA } from '@/lib/landing/media';
import { BrandMark } from '@/components/landing/shared';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    closeBtnRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const closeDrawer = () => {
    setMobileOpen(false);
    toggleBtnRef.current?.focus();
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3">
          {/* Top-left floating white pill */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#E5E5E2] bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-md"
          >
            <Link
              href="/"
              aria-label="Raijuu AI Automation Home"
              className="inline-flex min-h-[40px] items-center rounded-full px-2.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <BrandMark />
            </Link>

            <span
              className="mx-1.5 hidden h-5 w-px bg-[#E5E5E2] lg:inline-block"
              aria-hidden="true"
            />

            <ul className="hidden items-center gap-0.5 lg:flex">
              {NAV_LINKS.map((item) => {
                const isPortal = item.href === '/app';
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                        isPortal
                          ? 'text-[#0A0A0A] hover:bg-[#FFF6CC]'
                          : 'text-[#0A0A0A] hover:bg-[#F5F5F2]'
                      }`}
                    >
                      {isPortal && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#FFD400] ring-1 ring-[#0A0A0A]/30"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Top-right dark pill CTA + Mobile menu trigger */}
          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              href="/demo"
              className="hidden min-h-[44px] items-center gap-2.5 rounded-full border border-white/15 bg-[#0A0A0A] py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#161616] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:inline-flex"
            >
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-[#FFD400]">
                <Image
                  src={LANDING_MEDIA.team.ramon.src}
                  alt={LANDING_MEDIA.team.ramon.alt}
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </span>
              <span>Run 60s AI Audit</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#FFD400]"
                aria-hidden="true"
              />
            </Link>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E5E5E2] bg-white/95 text-[#0A0A0A] shadow-sm backdrop-blur-md transition-colors hover:bg-[#F5F5F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeDrawer}
            aria-hidden="true"
          />

          <div className="relative mx-auto mt-3 flex max-w-md flex-col gap-5 rounded-[28px] border border-[#E5E5E2] bg-white p-6 text-[#0A0A0A] shadow-2xl sm:mt-5">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={closeDrawer}
                className="inline-flex min-h-[44px] items-center"
              >
                <BrandMark />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E5E5E2] bg-[#F5F5F2] text-[#0A0A0A] transition-colors hover:bg-[#E5E5E2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links">
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F5F5F2]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#525252]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-2.5 border-t border-[#E5E5E2] pt-4">
              <Link
                href="/demo"
                onClick={closeDrawer}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFD400] px-6 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#F0C400]"
              >
                <span>Run 60s AI Audit</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/app"
                onClick={closeDrawer}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#161616]"
              >
                <span>Open Client Portal</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
