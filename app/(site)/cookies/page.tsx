import Link from 'next/link';
import { LegalLayout, type LegalSection } from '@/components/site/LegalLayout';
import { LEGAL_CONFIG } from '@/lib/site/content';
import { createPageMetadata } from '@/lib/site/metadata';
import { JsonLd, breadcrumbSchema, webPageSchema } from '@/lib/site/schema';

const PAGE_DESCRIPTION =
  'Cookie Policy for Raijuu AI detailing strictly necessary authentication and security cookies, preference storage, analytics disclosure, and browser opt-out controls.';

export const metadata = createPageMetadata({
  title: 'Cookie Policy',
  description: PAGE_DESCRIPTION,
  path: '/cookies',
});

export default function CookiesPage() {
  const sections: LegalSection[] = [
    {
      id: 'what-are-cookies',
      number: '01',
      title: 'What Cookies and Similar Technologies Are',
      content: (
        <>
          <p>
            Cookies are small text files placed on your device by websites you visit. Alongside cookies, browsers offer similar storage tools such as <code>localStorage</code> and <code>sessionStorage</code> to remember basic interface choices or maintain an active session.
          </p>
          <p>
            This policy explains the cookies and local storage technologies used on <strong>{LEGAL_CONFIG.brandName}</strong> websites and client portal pages, operated by <strong>{LEGAL_CONFIG.companyLegalName}</strong>.
          </p>
        </>
      ),
    },
    {
      id: 'strictly-necessary',
      number: '02',
      title: 'Strictly Necessary Cookies',
      content: (
        <>
          <p>
            These cookies are required for the site and authenticated client portal to function safely. They cannot be switched off without breaking sign-in, security checks, or form submissions:
          </p>
          <div className="overflow-x-auto rounded-xl border border-[#f2f3ee]/14 bg-[#13161b]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#f2f3ee]/12 font-mono text-[11px] uppercase tracking-[0.1em] text-[#FFD60A]">
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Provider</th>
                  <th className="px-4 py-3 font-medium">Purpose</th>
                  <th className="px-4 py-3 font-medium">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f2f3ee]/10 text-[#f2f3ee]/82">
                <tr>
                  <td className="px-4 py-3 font-medium text-[#f2f3ee]">Auth session</td>
                  <td className="px-4 py-3">Clerk</td>
                  <td className="px-4 py-3">Keeps signed-in users authenticated inside /app and /admin portal routes.</td>
                  <td className="px-4 py-3">Session / up to 7 days</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#f2f3ee]">CSRF &amp; bot guard</td>
                  <td className="px-4 py-3">Clerk / Next.js</td>
                  <td className="px-4 py-3">Prevents cross-site request forgery and verifies legitimate form requests.</td>
                  <td className="px-4 py-3">Session</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#f2f3ee]">Routing &amp; edge</td>
                  <td className="px-4 py-3">Vercel</td>
                  <td className="px-4 py-3">Ensures consistent routing, load balancing, and security protection.</td>
                  <td className="px-4 py-3">Session</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      id: 'preference-cookies',
      number: '03',
      title: 'Preference Cookies and Local Storage',
      content: (
        <>
          <p>
            On selected pages, lightweight browser storage may remember choices you make during a visit so you do not have to repeat them:
          </p>
          <ul>
            <li>Selected billing cadence toggle (Monthly or Annual) on the pricing page.</li>
            <li>Pre-filled configurator choices carried from the homepage booking teaser to <code>/book</code> (passed via URL query parameters rather than invasive tracking cookies).</li>
            <li>Interactive filter or tab state inside the demo and portal workspaces.</li>
          </ul>
          <p>
            These preferences stay local to your browser and are not used to build cross-site advertising profiles.
          </p>
        </>
      ),
    },
    {
      id: 'analytics-disclosure',
      number: '04',
      title: 'Analytics and Performance Disclosure',
      content: (
        <>
          <p>
            We keep measurement intentionally minimal. On our public marketing site, we do not run third-party ad-retargeting networks or sell visitor behavior to brokers. Technical diagnostics and error traces (processed via Sentry) help us catch broken pages, latency spikes, and server errors without tracking your browsing across other websites.
          </p>
          <p>
            If we enable optional privacy-respecting site analytics in the future, we will update this table before launch and honor browser Do Not Track / Global Privacy Control signals where applicable.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-services',
      number: '05',
      title: 'Third-Party Embedded Services',
      content: (
        <>
          <p>
            When you click through to pay an invoice via Stripe, sign into our portal via Clerk, or open an external link, those providers may set their own cookies subject to their published privacy and cookie notices. We do not control cookies set directly on third-party domains.
          </p>
        </>
      ),
    },
    {
      id: 'browser-controls',
      number: '06',
      title: 'Browser Controls and Opt-Out Options',
      content: (
        <>
          <p>
            You can inspect, block, or clear cookies at any time directly inside your browser settings:
          </p>
          <ul>
            <li><strong>Google Chrome:</strong> Settings, then Privacy and security, then Third-party cookies or Site data.</li>
            <li><strong>Apple Safari:</strong> Settings, then Privacy, then Manage Website Data.</li>
            <li><strong>Mozilla Firefox:</strong> Settings, then Privacy &amp; Security, then Cookies and Site Data.</li>
            <li><strong>Microsoft Edge:</strong> Settings, then Cookies and site permissions, then Manage and delete cookies.</li>
          </ul>
          <p>
            Blocking strictly necessary cookies may prevent sign-in to client portal routes (<code>/app</code> and <code>/admin</code>) or cause form submissions to fail.
          </p>
        </>
      ),
    },
    {
      id: 'updates-and-contact',
      number: '07',
      title: 'Updates and Contact',
      content: (
        <>
          <p>
            We update this Cookie Policy whenever our technical stack changes. For more detail on how personal data is processed, read our{' '}
            <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>.
          </p>
          <p>
            Questions about cookies or tracking can be sent to{' '}
            <a href={`mailto:${LEGAL_CONFIG.privacyEmail}`}>{LEGAL_CONFIG.privacyEmail}</a>.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: 'Cookie Policy | Raijuu AI',
          description: PAGE_DESCRIPTION,
          path: '/cookies',
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Cookie Policy', path: '/cookies' },
        ])}
      />
      <LegalLayout
        active="cookies"
        titleLines={['Cookie', 'policy.']}
        intro="A short, honest list of the cookies and local storage we use to keep sessions secure and pages fast."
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
