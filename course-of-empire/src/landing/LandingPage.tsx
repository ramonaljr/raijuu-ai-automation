import type { ReactNode } from "react";
import { CASE_STUDIES } from "../case-studies";
import { AuditTools, LandingMotion, LandingNav, ReactorVisual } from "./interactive";
import "./landing.css";

const navigation = [
  { label: "What we build", href: "#site-systems" },
  { label: "Selected work", href: "#site-portfolio" },
  { label: "Our approach", href: "#site-process" },
];

const services = [
  { name: "Finance", description: "Match invoices against purchase orders, route exceptions to your team, and post approved bills to QuickBooks.", tools: "Gmail / Slack / QuickBooks" },
  { name: "Sales", description: "Qualify incoming leads, update the CRM, and get the right person to follow up while the conversation is still fresh.", tools: "Airtable / HubSpot / Gmail" },
  { name: "Customer support", description: "Answer common questions from your policies and records. Send refunds and sensitive requests to a person with the full context.", tools: "WhatsApp / Slack / Airtable" },
  { name: "Operations", description: "Connect intake, onboarding, and reporting so each step starts with the information your team needs.", tools: "n8n / Make / Google Workspace" },
];

const features = [
  { slug: "ai-invoice-processing-approval", title: "Invoice approvals", brief: "Match invoices to purchase orders and delivery records, then ask for approval in Slack.", color: "finance" },
  { slug: "solar-lead-scoring-follow-up", title: "Lead routing", brief: "Score enquiries, assign a rep, and escalate leads that miss the follow-up window.", color: "sales" },
  { slug: "ai-customer-support-agent", title: "WhatsApp support", brief: "Answer from store policies and hand complex conversations to the support team.", color: "support" },
];

const stages = [
  { title: "Map the work.", label: "Map", description: "We trace one workflow from trigger to outcome, including where information goes missing and who handles exceptions." },
  { title: "Build the system.", label: "Build", description: "We connect your tools, define clear rules for decisions, and add human approval wherever the work calls for it." },
  { title: "Test and hand over.", label: "Launch", description: "We test normal runs and failure cases, document how to recover, and show your team how to run and monitor the system." },
];

const faqs = [
  ["Where should we start?", "Choose a task your team repeats often and can measure. In the workflow audit, we map the current process and agree on what a useful first build would do."],
  ["Can you work with our existing tools?", "We start with your current stack and check available APIs, permissions, and data access before we recommend an approach."],
  ["Who owns the workflows and code?", "We agree on ownership and access during scoping. A typical handover includes workflows, code, configuration notes, and recovery instructions in your accounts."],
  ["How do you handle sensitive data?", "We agree on access, retention, hosting, and review requirements before the build. We can keep human approval around sensitive actions."],
  ["What happens after launch?", "We document the workflow, show your team how to operate it, and make failures visible. We can scope ongoing monitoring and improvements separately."],
];

type Plan = {
  name: string;
  description: string;
  price: string;
  period: string;
  features: readonly string[];
};

export type LandingProps = {
  demoHref?: string;
  portalHref?: string;
  auditWebhook?: string;
  plans?: { monthly: readonly Plan[]; annually: readonly Plan[] };
};

function Brand() {
  return (
    <a className="rj-brand" href="#agency-top" aria-label="Raijuu home">
      <span className="rj-mark" aria-hidden="true" />
      <span>RAIJUU<span className="rj-brand-ai"> AI</span></span>
    </a>
  );
}

function Anchor({ id }: { id: string }) {
  return <span id={id} className="rj-anchor" aria-hidden="true" />;
}

function SectionHeading({ children, id }: { children: ReactNode; id: string }) {
  return <h2 className="rj-heading" data-rj-reveal id={id}>{children}</h2>;
}

