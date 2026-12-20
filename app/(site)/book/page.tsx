import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { BookForm } from '@/components/site/Forms';
import { Container, Heading, Label, Photo } from '@/components/site/ui';
import { PHOTOS } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'Book a call',
  description: 'Tell us where your leads go quiet. We will send times for a free 20-minute call.',
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function BookPage(props: PageProps<'/book'>) {
  const sp = await props.searchParams;
  return (
    <Container className="pb-24 pt-16 sm:pt-24">
      <div className="grid items-end gap-8 pb-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Label intro>Book a call</Label>
          <Heading as="h1" lines={['Tell us where your leads', 'go quiet.']} intro className="mt-5" style={{ '--step': 1 } as CSSProperties} />
        </div>
        <p className="intro-up max-w-md text-[17px] text-graphite" style={{ '--step': 3 } as CSSProperties}>
          Tell us about your business and what you need. We will look at your setup and show you where leads slip on the call.
        </p>
      </div>
      <div className="intro-up" style={{ '--step': 4 } as CSSProperties}>
        <BookForm initial={{ type: one(sp.type), need: one(sp.need), plan: one(sp.plan) }} />
      </div>
      <div data-reveal="" className="mt-12">
        <Photo img={PHOTOS.team} className="aspect-[21/9] rounded-2xl" sizes="100vw" />
      </div>
    </Container>
  );
}
