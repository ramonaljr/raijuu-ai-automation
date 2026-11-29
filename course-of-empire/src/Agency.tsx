import { useRef, useState } from 'react';
import AuditPanel from './AuditPanel';
import CaseStudyGallery from './CaseStudyGallery';

const CURRENT_YEAR = new Date().getFullYear();

const SERVICES = [
  {
    title: 'Sales & support',
    description: 'Route new enquiries, follow up with leads, and give your support team the context to pick up a conversation.',
    examples: 'Lead qualification · Customer support · CRM follow-up',
  },
  {
    title: 'Operations',
    description: 'Connect the tools your team already uses. Move information between them, assign work, and flag missed handoffs.',
    examples: 'Intake · Onboarding · Internal approvals',
  },
  {
    title: 'Finance & documents',
    description: 'Pull the details out of invoices and documents, check them against your records, and send exceptions for review.',
    examples: 'Invoice processing · Document intake · Payment reminders',
  },
];

const INVOICE_STEPS = [
  {
    label: 'Receive',
    title: 'The invoice arrives.',
    description: 'n8n picks up an invoice from Gmail and checks whether it has already been seen. Duplicate files stop here.',
    tool: 'Gmail',
    record: [['Input', 'Invoice PDF'], ['Check', 'Duplicate file'], ['Next', 'Read the invoice']],
  },
  {
    label: 'Match',
    title: 'The details are checked.',
    description: 'AI reads the PDF. Fixed rules compare the extracted details against the purchase order and delivery record in Airtable.',
    tool: 'OpenAI + Airtable',
    record: [['Input', 'Extracted invoice fields'], ['Check', 'Order and delivery match'], ['Next', 'Route for review']],
  },
  {
    label: 'Approve',
    title: 'A person makes the call.',
    description: 'Matching invoices go to the budget owner in Slack. Invoices with discrepancies go to accounts payable for review.',
    tool: 'Slack',
    record: [['Input', 'Invoice and match results'], ['Check', 'Human approval'], ['Next', 'Post if approved']],
  },
  {
    label: 'Record',
    title: 'The outcome is logged.',
    description: 'Approved invoices become bills in QuickBooks. The workflow logs the result so finance can see what happened to each invoice.',
    tool: 'QuickBooks',
    record: [['Input', 'Approval decision'], ['Action', 'Create approved bill'], ['Output', 'Audit log']],
  },
];

const PROCESS = [
  { title: 'Map the work', description: 'Walk through one real example together. We identify the handoffs, the exceptions, and what a successful first build would do.' },
  { title: 'Build and test', description: 'We connect your tools, encode your rules, and test with representative inputs. Your team reviews the result before launch.' },
  { title: 'Hand it over', description: 'You get the workflow in your own accounts, with documentation and recovery steps. Ongoing support can be scoped separately.' },
];

const FAQS = [
  ['Do we need to replace our tools?', 'We start with the tools you already use and check their APIs, permissions, and data access before proposing a build.'],
  ['Where does AI fit in?', 'AI can read messy inputs like emails, documents, and support requests. We use explicit rules for predictable decisions and route sensitive actions to a person for review.'],
  ['Who owns the workflow?', 'The intended handover includes the workflow, code, configuration notes, and recovery instructions in your accounts. We agree on exact deliverables and access before the build.'],
  ['What happens after launch?', 'We document the workflow, show your team how to run it, and make failures visible. Monitoring, maintenance, and further builds are available by agreement.'],
];

function Wordmark() {
  return (
    <a className="agency-brand" href="#site-top" aria-label="Raijuu home">
      <span className="brand-bolt" aria-hidden="true" />
      <span>raijuu<span className="brand-sub">Automation studio</span></span>
    </a>
  );
}