export default function LandingPage({ demoHref, portalHref, auditWebhook, plans }: LandingProps) {
  const featureSlugs = new Set(features.map(({ slug }) => slug));

  return (
    <div className="rj" id="agency-top">
      <a className="rj-skip" href="#agency-main">Skip to content</a>
      <header className="rj-header">
        <div className="rj-wrap rj-header-inner">
          <Brand />
          <LandingNav items={navigation} />
          <a className="rj-button rj-button-header" href="#site-book">Let’s talk</a>
        </div>
      </header>

      <main id="agency-main" tabIndex={-1}>
        <section className="rj-hero" aria-labelledby="rj-hero-title">
          <div className="rj-wrap rj-hero-inner">
            <div className="rj-hero-copy">
              <p className="rj-eyebrow rj-hero-kicker">Independent AI automation studio</p>
              <h1 id="rj-hero-title">
                <span><span>Put work</span></span>
                <span><span>in motion<span className="rj-accent">.</span></span></span>
              </h1>
              <p className="rj-hero-description">We build AI workflows that connect your tools and take repetitive work off your team’s plate.</p>
              <div className="rj-hero-actions">
                <a className="rj-button rj-button-primary" href="#site-book">Request a workflow audit</a>
                <a className="rj-text-link" href="#site-portfolio">See the work</a>
              </div>
            </div>

            <div className="rj-hero-art" aria-hidden="true">
              <div className="rj-hero-grid" />
              <div className="rj-hero-scale" />
              <ReactorVisual />
              <span className="rj-art-corner rj-art-corner-top" />
              <span className="rj-art-corner rj-art-corner-bottom" />
            </div>
          </div>
        </section>

        <div className="rj-toolband" id="integrations-section">
          <div className="rj-wrap rj-toolband-inner">
            <span className="rj-eyebrow">Tools we work with</span>
            <ul aria-label="Tools we work with">
              {["n8n", "OpenAI", "Make", "QuickBooks", "Airtable", "Slack"].map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </div>
        </div>

        <section className="rj-wrap rj-section rj-services" id="site-systems" aria-labelledby="rj-services-title">
          <Anchor id="service-section" />
          <SectionHeading id="rj-services-title">What we build<span className="rj-accent">.</span></SectionHeading>
          <div className="rj-services-grid">
            {services.map((service) => (
              <article key={service.name} className="rj-service" data-rj-reveal>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <p className="rj-service-tools">{service.tools}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rj-work" id="site-portfolio" aria-labelledby="rj-work-title">
          <Anchor id="projects-section" />
          <div className="rj-wrap rj-section">
            <SectionHeading id="rj-work-title">Selected work<span className="rj-accent">.</span></SectionHeading>
            <p className="rj-section-lead">Working demos built around common business problems. Each one links to the workflow and its documentation.</p>
            <div className="rj-work-grid">
              {features.map((feature) => {
                const study = CASE_STUDIES.find(({ slug }) => slug === feature.slug);
                if (!study) return null;
                return (
                  <article className="rj-project" key={study.slug} data-rj-reveal>
                    <a className={`rj-project-art rj-project-${feature.color}`} href={study.repoUrl} aria-label={`View the ${feature.title} workflow on GitHub`}>
                      <span className="rj-project-image" />
                    </a>
                    <p className="rj-eyebrow rj-project-category">{study.category}</p>
                    <h3><a href={study.repoUrl}>{feature.title}</a></h3>
                    <p className="rj-project-description">{feature.brief}</p>
                  </article>
                );
              })}
            </div>
            <details className="rj-archive">
              <summary>Browse the full workflow archive <span aria-hidden="true" /></summary>
              <ul>
                {CASE_STUDIES.filter(({ slug }) => !featureSlugs.has(slug)).map((study) => (
                  <li key={study.slug}><a href={study.repoUrl}>{study.title}</a><span>{study.category}</span></li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        <section className="rj-wrap rj-section rj-process" id="site-process" aria-labelledby="rj-process-title">
          <Anchor id="process-section" />
          <SectionHeading id="rj-process-title">How we build it<span className="rj-accent">.</span></SectionHeading>
          <div className="rj-process-grid">
            <div className="rj-process-sticky" aria-hidden="true">
              <div className="rj-process-display" data-rj-diagram data-stage="0">
                <div className="rj-process-orbit">
                  <i /><i /><i />
                  <span className="rj-process-core" />
                </div>
                <div className="rj-process-path">
                  {stages.map((stage) => <span key={stage.label}>{stage.label}</span>)}
                </div>
              </div>
            </div>
            <ol className="rj-stages">
              {stages.map((stage, index) => (
                <li key={stage.title} data-rj-step={index}>
                  <span aria-hidden="true" className="rj-stage-index">0{index + 1}</span>
                  <div><h3>{stage.title}</h3><p>{stage.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rj-studio" id="site-about" aria-labelledby="rj-studio-title">
          <Anchor id="about-section" />
          <Anchor id="team-section" />
          <Anchor id="values-section" />
          <div className="rj-wrap rj-studio-inner" data-rj-reveal>
            <div>
              <p className="rj-eyebrow">Meet the founder</p>
              <h2 id="rj-studio-title">Ramon<br className="rj-studio-break" /> Vallejera Jr<span className="rj-accent">.</span></h2>
            </div>
            <div>
              <p>I’m an AI automation engineer with a finance background. I build workflows around how your team works, with clear rules for decisions and a way for people to step in when needed.</p>
              <a className="rj-text-link" href="https://ramonvallejera.com/">Explore my portfolio</a>
            </div>
          </div>
        </section>

        {plans && (
          <section className="rj-wrap rj-section rj-faq" id="pricing-section" aria-labelledby="rj-plans-title">
            <SectionHeading id="rj-plans-title">Plans<span className="rj-accent">.</span></SectionHeading>
            <div className="rj-faq-list">
              {plans.monthly.map((plan, index) => {
                const annual = plans.annually[index];
                return (
                  <details key={plan.name}>
                    <summary>{plan.name} <span>{plan.price}{plan.period}</span></summary>
                    <p>{plan.description}</p>
                    <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    {annual && (annual.price !== plan.price || annual.period !== plan.period) && <p>Annual plan: {annual.price}{annual.period}</p>}
                  </details>
                );
              })}
            </div>
          </section>
        )}

        <section className="rj-wrap rj-section rj-faq" id="site-faq" aria-labelledby="rj-faq-title">
          <Anchor id="faq-section" />
          <SectionHeading id="rj-faq-title">Questions<span className="rj-accent">.</span></SectionHeading>
          <div className="rj-faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <AuditTools demoHref={demoHref} auditWebhook={auditWebhook} />
      </main>

      <footer className="rj-footer">
        <div className="rj-wrap rj-footer-inner">
          <Brand />
          <span>Philippines · Working worldwide</span>
          {portalHref && <a href={portalHref}>Client portal</a>}
          <a href="#agency-top">Back to top</a>
        </div>
      </footer>
      <LandingMotion />
    </div>
  );
}
