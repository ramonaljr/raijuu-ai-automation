import { ArrowUpRight } from 'lucide-react';
import { FOUNDER } from '@/lib/site/content';
import { MediaReveal } from './MediaReveal';
import { Btn, Container, Heading, Label } from './ui';

/**
 * Solo-founder leadership band for the homepage. Introduces Ramon A. Vallejera, Jr.
 * directly before FAQ and Book CTA so visitors know who architects and delivers every build.
 */
export function FounderSection() {
  return (
    <section
      className="border-t border-[#f2f3ee]/14 bg-[#13161b] py-24"
      aria-labelledby="founder-h"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[440px] lg:mx-0">
            <MediaReveal
              img={FOUNDER.photo}
              variant="up"
              className="aspect-[4/4.5] rounded-2xl border border-[#f2f3ee]/14"
              sizes="(min-width: 1024px) 440px, 100vw"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d10]/85 via-[#0b0d10]/15 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-[#f2f3ee]/16 bg-[#13161b]/88 px-4 py-3 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="font-display truncate text-[15px] font-semibold text-[#f2f3ee]">
                    {FOUNDER.name}
                  </p>
                  <p className="font-label mt-0.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.11em] text-volt">
                    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-volt" />
                    {FOUNDER.role}
                  </p>
                </div>
                <span className="font-label shrink-0 rounded-full border border-[#f2f3ee]/16 bg-[#0b0d10]/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] text-[#9ea39e]">
                  Raijuu AI
                </span>
              </div>
            </MediaReveal>
          </div>

          <div>
            <Label>Leadership</Label>
            <Heading id="founder-h" lines={FOUNDER.headline} className="mt-5" />
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#f2f3ee]/82">
              {FOUNDER.summary}
            </p>

            <ul className="mt-8 border-t border-[#f2f3ee]/14">
              {FOUNDER.highlights.map((item, idx) => (
                <li
                  key={item.label}
                  className="grid gap-1.5 border-b border-[#f2f3ee]/14 py-4 sm:grid-cols-[44px_180px_1fr] sm:items-baseline"
                >
                  <span className="font-label text-[11px] text-volt">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#f2f3ee]">
                    {item.label}
                  </span>
                  <span className="text-[14.5px] leading-relaxed text-[#9ea39e]">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Btn href="/book" variant="volt">
                Book a call with {FOUNDER.shortName}
              </Btn>
              <Btn href="/about" variant="ghost">
                About Raijuu AI
              </Btn>
              <a
                href={FOUNDER.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label ml-1 inline-flex items-center gap-1.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[#9ea39e] transition-colors hover:text-volt"
              >
                GitHub builds
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
