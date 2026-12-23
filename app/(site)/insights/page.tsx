import { InsightsGrid, NewsletterForm } from '@/components/site/Forms';
import { PageIntro } from '@/components/site/PageIntro';
import { Reveal } from '@/components/site/Reveal';
import { Container, Label } from '@/components/site/ui';
import { ARTICLES, PHOTOS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Insights',
  description: 'Practical guides, playbooks, and teardowns on AI automation stacks, speed-to-lead replies, landing pages, and follow-up systems.',
  path: '/insights',
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Raijuu AI Insights',
          description: 'Guides, playbooks, and teardowns written by Raijuu AI for business owners building faster lead and ops systems.',
          path: '/insights',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ])}
      />

      <PageIntro
        label="Insights · Blog"
        lines={['Field notes on leads', 'and automation.']}
        intro="Practical guides written in plain English by the builders running real workflows, funnels, and fast websites."
        photo={PHOTOS.automation}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights' },
        ]}
        specs={[
          { value: String(ARTICLES.length).padStart(2, '0'), label: 'Published guides' },
          { value: '03', label: 'Categories' },
          { value: '5-6 min', label: 'Average read' },
        ]}
      />

      <section className="bg-canvas py-16 sm:py-24">
        <Container>
          <InsightsGrid />
        </Container>
      </section>

      <section className="border-t border-fg/14 bg-panel py-16" aria-label="Newsletter signup">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <Label>Monthly note</Label>
            <h2 data-reveal="" className="font-display mt-3 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-fg">
              One practical workflow note a month.
            </h2>
            <p className="mt-2 text-sm text-dim">Zero spam. Unsubscribe in one click anytime.</p>
          </div>
          <Reveal delay={120}>
            <NewsletterForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
