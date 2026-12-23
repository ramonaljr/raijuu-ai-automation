'use server';

import { headers } from 'next/headers';
import { after } from 'next/server';
import { z } from 'zod';
import { db, hasDatabaseUrl } from '@/lib/db';
import { leads } from '@/lib/db/schema';
import { checkRateLimit, hashIp } from '@/lib/demo/rate-limit';
import { notifyAdminOfLead } from '@/lib/demo/resend';

export interface LandingInquiryInput {
  name: string;
  email: string;
  services: string[];
  revenue: string;
  challenge: string;
  acceptedTerms: boolean;
}

export type LandingInquiryResult =
  | { ok: true; message: string }
  | { ok: false; message: string; error?: string };

const landingInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid work email address.')
    .max(254, 'Email must be 254 characters or fewer.'),
  services: z
    .array(z.string().trim().min(1).max(80))
    .min(1, 'Select at least one automation area.')
    .max(10),
  revenue: z
    .string()
    .trim()
    .min(1, 'Please select your monthly revenue tier.')
    .max(60),
  challenge: z
    .string()
    .trim()
    .min(10, 'Describe your bottleneck in at least 10 characters.')
    .max(2000, 'Challenge description must be 2,000 characters or fewer.'),
  acceptedTerms: z
    .boolean()
    .refine((value) => value === true, {
      message: 'Please confirm privacy consent before submitting.',
    }),
});

function sanitizeText(value: string, maxLen: number): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

export async function submitLandingInquiry(
  input: LandingInquiryInput,
): Promise<LandingInquiryResult> {
  const parsed = landingInquirySchema.safeParse(input);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const msg =
      firstIssue?.message ?? 'Please check the form fields and try again.';
    return {
      ok: false,
      message: msg,
      error: msg,
    };
  }

  const h = await headers();
  const ip =
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    h.get('x-real-ip') ??
    '0.0.0.0';
  const ipH = await hashIp(ip);
  const rl = checkRateLimit(ipH);
  if (!rl.ok) {
    const msg =
      'You have reached the hourly submission limit. Email hello@raijuu.ai directly or try again shortly.';
    return {
      ok: false,
      message: msg,
      error: msg,
    };
  }

  const safeName = sanitizeText(parsed.data.name, 120);
  const safeServices = parsed.data.services
    .map((s) => sanitizeText(s, 80))
    .filter(Boolean)
    .join(', ');
  const safeRevenue = sanitizeText(parsed.data.revenue, 60);
  const safeChallenge = sanitizeText(parsed.data.challenge, 1500);

  const situationSummary = `[Landing Inquiry] Name: ${safeName} | Revenue: ${safeRevenue} | Focus: ${safeServices} | Challenge: ${safeChallenge}`;

  const notification = {
    email: parsed.data.email,
    industry: safeServices || 'landing-inquiry',
    situationText: situationSummary,
  };

  let saved = false;
  if (hasDatabaseUrl) {
    try {
      await db.insert(leads).values({
        email: parsed.data.email,
        industry: safeServices || 'general-automation',
        situationText: situationSummary,
        ipHash: ipH,
        turnstileVerified: false,
        source: 'landing-contact',
      });
      saved = true;
    } catch (err) {
      console.error('[landing-contact] db insert failed', err);
    }
  }

  if (saved) {
    // The visitor need not wait, but the server must stay up until it is sent.
    after(() => notifyAdminOfLead(notification));
  } else if (!(await notifyAdminOfLead(notification))) {
    // Neither saved nor emailed, so nobody would ever see this inquiry.
    const msg = 'We could not send your message. Please try again in a few minutes.';
    return { ok: false, message: msg, error: msg };
  }

  return {
    ok: true,
    message:
      'Audit request received. Ramon and the engineering team will reply with your bottleneck map within 1 business day.',
  };
}
