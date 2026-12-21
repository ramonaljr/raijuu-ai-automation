import { BookForm } from '@/components/site/Forms';
import { MediaReveal } from '@/components/site/MediaReveal';
import { ParallaxFrame } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { Container } from '@/components/site/ui';
import { PHOTOS } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Book a Call',
  description: 'Tell Raijuu AI where leads go quiet or admin repeats. We reply today with times for a free 20-minute scoping call.',
  path: '/book',
});

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function BookPage(props: PageProps<'/book'>) {
  const sp = await props.searchParams;
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Book a Discovery Call with Raijuu AI',
          description: 'Request a 20-minute audit and scoping call for AI automation, web development, or funnels.',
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
        lines={['Tell us where leads', 'go quiet.']}
        intro="Share your business type and priority. We review your current setup before we talk so the 20 minutes stay practical."
        photo={PHOTOS.team}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Book a call' },
        ]}
        specs={[
          { value: '20 min', label: 'Focused scoping call' },
          { value: 'Same day', label: 'Reply target' },
          { value: '14 days', label: 'Build delivery window' },
        ]}
      />

      <section className="bg-[#0b0d10] py-14 sm:py-20">
        <Container>
          <BookForm
            initial={{
              type: one(sp.type),
              need: one(sp.need) ?? one(sp.focus),
              plan: one(sp.plan),
              billing: one(sp.billing),
              team: one(sp.team),
            }}
          />
          <ParallaxFrame distance={20} className="mt-12 aspect-[21/9] rounded-2xl border border-white/14">
            <MediaReveal img={PHOTOS.team} variant="center" className="h-full w-full" sizes="100vw" />
          </ParallaxFrame>
        </Container>
      </section>
    </>
  );
}
