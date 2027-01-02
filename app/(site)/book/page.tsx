import Link from 'next/link';
import { CalendlyEmbed } from '@/components/site/CalendlyEmbed';
import { PageIntro } from '@/components/site/PageIntro';
import { Container } from '@/components/site/ui';
import { PHOTOS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { getPlanName } from '@/lib/site/pricing';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Book a Call',
  description: 'Pick a time for a free 30-minute call about your website or AI automation. Booked straight on the calendar.',
  path: '/book',
});

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function BookPage(props: PageProps<'/book'>) {
  const sp = await props.searchParams;
  const planName = getPlanName(one(sp.plan));
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Book a Discovery Call with Raijuu AI',
          description: 'Book a free 30-minute call about your website or AI automation.',
          path: '/book',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Book a call', path: '/book' },
        ])}
      />

      <PageIntro
        label="Book a call"
        lines={['Pick a time', 'that suits you.']}
        intro="You talk straight to Ramon. Bring one thing you want fixed, and leave knowing what to build first and what it costs."
        photo={PHOTOS.desk}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Book a call' },
        ]}
        specs={[
          { value: '30 min', label: 'Call on Google Meet' },
          { value: 'Free', label: 'No card needed' },
          { value: '14 days', label: 'Typical build time' },
        ]}
      />

      <section className="bg-canvas py-12 sm:py-16" aria-label="Pick a time">
        <Container>
          {planName ? (
            <p className="mx-auto mb-6 max-w-[1000px] rounded-2xl border border-volt/60 bg-panel px-5 py-4 text-[15px] text-fg">
              You picked <strong className="font-semibold">{planName}</strong>. Ramon will see it on your booking.
            </p>
          ) : null}
          <div className="mx-auto max-w-[1000px]">
            <CalendlyEmbed plan={planName} />
          </div>
          <p className="mt-8 text-center text-[15px] text-dim">
            Rather write first?{' '}
            <Link
              href="/contact"
              className="font-medium text-fg underline decoration-volt decoration-2 underline-offset-4 hover:text-accent"
            >
              Send a message
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
