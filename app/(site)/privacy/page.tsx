import Link from 'next/link';
import { LegalLayout, type LegalSection } from '@/components/site/LegalLayout';
import { LEGAL_CONFIG } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

const PAGE_DESCRIPTION =
  'Read the Raijuu AI Automation Privacy Policy covering data collection, AI workflow isolation, sub-processors, retention, security, and GDPR, CCPA/CPRA, and RA 10173 privacy rights.';

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: PAGE_DESCRIPTION,
  path: '/privacy',
});

export default function PrivacyPage() {
  const sections: LegalSection[] = [
    {
      id: 'who-we-are',
      number: '01',
      title: 'Who We Are and Scope',
      content: (
        <>
          <p>
            This Privacy Policy explains how <strong>{LEGAL_CONFIG.companyLegalName}</strong>, operating as{' '}
            <strong>{LEGAL_CONFIG.brandName}</strong>{' '}(&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), collects, uses, stores, and protects personal information. It applies to visitors of our public marketing site, prospective clients who submit contact or booking forms, and authorized users accessing our client portal and automation workspaces.
          </p>
          <p>
            When we process personal data belonging to our clients&apos; own leads or customers inside a website, funnel, CRM, or automation workflow we build, our client is the data controller and we act as a service provider or processor following their documented instructions.
          </p>
        </>
      ),
    },
    {
      id: 'information-we-collect',
      number: '02',
      title: 'Information We Collect',
      content: (
        <>
          <p>We collect only the information needed to reply to inquiries, deliver contracted services, secure our platform, and meet legal obligations:</p>
          <ul>
            <li>
              <strong>Contact and inquiry details:</strong> name, business email, phone number, company name, website URL, team size, selected service needs, and any notes submitted through our booking or contact forms.
            </li>
            <li>
              <strong>Account and portal credentials:</strong> account identifier, email address, authentication session tokens, and workspace role managed through our authentication provider.
            </li>
            <li>
              <strong>Billing and commercial records:</strong> plan tier, invoice history, billing contact details, and payment status. Full payment card numbers are processed directly by Stripe and are never stored on our servers.
            </li>
            <li>
              <strong>Project and workflow assets:</strong> brand files, copy approvals, API keys, webhook endpoints, and integration settings you authorize us to connect.
            </li>
            <li>
              <strong>Technical and security logs:</strong> IP address, browser type, device metadata, page path, timestamps, error diagnostics, and rate-limit events used to prevent abuse and troubleshoot issues.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'how-we-use-data',
      number: '03',
      title: 'How We Use Your Data',
      content: (
        <>
          <p>We use personal data for specific, lawful business purposes:</p>
          <ul>
            <li>To answer questions, prepare project scopes, and run discovery calls you request.</li>
            <li>To build, deploy, host, monitor, and maintain websites, landing pages, funnels, and automations under active engagements.</li>
            <li>To send transactional messages such as onboarding checklists, booking confirmations, invoices, security alerts, and support replies.</li>
            <li>To protect our systems against spam, unauthorized access, credential stuffing, and billing fraud.</li>
            <li>To comply with tax, accounting, anti-fraud, and data protection laws.</li>
          </ul>
          <p>
            <strong>We do not sell your personal information</strong> and we do not rent contact lists to data brokers or third-party advertisers.
          </p>
        </>
      ),
    },
    {
      id: 'ai-and-isolation',
      number: '04',
      title: 'AI Models, Automation Workflows and Data Isolation',
      content: (
        <>
          <p>
            Many builds include AI-assisted chat, lead qualification, routing, or drafting workflows. We configure these systems with clear operational guardrails:
          </p>
          <ul>
            <li>
              <strong>Tenant separation:</strong> client records, prompts, logs, and credentials are isolated by workspace inside our database and workflow infrastructure so one client cannot view or query another client&apos;s data.
            </li>
            <li>
              <strong>No public model training:</strong> we configure commercial AI API integrations so client prompts, customer messages, and uploaded knowledge base files are not submitted to train foundation models for other customers.
            </li>
            <li>
              <strong>Minimum necessary context:</strong> automated workflows pass only the fields needed to complete a specific task, such as answering a service question, tagging an inquiry, or drafting a follow-up message.
            </li>
            <li>
              <strong>Human review and failsafes:</strong> high-impact actions such as refunds, legal statements, medical advice, or contract approvals are routed to a human team member rather than executed blindly.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'cookies-and-tracking',
      number: '05',
      title: 'Cookies and Tracking',
      content: (
        <>
          <p>
            Our site uses strictly necessary cookies to support authentication sessions, CSRF protection, and core page functionality, along with limited preference settings. We do not run invasive cross-site advertising pixels across client portal routes.
          </p>
          <p>
            For the full breakdown of cookies we use and how to manage or disable them in your browser, read our{' '}
            <Link href="/cookies">Cookie Policy</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'sub-processors',
      number: '06',
      title: 'Third-Party Sub-processors',
      content: (
        <>
          <p>
            We rely on vetted infrastructure providers to host our website, secure logins, store records, send email, process payments, and execute automation workflows. Each provider receives only the data required for its role:
          </p>
          <ul>
            <li><strong>Vercel:</strong> web hosting, serverless execution, and edge delivery.</li>
            <li><strong>Neon Postgres:</strong> managed relational database storage for application and workspace records.</li>
            <li><strong>Calendly:</strong> call booking, including the name, email, and answers you give when you pick a time.</li>
            <li><strong>Clerk:</strong> user authentication, session security, and access control for portal routes.</li>
            <li><strong>Sentry:</strong> application error monitoring and diagnostic tracing to spot and fix outages quickly.</li>
            <li><strong>Resend:</strong> transactional email delivery for inquiries, notifications, and client updates.</li>
            <li><strong>Stripe:</strong> payment processing, subscription billing, and invoice management.</li>
            <li><strong>AI and automation APIs:</strong> commercial language model, messaging, and workflow APIs connected strictly as configured for each engagement.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'retention-and-security',
      number: '07',
      title: 'Data Retention and Security Measures',
      content: (
        <>
          <p>
            We keep inquiry submissions for as long as needed to handle your request and maintain normal business records, typically up to 24 months after the last interaction unless you ask us to delete them sooner. Client project data is retained during your active engagement and for up to 30 days after termination to allow smooth handover and export, unless longer retention is required by tax or accounting law.
          </p>
          <p>
            Technical and organizational safeguards include TLS encryption in transit, encrypted storage at rest through our cloud database and hosting providers, role-based access control, least-privilege API credentials, audit logging on critical actions, and automated error monitoring. No internet transmission is guaranteed 100% secure, so if we discover a breach affecting your personal data we will notify affected parties and regulators as required by applicable law.
          </p>
        </>
      ),
    },
    {
      id: 'your-rights',
      number: '08',
      title: 'Your Privacy Rights',
      content: (
        <>
          <p>
            Depending on where you live, you have statutory rights over your personal information under frameworks including the EU/UK General Data Protection Regulation (GDPR), the California Consumer Privacy Act and California Privacy Rights Act (CCPA/CPRA), and the Philippine Data Privacy Act of 2012 (Republic Act No. 10173):
          </p>
          <ul>
            <li><strong>Access and portability:</strong> request a copy of the personal data we hold about you in a portable format.</li>
            <li><strong>Correction:</strong> ask us to fix inaccurate or incomplete records.</li>
            <li><strong>Deletion:</strong> ask us to delete your personal information, subject to legal retention rules.</li>
            <li><strong>Restriction and objection:</strong> object to certain processing activities or withdraw consent where processing relies on consent.</li>
            <li><strong>Non-discrimination:</strong> we will never penalize you for exercising your privacy rights.</li>
            <li><strong>SMS and email opt-out:</strong> reply STOP to any automated SMS or use the unsubscribe link in marketing emails, or email us directly to stop further outreach.</li>
          </ul>
          <p>
            To submit a request, email <a href={`mailto:${LEGAL_CONFIG.privacyEmail}`}>{LEGAL_CONFIG.privacyEmail}</a>. We verify identity proportionally before disclosing or deleting data and respond within 30 days (or sooner where required by law).
          </p>
        </>
      ),
    },
    {
      id: 'international-transfers',
      number: '09',
      title: 'International Data Transfers',
      content: (
        <>
          <p>
            {LEGAL_CONFIG.companyLegalName} works remotely with clients worldwide. Your personal information may be processed in countries other than your own, including the United States and the Philippines, where our cloud providers operate. When transfers involve personal data protected under the GDPR or similar regimes, we rely on recognized safeguards such as Standard Contractual Clauses and contractual security commitments from our sub-processors.
          </p>
        </>
      ),
    },
    {
      id: 'childrens-privacy',
      number: '10',
      title: 'Children and Minors',
      content: (
        <>
          <p>
            Our website and services are built for businesses and adults aged 18 and older. We do not knowingly collect personal information from children under 13 (or under 16 where local law sets a higher threshold). If you believe a child has submitted personal details through our site, email{' '}
            <a href={`mailto:${LEGAL_CONFIG.privacyEmail}`}>{LEGAL_CONFIG.privacyEmail}</a> and we will remove the record promptly.
          </p>
        </>
      ),
    },
    {
      id: 'updates-and-contact',
      number: '11',
      title: 'Policy Updates and Contact',
      content: (
        <>
          <p>
            We may update this Privacy Policy as our services, infrastructure, or legal requirements change. Whenever we make material edits, we update the effective date at the top of this page. Continued use of our site after an update indicates your acknowledgment of the revised policy.
          </p>
          <p>
            For questions about this policy, sub-processors, or data requests, email{' '}
            <a href={`mailto:${LEGAL_CONFIG.privacyEmail}`}>{LEGAL_CONFIG.privacyEmail}</a> or{' '}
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
          name: 'Privacy Policy | Raijuu AI',
          description: PAGE_DESCRIPTION,
          path: '/privacy',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <LegalLayout
        active="privacy"
        titleLines={['Privacy', 'policy.']}
        intro="Plain-language terms on what we collect, how client workflows stay isolated, which providers we rely on, and how to delete your data."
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
