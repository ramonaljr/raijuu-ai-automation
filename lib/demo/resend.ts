import { outboundEmailDisabled } from '@/lib/email/disabled';

type AdminNotification = {
  email: string;
  industry: string;
  situationText: string;
};

/** Emails a new lead to the admin. Never throws: returns whether the email was accepted. */
export async function notifyAdminOfLead(submission: AdminNotification): Promise<boolean> {
  if (outboundEmailDisabled()) {
    console.log('[resend] outbound disabled, would send:', submission.email);
    return false;
  }
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.RESEND_ADMIN_EMAIL;
  if (!apiKey || !from || !to) {
    console.log('[resend] skipped (env not set):', submission.email);
    return false;
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from,
        to,
        subject: `New Raijuu demo lead: ${submission.email}`,
        text: `Industry: ${submission.industry}\n\nSituation:\n${submission.situationText}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('[resend] failed', res.status, await res.text());
    }
    return res.ok;
  } catch (err) {
    console.error('[resend] failed', err);
    return false;
  }
}
