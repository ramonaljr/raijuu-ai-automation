import type { Metadata } from 'next';
import { InsightsGrid, NewsletterForm } from '@/components/site/Forms';
import { PageIntro } from '@/components/site/PageIntro';
import { Container } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Short, practical notes on replying faster, building funnels and automating follow-up.',
};

export default function InsightsPage() {
  return (
    <>
      <PageIntro label="Insights · Blog" lines={['Notes on leads', 'that go cold.']} intro="Short, practical reads for owners. No jargon." />
      <Container className="pb-16">
        <InsightsGrid />
      </Container>
      <section className="bg-mist py-14" aria-label="Newsletter">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.03em]">One useful note a month.</p>
          <NewsletterForm />
        </Container>
      </section>
    </>
  );
}
