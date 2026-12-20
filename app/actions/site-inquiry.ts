'use server';

import { submitLandingInquiry, type LandingInquiryResult } from './contact';

export interface SiteInquiryInput {
  kind: 'book' | 'contact' | 'newsletter';
  name?: string;
  email: string;
  business?: string;
  type?: string;
  need?: string;
  leads?: string;
  topic?: string;
  plan?: string;
  message?: string;
  consent: boolean;
}

/**
 * Adapter from the new site's forms (book, contact, newsletter) to the existing
 * lead pipeline, so validation, rate limiting, the DB insert and the admin email
 * stay in one place.
 */
export async function sendSiteInquiry(input: SiteInquiryInput): Promise<LandingInquiryResult> {
  const parts = [
    `Form: ${input.kind}`,
    input.business && `Business: ${input.business}`,
    input.type && `Type: ${input.type}`,
    input.need && `Needs: ${input.need}`,
    input.plan && `Plan: ${input.plan}`,
    input.topic && `Topic: ${input.topic}`,
    input.message && `Notes: ${input.message}`,
  ].filter(Boolean);

  return submitLandingInquiry({
    name: input.name?.trim() || (input.kind === 'newsletter' ? 'Newsletter subscriber' : ''),
    email: input.email,
    services: [input.need || input.topic || input.kind],
    revenue: input.leads || 'n/a',
    challenge: parts.join(' | '),
    acceptedTerms: input.consent,
  });
}
