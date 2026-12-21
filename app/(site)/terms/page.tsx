import Link from 'next/link';
import { LegalLayout, type LegalSection } from '@/components/site/LegalLayout';
import { LEGAL_CONFIG } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

const PAGE_DESCRIPTION =
  'Terms of Service for Raijuu AI Automation covering AI Automation, Web Development, and Funnels, client ownership, month-to-month retainers, handover, and lawful messaging rules.';

export const metadata = createPageMetadata({
  title: 'Terms of Service',
  description: PAGE_DESCRIPTION,
  path: '/terms',
});

export default function TermsPage() {
  const sections: LegalSection[] = [
    {
      id: 'acceptance',
      number: '01',
      title: 'Acceptance and Parties',
      content: (
        <>
          <p>
            These Terms of Service (&quot;Terms&quot;) form a binding agreement between you or the business entity you represent (&quot;Client&quot;, &quot;you&quot;) and <strong>{LEGAL_CONFIG.companyLegalName}</strong>, operating as <strong>{LEGAL_CONFIG.brandName}</strong>{' '}(&quot;we&quot;, &quot;us&quot;, &quot;our&quot;). By browsing our website, booking a call, accessing our client portal, or purchasing any service plan, you agree to these Terms and our <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <p>
            If you enter into a separate Statement of Work or Master Services Agreement signed by both parties, that document governs in the event of a direct conflict with these Terms.
          </p>
        </>
      ),
    },
    {
      id: 'scope-of-services',
      number: '02',
      title: 'Scope of Services',
      content: (
        <>
          <p>
            We design, build, launch, and maintain systems across three core pillars:
          </p>
          <ul>
            <li><strong>AI Automation:</strong> lead-response workflows, missed-call text back, CRM routing, AI chat and intake assistants, invoicing nudges, review requests, and reporting dashboards.</li>
            <li><strong>Web Development:</strong> custom marketing websites, landing pages, technical SEO setup, performance tuning, analytics wiring, and ongoing hosting care.</li>
            <li><strong>Funnels:</strong> offer framing, conversion-focused landing pages, lead forms, calendar booking, multi-step follow-up sequences, and optional paid ad setup on qualifying plans.</li>
          </ul>
          <p>
            Exact deliverables, timeline targets, and included revisions for your engagement are documented on your selected plan page, kickoff brief, or signed proposal. Work outside that written scope is quoted and approved before we begin.
          </p>
        </>
      ),
    },
    {
      id: 'client-responsibilities',
      number: '03',
      title: 'Client Responsibilities and Lawful Messaging Consent',
      content: (
        <>
          <p>
            Timely launches depend on timely input. You agree to provide accurate business details, brand assets, required account access, and prompt review approvals.
          </p>
          <p>
            <strong>Lawful outreach and messaging consent:</strong> when we configure SMS, voice, WhatsApp, or email follow-up workflows on your behalf, you remain solely responsible for ensuring that every contact added to those workflows has provided legally valid consent and that your campaigns comply with all applicable messaging and privacy laws, including:
          </p>
          <ul>
            <li>The U.S. Telephone Consumer Protection Act (TCPA) and carrier A2P 10DLC registration rules for SMS messaging.</li>
            <li>The CAN-SPAM Act, CASL, GDPR, and Philippine Data Privacy Act (RA 10173) for email and commercial communications.</li>
            <li>Honoring opt-out commands such as STOP, UNSUBSCRIBE, or direct deletion requests immediately.</li>
          </ul>
          <p>
            We reserve the right to pause any messaging or automation workflow that generates spam complaints, carrier blocks, or unlawful traffic.
          </p>
        </>
      ),
    },
    {
      id: 'intellectual-property',
      number: '04',
      title: 'Intellectual Property and Ownership',
      content: (
        <>
          <p>
            <strong>Your assets stay yours.</strong> Once all applicable invoices for the deliverable are paid in full, you own your custom website copy, final visual design outputs created specifically for your brand, domain name, customer contact lists, and client-specific workflow configurations.
          </p>
          <p>
            We retain ownership of our pre-existing internal templates, reusable code libraries, automation frameworks, boilerplates, and agency know-how. Where those components are embedded inside your project, we grant you a perpetual, non-exclusive, royalty-free license to use them as part of your live business system.
          </p>
          <p>
            You grant us permission to display non-confidential screenshots or anonymized outcomes from your project in our portfolio unless you notify us in writing at <a href={`mailto:${LEGAL_CONFIG.contactEmail}`}>{LEGAL_CONFIG.contactEmail}</a> before launch.
          </p>
        </>
      ),
    },
    {
      id: 'fees-billing-cancellation',
      number: '05',
      title: 'Fees, Billing, Month-to-Month Retainers and Handover',
      content: (
        <>
          <p>
            Published monthly plans (Launch, Grow, and Automate) operate on a month-to-month basis with no long-term lock-in unless a fixed custom term is agreed in writing. Annual billing discounts apply only when paid upfront for the 12-month cycle.
          </p>
          <ul>
            <li><strong>Payment terms:</strong> retainer fees are billed in advance via Stripe or agreed bank transfer. Third-party usage charges such as paid ad spend, SMS carrier fees, phone numbers, domains, or external SaaS subscriptions are billed separately by the respective provider unless expressly included in your plan.</li>
            <li><strong>Cancellation:</strong> you may cancel a month-to-month retainer by emailing <a href={`mailto:${LEGAL_CONFIG.contactEmail}`}>{LEGAL_CONFIG.contactEmail}</a> before your next billing date. Service continues through the end of the already-paid period, and fees for started billing periods are non-refundable except where required by law.</li>
            <li><strong>Clean handover:</strong> upon cancellation and settlement of open invoices, we transfer admin ownership of your website repository, domain settings, and exportable workflow assets within 14 business days so your business keeps running smoothly.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'ai-and-third-parties',
      number: '06',
      title: 'AI Outputs and Third-Party Platform Disclaimers',
      content: (
        <>
          <p>
            AI language models can produce inaccurate, incomplete, or unexpected outputs even when carefully prompted and constrained. You are responsible for reviewing approved scripts, knowledge bases, pricing facts, and regulated statements before publishing or automating client-facing replies. Our systems are not substitutes for licensed medical, legal, tax, or financial advice.
          </p>
          <p>
            Many builds connect to external platforms we do not control, including Meta, Google, Twilio, Stripe, Shopify, email providers, and cloud hosts. We are not liable for outages, API deprecations, account suspensions, rate limits, ad rejections, or policy changes imposed by third-party platforms.
          </p>
        </>
      ),
    },
    {
      id: 'confidentiality',
      number: '07',
      title: 'Confidentiality',
      content: (
        <>
          <p>
            Each party agrees to keep the other party&apos;s non-public business information, credentials, pricing, customer lists, and technical documentation confidential, using at least reasonable care and disclosing it only to team members or vetted sub-processors who need it to perform the work. This obligation survives for three years after the engagement ends, and indefinitely for trade secrets and personal data.
          </p>
        </>
      ),
    },
    {
      id: 'warranties-liability',
      number: '08',
      title: 'Warranties and Limitation of Liability',
      content: (
        <>
          <p>
            We commit to performing services in a professional manner consistent with industry standards and fixing defects within our delivered scope promptly. Except as expressly stated in these Terms or a signed agreement, our website and services are provided &quot;as is&quot; without implied warranties of merchantability, fitness for a particular purpose, uninterrupted uptime, or guaranteed revenue or lead volume.
          </p>
          <p>
            To the maximum extent permitted by law, neither party is liable for indirect, incidental, special, punitive, or consequential damages, including lost profits, lost leads, or reputational harm. Our total aggregate liability arising out of or relating to these Terms or any engagement will not exceed the total fees paid by you to {LEGAL_CONFIG.companyLegalName} during the three (3) months immediately preceding the event giving rise to the claim.
          </p>
        </>
      ),
    },
    {
      id: 'indemnification',
      number: '09',
      title: 'Indemnification',
      content: (
        <>
          <p>
            You agree to defend and indemnify {LEGAL_CONFIG.companyLegalName} and its team from third-party claims, damages, fines, and reasonable legal fees arising from: (a) content, offers, or trademarks you supply; (b) messaging campaigns sent without valid consent under TCPA, A2P 10DLC, GDPR, CAN-SPAM, or similar laws; or (c) your breach of these Terms or applicable law.
          </p>
        </>
      ),
    },
    {
      id: 'governing-law',
      number: '10',
      title: 'Governing Law and Dispute Resolution',
      content: (
        <>
          <p>
            These Terms are governed by the laws of the <strong>Republic of the Philippines</strong>, without regard to conflict-of-law principles, while respecting mandatory consumer and data protection rights applicable in your jurisdiction (including GDPR and CCPA/CPRA where they apply).
          </p>
          <p>
            Before starting any formal legal action, both parties agree to negotiate in good faith for at least 30 days after written notice describing the issue. If unresolved, disputes will be submitted to the competent courts of the Republic of the Philippines unless both parties agree in writing to neutral online arbitration.
          </p>
        </>
      ),
    },
    {
      id: 'changes-and-contact',
      number: '11',
      title: 'Changes and Contact',
      content: (
        <>
          <p>
            We may revise these Terms from time to time by posting an updated version on this page with a new effective date. Material changes affecting active retainers take effect at the start of the next billing cycle following at least 14 days&apos; notice.
          </p>
          <p>
            If you have questions about these Terms, email{' '}
            <a href={`mailto:${LEGAL_CONFIG.contactEmail}`}>{LEGAL_CONFIG.contactEmail}</a>.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Terms of Service | Raijuu AI',
          description: PAGE_DESCRIPTION,
          path: '/terms',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ])}
      />
      <LegalLayout
        active="terms"
        titleLines={['Terms of', 'service.']}
        intro="Clear rules on what we build, what you own, how month-to-month billing and handover work, and how messaging consent is handled."
        effectiveDateFormatted={LEGAL_CONFIG.effectiveDateFormatted}
        companyLegalName={LEGAL_CONFIG.companyLegalName}
        contactEmail={LEGAL_CONFIG.contactEmail}
        privacyEmail={LEGAL_CONFIG.privacyEmail}
        jurisdiction={LEGAL_CONFIG.governingJurisdiction}
        sections={sections}
      />
    </>
  );
}
