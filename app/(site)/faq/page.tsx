import { CtaBand } from '@/components/site/CtaBand';
import { Faq } from '@/components/site/Interactive';
import { PageIntro } from '@/components/site/PageIntro';
import { Container, Label } from '@/components/site/ui';
import { FAQ_GROUPS, PHOTOS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, faqSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'FAQ',
  description: 'Straight answers on Raijuu AI pricing, 14-day timelines, ownership, human-in-the-loop AI safety, tech stack, and ongoing support.',
  path: '/faq',
});

export default function FaqPage() {
  const allItems = FAQ_GROUPS.flatMap((g) => g.items);

  return (
    <>
      <JsonLd data={faqSchema(allItems)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ])}
      />

      <PageIntro
        label="Frequently asked"
        lines={['Straight answers,', 'zero jargon.']}
        intro="Everything owners ask before kicking off a website, funnel, or AI automation build with Raijuu AI."
        photo={PHOTOS.phone}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'FAQ' },
        ]}
        specs={[
          { value: String(allItems.length), label: 'Questions answered' },
          { value: '05', label: 'Topic groups' },
          { value: '1 day', label: 'Support reply target' },
        ]}
        ctas={[
          { label: 'Ask us directly', href: '/contact', variant: 'volt' },
          { label: 'Compare plans', href: '/pricing', variant: 'ghost' },
        ]}
      />

      <div className="sticky top-[80px] z-20 border-b border-white/14 bg-[#0b0d10]/90 backdrop-blur-md">
        <Container className="no-scrollbar flex items-center gap-2 overflow-x-auto py-3.5">
          {FAQ_GROUPS.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="font-label inline-flex shrink-0 items-center gap-2 rounded-full border border-white/14 bg-[#13161b] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[#9ea39e] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
            >
              <span className="text-[#FFD60A]">{g.num}</span>
              {g.title}
            </a>
          ))}
        </Container>
      </div>

      <section className="bg-[#0b0d10] py-16 sm:py-24">
        <Container className="space-y-20">
          {FAQ_GROUPS.map((group) => (
            <div
              key={group.id}
              id={group.id}
              className="grid scroll-mt-40 gap-8 border-t border-white/14 pt-10 lg:grid-cols-[0.85fr_1.65fr]"
            >
              <div>
                <Label>Category {group.num}</Label>
                <h2 className="font-display mt-4 text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee]">
                  {group.title}
                </h2>
              </div>
              <Faq items={group.items} />
            </div>
          ))}
        </Container>
      </section>

      <CtaBand
        label="Still deciding?"
        lines={['Have a question we missed?', 'Write to the builders.']}
        body="No sales scripts or ticket queues. Send your question and a person on the build team replies within one working day."
        primary={{ label: 'Write to us', href: '/contact' }}
        secondary={{ label: 'Book a call', href: '/book' }}
      />
    </>
  );
}
