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
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPastHero(window.scrollY > window.innerHeight - 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // On the home page the nav floats see-through over the photo hero, like the reference,
  // and turns solid once the hero has scrolled away (or the mobile menu opens).
  const clear = pathname === '/' && !pastHero && !open;

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color,color] duration-500',
        clear ? 'border-transparent bg-transparent text-white' : 'bg-white/90 text-ink backdrop-blur-md',
        !clear && (scrolled ? 'border-line' : 'border-transparent'),
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Raijuu home">
          <Wordmark className={clear ? 'text-white' : undefined} />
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
                      'relative py-1 transition-colors',
                      clear ? 'hover:text-white' : 'hover:text-ink',
                      active && 'after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-volt',
                      active ? (clear ? 'text-white' : 'text-ink') : clear ? 'text-white/80' : 'text-ink/70',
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
          <Btn href="/book" variant={clear ? 'white' : 'dark'} className="hidden sm:inline-flex">
            Book a call
          </Btn>
          <button
            type="button"
            className={cn('grid size-10 place-items-center rounded-full border md:hidden', clear ? 'border-white/40' : 'border-line')}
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
