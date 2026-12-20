'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV } from '@/lib/site/content';
import { Btn, cn } from './ui';

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('font-display text-[1.35rem] font-semibold tracking-[-0.04em]', className)}>
      Raijuu<span className="text-volt">.</span>
    </span>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-colors',
        scrolled ? 'border-line' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Raijuu home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px]">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative py-1 transition-colors hover:text-ink',
                      active ? 'text-ink after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-volt' : 'text-ink/70',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Btn href="/book" className="hidden sm:inline-flex">
            Book a call
          </Btn>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white px-5 pb-6 md:hidden">
          <ul className="divide-y divide-line">
            {[...NAV, { label: 'Insights', href: '/insights' }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="font-display block py-4 text-2xl font-medium tracking-tight">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Btn href="/book" className="mt-4">
            Book a call
          </Btn>
        </nav>
      ) : null}
    </header>
  );
}
