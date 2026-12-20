import type { Metadata } from 'next';
import { Container, Label } from '@/components/site/ui';

export const metadata: Metadata = { title: 'Terms', robots: { index: false } };

export default function TermsPage() {
  return (
    <Container className="max-w-3xl py-24">
      <Label>Terms</Label>
      <h1 className="font-display mt-5 text-5xl font-semibold tracking-[-0.04em]">Terms of service</h1>
      <p className="mt-8 rounded-xl bg-mist p-4 text-graphite">Placeholder: the terms of service will be published here before launch.</p>
    </Container>
  );
}