function WorkflowExample() {
  const [active, setActive] = useState(0);
  const step = INVOICE_STEPS[active];

  return (
    <section className="workflow-section agency-wrap" aria-labelledby="workflow-title">
      <div className="workflow-intro">
        <p className="eyebrow">Workflow walkthrough</p>
        <h2 id="workflow-title">Follow an invoice.</h2>
        <p>See how a documented n8n build takes an invoice from inbox to approved bill in a sample construction finance workflow.</p>
      </div>
      <div className="workflow-view">
        <div className="workflow-controls" role="group" aria-label="Invoice workflow steps">
          {INVOICE_STEPS.map((item, index) => (
            <button key={item.label} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="workflow-stage" aria-live="polite" aria-atomic="true">
          <div className="workflow-copy" key={step.label}>
            <p className="workflow-tool">{step.tool}</p>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
          <dl className="workflow-record">
            {step.record.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default function Agency({ onCinema }: { onCinema: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  return (
    <div className="agency-page" id="site-top">
      <a className="agency-skip" href="#agency-main">Skip to content</a>
      <header className="agency-header">
        <div className="agency-wrap agency-nav">
          <Wordmark />
          <button ref={menuToggle} className="mobile-toggle" type="button" aria-expanded={menuOpen} aria-controls="agency-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Close menu' : 'Menu'}
          </button>
          <nav className="agency-navigation" id="agency-navigation" data-open={menuOpen} aria-label="Main navigation" onKeyDown={event => {
            if (event.key === 'Escape' && menuOpen) {
              setMenuOpen(false);
              menuToggle.current?.focus();
            }
          }}>
            <a href="#site-systems" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#site-portfolio" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#site-process" onClick={() => setMenuOpen(false)}>Approach</a>
            <button type="button" className="nav-cinema" onClick={onCinema}>3D Cinema</button>
            <a className="button button-small" href="#site-book" onClick={() => setMenuOpen(false)}>Request an audit</a>
          </nav>
        </div>
      </header>

      <main id="agency-main" tabIndex={-1}>
        <section className="agency-hero" aria-labelledby="agency-title">
          <div className="hero-image" aria-hidden="true">
            <img src="assets/agency/storm.webp" alt="" width="1440" height="960" fetchPriority="high" />
          </div>
          <div className="agency-wrap hero-content">
            <p className="eyebrow">Independent AI automation studio</p>
            <h1 id="agency-title">The architecture<br /> of <em>better work.</em></h1>
            <p className="hero-description">We build AI automations for the work your team keeps doing by hand, from following up with leads to processing invoices.</p>
            <div className="hero-actions">
              <a className="button" href="#site-book">Request a workflow audit</a>
              <a className="button button-outline" href="#site-portfolio">See what we’ve built</a>
            </div>
          </div>
        </section>

        <div className="agency-wrap tool-rail" aria-label="Tools we work with">
          <span>Built around your tools</span>
          <ul><li>n8n</li><li>Make</li><li>OpenAI</li><li>Claude</li><li>Postgres</li><li>Supabase</li></ul>
        </div>

        <section className="agency-wrap services-section" id="site-systems" aria-labelledby="services-title">
          <div className="section-heading">
            <div><p className="eyebrow">What we build</p><h2 id="services-title">Give routine work<br /> a better route.</h2></div>
            <p>Start with a process that repeats often enough to get in your way. We connect the tools, build in checks, and give exceptions a clear owner.</p>
          </div>
          <div className="service-grid">
            {SERVICES.map(service => (
              <article key={service.title}>
                <h3>{service.title}</h3><p>{service.description}</p>
                <p className="service-examples">{service.examples}</p>
              </article>
            ))}
          </div>
        </section>

        <WorkflowExample />

        <section className="portfolio-section" id="site-portfolio" aria-label="Selected work">
          <div className="agency-wrap"><CaseStudyGallery /></div>
        </section>

        <section className="agency-wrap process-section" id="site-process" aria-labelledby="process-title">
          <div className="section-heading">
            <div><p className="eyebrow">How we work</p><h2 id="process-title">One workflow.<br />A clear handover.</h2></div>
            <p>Start with a focused project. Once it’s running, we can scope improvements, additional workflows, or ongoing support.</p>
          </div>
          <ol className="process-list">
            {PROCESS.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}
          </ol>
        </section>

        <section className="agency-wrap founder-section" aria-labelledby="founder-title">
          <img src="assets/portraits/ramon-roman-general.jpg" alt="Illustrated portrait of Ramon Vallejera Jr" width="1024" height="1536" loading="lazy" />
          <div>
            <p className="eyebrow">Founder & engineer</p>
            <h2 id="founder-title">Meet Ramon.</h2>
            <p>I’m Ramon Vallejera Jr, the engineer behind Raijuu. I build and hand over workflows your team can understand, trace, and operate. I work from the Philippines with teams worldwide.</p>
            <a className="text-link" href="https://ramonvallejera.com/" target="_blank" rel="noreferrer">Explore my portfolio</a>
          </div>
        </section>

        <section className="agency-wrap faq-section" aria-labelledby="faq-title">
          <div><p className="eyebrow">Before you start</p><h2 id="faq-title">Common questions.</h2></div>
          <div className="faq-list">
            {FAQS.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </section>

        <AuditPanel />

        <section className="agency-wrap cinema-section" aria-labelledby="cinema-title">
          <div className="cinema-feature">
            <img src="assets/hall/painting.webp" alt="" width="1200" height="700" loading="lazy" />
            <div>
              <p className="eyebrow">The Raijuu cinema</p>
              <h2 id="cinema-title">Course of Empire.</h2>
              <p>An interactive 3D journey through architecture, friction, and autonomy.</p>
              <button className="button button-outline" type="button" onClick={onCinema}>Enter the cinema</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="agency-footer">
        <div className="agency-wrap footer-content">
          <Wordmark />
          <p>© {CURRENT_YEAR} Raijuu</p>
          <a className="text-link" href="mailto:ramonvallejerajr@gmail.com">Email Ramon</a>
        </div>
      </footer>
    </div>
  );
}
