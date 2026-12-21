import Link from 'next/link';
import { ChatDemo, ContactForm } from '@/components/site/Forms';
import { MediaReveal } from '@/components/site/MediaReveal';
import { StaggerGrid, StaggerItem } from '@/components/site/MotionPrimitives';
import { PageIntro } from '@/components/site/PageIntro';
import { Container, Label } from '@/components/site/ui';
import { PHOTOS, SITE } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

export const metadata = createPageMetadata({
  title: 'Contact',
  description: 'Write directly to the builders at Raijuu AI. A person replies within one working day.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Contact Raijuu AI',
          description: 'Direct message and email contact for Raijuu AI Automation.',
          path: '/contact',
          type: 'ContactPage',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <PageIntro
        label="Write to us"
        lines={['Ask the people', 'who build it.']}
        intro="Questions about a new project, an existing automation, or billing? Write directly to Ramon. For new projects, booking a call is faster."
        photo={PHOTOS.automation}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
        specs={[
          { value: '1 day', label: 'Reply window' },
          { value: 'Human', label: 'Answers every note' },
          { value: 'Global', label: 'Remote support' },
        ]}
        ctas={[
          { label: 'Book a 20-min call', href: '/book', variant: 'ghost' },
        ]}
      />

      <section className="bg-[#0b0d10] py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.15fr]">
          <StaggerGrid className="space-y-8">
            <StaggerItem className="rounded-2xl border border-white/14 bg-[#13161b] p-6 sm:p-7">
              <Label>Direct email</Label>
              <a
                href={`mailto:${SITE.email}`}
                className="font-display mt-3 block text-[clamp(1.65rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-[#f2f3ee] underline decoration-[#FFD60A] decoration-2 underline-offset-8 transition-colors hover:text-[#FFD60A]"
              >
                {SITE.email}
              </a>
              <p className="mt-4 text-sm text-[#9ea39e]">{SITE.location}</p>
            </StaggerItem>

            <StaggerItem className="rounded-2xl border border-white/14 bg-[#13161b] p-6 sm:p-7">
              <Label>Good to know</Label>
              <ul className="mt-4 divide-y divide-white/12">
                {[
                  'Ramon reads and replies personally.',
                  'Standard reply time is within one working day.',
                  'Building something new? Start on the Book page for faster scoping.',
                ].map((item, i) => (
                  <li key={item} className="flex gap-4 py-3.5 text-sm text-[#f2f3ee]">
                    <span className="font-label text-[11px] text-[#FFD60A]">0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-white/12 pt-4 font-label text-[11px] uppercase tracking-[0.1em]">
                <Link href="/faq" className="text-[#FFD60A] hover:underline">Read FAQ →</Link>
                <Link href="/privacy" className="text-[#9ea39e] hover:text-[#f2f3ee]">Privacy policy</Link>
              </div>
            </StaggerItem>

            <StaggerItem>
              <MediaReveal img={PHOTOS.automation} variant="side" className="aspect-[16/10] rounded-2xl border border-white/14" />
            </StaggerItem>
          </StaggerGrid>

          <div className="space-y-6">
            <ContactForm />
            <ChatDemo />
          </div>
        </Container>
      </section>
    </>
  );
}
