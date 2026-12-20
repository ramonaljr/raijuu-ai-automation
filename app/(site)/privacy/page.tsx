import type { Metadata } from 'next';
import { Container, Label } from '@/components/site/ui';
import { SITE } from '@/lib/site/content';

export const metadata: Metadata = { title: 'Privacy', robots: { index: false } };

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-24">
      <Label>Privacy</Label>
      <h1 className="font-display mt-5 text-5xl font-semibold tracking-[-0.04em]">Privacy note</h1>
      <div className="mt-8 space-y-4 text-[17px] leading-relaxed text-graphite">
        <p>When you send a form on this site, we keep your name, email and the details you share so we can reply to you.</p>
        <p>We do not sell your details. To ask what we hold or to have it deleted, email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        <p className="rounded-xl bg-mist p-4 text-sm">Placeholder: the full privacy policy will be published here before launch.</p>
      </div>
    </Container>
  );
}
