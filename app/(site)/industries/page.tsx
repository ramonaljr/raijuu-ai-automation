import type { Metadata } from 'next';
import { CtaBand } from '@/components/site/CtaBand';
import { PageIntro } from '@/components/site/PageIntro';
import { Chip, Container, Photo } from '@/components/site/ui';
import { INDUSTRIES } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Home services, clinics, salons, contractors, consultants, CPAs, e-commerce and retail.',
};

export default function IndustriesPage() {
  return (
    <>
      <PageIntro label="Who we build for" lines={['Different trades,', 'the same lost leads.']} intro="Every business here loses leads the same way: slow replies, no follow-up, and a site that does not ask for the booking." />
      <Container className="pb-12">
        <ul data-reveal="stagger" className="border-t border-line">
          {INDUSTRIES.map((ind, i) => (
            <li key={ind.slug} id={ind.slug} className="grid scroll-mt-24 items-center gap-6 border-b border-line py-8 md:grid-cols-[60px_1.2fr_1fr_220px]">
              <span className="font-label text-[11px] text-graphite">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold tracking-[-0.035em]">{ind.name}</h2>
              <div>
                <p className="text-graphite">{ind.text}</p>
                <div className="mt-3 flex gap-1.5">
                  {ind.tags.map((t) => <Chip key={t}>{t}</Chip>)}
                </div>
              </div>
              <Photo img={ind.photo} className="aspect-[4/3] rounded-xl" sizes="220px" />
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand lines={['Do not see your trade?', 'Ask us anyway.']} />
    </>
  );
}
