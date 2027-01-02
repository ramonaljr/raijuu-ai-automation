'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Btn, cn } from './ui';

/** Pages that already are the form. */
const FORM_PAGES = ['/book', '/contact'];

/**
 * "Book a call" fixed to the bottom of phones and tablets, where the header has no
 * button. Appears after the first screen and steps aside for the calendar and for the
 * footer, which has its own button. Sits under the open menu (z-40).
 */
export function PhoneBookBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const onForm = FORM_PAGES.includes(pathname);

  useEffect(() => {
    if (onForm) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const footer = document.querySelector('.site footer');
      const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
      const calendar = document.querySelector('[data-booking]')?.getBoundingClientRect();
      const onCalendar = calendar ? calendar.top < window.innerHeight && calendar.bottom > 0 : false;
      setShow(window.scrollY > window.innerHeight * 0.8 && footerTop > window.innerHeight && !onCalendar);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [onForm, pathname]);

  if (onForm) return null;

  return (
    <div
      inert={!show}
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 border-t border-fg/14 bg-panel/90 px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:px-8 lg:hidden',
        show ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <Btn href="/book" variant="volt" className="w-full justify-between">
        Book a call
      </Btn>
    </div>
  );
}
