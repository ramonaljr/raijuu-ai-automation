import type { Metadata } from 'next';
import { ChatDemo, ContactForm } from '@/components/site/Forms';
import { Container, Heading, Label, Photo } from '@/components/site/ui';
import { PHOTOS, SITE } from '@/lib/site/content';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Write to the people who build your system. A person replies within one working day.',
};

export default function ContactPage() {
  return (
    <>
      <Container className="grid gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Label>Write to us</Label>
          <Heading as="h1" lines={['Ask the people', 'who build it.']} className="mt-5" />
          <p className="mt-6 max-w-md text-graphite">Tell us about your project, or what you need to solve. For a new build, booking a call is faster.</p>
          <Label className="mt-10">Good to know</Label>
          <ul className="mt-3 border-t border-line">
            {['A person replies, not a bot', 'Within one working day', 'Urgent? Say so in line one'].map((t, i) => (
              <li key={t} className="flex gap-4 border-b border-line py-3">
                <span className="font-label text-[11px] text-graphite">0{i + 1}</span>
                {t}
              </li>
            ))}
          </ul>
          <Label className="mt-10">Email us</Label>
          <a href={`mailto:${SITE.email}`} className="font-display mt-2 block text-3xl font-semibold tracking-[-0.03em] underline decoration-volt decoration-4 underline-offset-[6px]">
            {SITE.email}
          </a>
          <Photo img={PHOTOS.automation} className="mt-10 aspect-[4/3] rounded-2xl" />
        </div>
        <div className="space-y-6">
          <ContactForm />
          <ChatDemo />
        </div>
      </Container>
    </>
  );
}
