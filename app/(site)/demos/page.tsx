import { CtaBand } from '@/components/site/CtaBand';
import { DemoShowcase } from '@/components/site/DemoShowcase';
import { PageIntro } from '@/components/site/PageIntro';
import { Container } from '@/components/site/ui';
import { PHOTOS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Live Sample Websites',
  description:
    'Explore 10 interactive industry sample websites across solar, accounting, dental, medspa, salon, retail, cafe, hotel, restaurant, and real estate. Each demo includes Basic, Premium, and Funnel plus CRM views.',
  path: '/demos',
});

export default function DemosPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Raijuu AI Live Sample Websites',
          description:
            'Interactive gallery of 10 industry sample websites with Basic Website, Premium Website, Funnel + CRM, and CRM Dashboard live views.',
          path: '/demos',
          type: 'CollectionPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Demos', path: '/demos' },
        ])}
      />

      <PageIntro
        label="Live sample websites"
        lines={['Ten industries,', 'clickable today.']}
        intro="Switch between Basic, Premium, Funnel + CRM, and CRM Dashboard views. Every preview launches the real interactive build in a new tab."
        photo={PHOTOS.web}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Demos' },
        ]}
        specs={[
          { value: '10', label: 'Industries' },
          { value: '03', label: 'Tiers each' },
          { value: '30', label: 'Live routes' },
        ]}
        ctas={[
          { label: 'Book a build like these', href: '/book', variant: 'volt' },
          { label: 'See workflow builds', href: '/work', variant: 'ghost' },
        ]}
      />

      <section className="bg-canvas py-16 sm:py-24" aria-label="Interactive demo gallery">
        <Container>
          <DemoShowcase variant="full" />
        </Container>
      </section>

      <CtaBand
        label="Custom build"
        lines={['Want one of these', 'tailored to your brand?']}
        body="Bring your industry, offer, and preferred tools. We deliver your website, funnel, and automation stack in 14 days."
        primary={{ label: 'Book a call', href: '/book' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />
    </>
  );
}
