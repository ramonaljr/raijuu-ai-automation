import type { Metadata } from 'next';
import { CtaBand } from '@/components/site/CtaBand';
import { WorkGrid } from '@/components/site/Forms';
import { PageIntro } from '@/components/site/PageIntro';
import { Container } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Sample projects showing the websites, funnels and automations we build for local businesses.',
};

export default function WorkPage() {
  return (
    <>
      <PageIntro label="Work" lines={['Built for owners,', 'measured on Monday.']} intro="Each project is judged by one number the owner already checks: calls, bookings or revenue." />
      <Container>
        <WorkGrid />
        <p className="mt-6 flex items-center gap-3 rounded-xl border border-line px-5 py-4 text-sm text-graphite">
          <span className="size-1.5 rounded-full bg-volt" />
          Every result here is a sample until our first case studies ship.
        </p>
      </Container>
      <CtaBand lines={['Ready to build yours?', 'Let us talk.']} />
    </>
  );
}
