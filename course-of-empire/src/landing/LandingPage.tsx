import type { CSSProperties } from "react";
import { CASE_STUDIES } from "../case-studies";
import { AuditTools } from "./interactive";
import { Dock, SceneVisual, Showreel, StoryboardMotion } from "./Storyboard";
import "./landing.css";

const navigation = [
  { label: "Studio", href: "#site-about" },
  { label: "Capabilities", href: "#site-process" },
  { label: "Work", href: "#site-portfolio" },
  { label: "Contact", href: "#site-book" },
];

const capabilities = [
  { name: "Finance", copy: "Match invoices to purchase orders, route exceptions for review, and post approved bills to QuickBooks." },
  { name: "Sales", copy: "Qualify enquiries, update the CRM, and get the right rep to follow up." },
  { name: "Support", copy: "Answer from your own policies and records, then send sensitive requests to a person with context." },
  { name: "Operations", copy: "Connect onboarding, intake, and reporting so each step starts with the right information." },
];

const selected = [
  { slug: "ai-invoice-processing-approval", title: "Invoice approvals", frame: "invoice" },
  { slug: "solar-lead-scoring-follow-up", title: "Lead routing", frame: "lead" },
  { slug: "ai-customer-support-agent", title: "Customer support", frame: "support" },
  { slug: "hotel-employee-onboarding", title: "Employee onboarding", frame: "onboarding" },
  { slug: "ai-appointment-setter", title: "Appointment booking", frame: "booking" },
  { slug: "order-stock-check", title: "Order stock check", frame: "stock" },
];

const questions = [
  ["Where do we start?", "We map one frequent, measurable task, agree on what should happen when it fails, then build and test it with your team."],
  ["Can you use the tools we already have?", "Yes. We check available APIs, permissions, and data access before recommending changes to your stack."],
  ["Who owns the workflows and code?", "We agree on ownership during scoping. A typical handover includes the workflows, configuration, and recovery instructions in your accounts."],
  ["How do you handle sensitive data?", "We set access, retention, hosting, and human approval requirements before the build."],
  ["What happens after launch?", "We document how to run and recover the workflow. We can scope ongoing monitoring and support separately."],
];

type Plan = { name: string; description: string; price: string; period: string; features: readonly string[] };
export type LandingProps = {
  demoHref?: string;
  portalHref?: string;
  auditWebhook?: string;
  plans?: { monthly: readonly Plan[]; annually: readonly Plan[] };
};

function Anchor({ id }: { id: string }) {
  return <span id={id} className="rj-anchor" aria-hidden="true" />;
}

function Pixels({ kind }: { kind: "light" | "dark" | "silver" }) {
  return (
    <div className={`rj-pixel-cut rj-pixel-${kind}`} data-story-cut aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => <i key={i} style={{ "--pixel-weight": ((i * 13 + 7) % 17) / 17 } as CSSProperties} />)}
    </div>
  );
}

function SignalChamber() {
  return (
    <section className="rj-signal" id="site-systems" aria-labelledby="rj-signal-title" data-scene-track data-story-progress>
      <Anchor id="service-section" />
      <div className="rj-signal-stage">
        <div className="rj-signal-light" aria-hidden="true" />
        <h2 className="rj-signal-title" id="rj-signal-title">From signal to system</h2>
        <div className="rj-index-field rj-index-left" aria-hidden="true">
          {["Invoices", "Incoming leads", "Appointments", "New hires", "Order status", "Customer messages", "Reports"].map((label, index) => <span key={label} style={{ "--word-index": index } as CSSProperties}>{label}</span>)}
        </div>
        <div className="rj-index-field rj-index-right" aria-hidden="true">
          {["Read", "Validate", "Route", "Approve", "Sync", "Notify", "Monitor"].map((label, index) => <span key={label} style={{ "--word-index": index } as CSSProperties}>{label}</span>)}
        </div>
        <p className="rj-signal-marquee" aria-hidden="true">INTAKE&nbsp; RULES&nbsp; REVIEW&nbsp; ACTION&nbsp;</p>
        <SceneVisual mode="cube" />
        <a className="rj-signal-next" href="#site-about">The studio <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="rj-studio" id="site-about" aria-labelledby="rj-studio-title" data-story-progress>
      <Anchor id="about-section" />
      <Anchor id="team-section" />
      <Anchor id="values-section" />
      <div className="rj-studio-wordmark" aria-hidden="true">RAIJUU</div>
      <div className="rj-studio-copy">
        <h2 id="rj-studio-title">The studio</h2>
        <p>Good systems give people room to work.</p>
        <p>I’m <a href="https://ramonvallejera.com/">Ramon Vallejera Jr.</a>, an AI automation engineer with a finance background. I build around how your team works, with clear rules for decisions and a way for people to step in.</p>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="rj-sectors" id="site-process" aria-labelledby="rj-sectors-title" data-story-progress>
      <Anchor id="process-section" />
      <Anchor id="integrations-section" />
      <div className="rj-sectors-head">
        <p className="rj-label">Connected by design</p>
        <h2 id="rj-sectors-title">The capabilities</h2>
        <p>Map the work. Connect the tools. Test with your team.</p>
      </div>
      <div className="rj-orbit-window" aria-hidden="true">
        <div className="rj-orbit-core" />
        {[0, 1].map((ring) => (
          <div className={`rj-orbit-ring rj-orbit-${ring}`} key={ring}>
            {Array.from({ length: 12 }, (_, index) => (
              <i key={index} className={`rj-frame-${selected[(index + ring * 3) % selected.length].frame}`} style={{ "--orbit-angle": `${index * 30 + ring * 15}deg` } as CSSProperties} />
            ))}
          </div>
        ))}
      </div>
      <div className="rj-capabilities">
        {capabilities.map(({ name, copy }) => (
          <details key={name}>
            <summary>{name}</summary>
            <p>{copy}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function WorkArchive() {
  const featured = selected.flatMap((feature) => {
    const study = CASE_STUDIES.find(({ slug }) => slug === feature.slug);
    return study ? [{ ...feature, study }] : [];
  });
  const archived = CASE_STUDIES.filter(({ slug }) => !selected.some((feature) => feature.slug === slug));

  return (
    <section className="rj-archive" id="site-portfolio" aria-labelledby="rj-archive-title">
      <Anchor id="projects-section" />
      <div className="rj-work-flight">
        <div className="rj-work-heading">
          <p className="rj-label">Raijuu portfolio</p>
          <h2 id="rj-archive-title">Selected workflow<br />builds</h2>
          <p>Working demos and their source code.</p>
        </div>
        <div className="rj-work-plates">
          {featured.map(({ slug, title, frame, study }) => (
            <article className="rj-work-plate" key={slug} data-story-progress>
              <a href={study.repoUrl} className={`rj-work-image rj-frame-${frame}`}>
                <span className="rj-work-art" aria-hidden="true" />
                <span className="rj-work-caption"><span>{study.category}</span><strong>{title}</strong><span aria-hidden="true">↗</span></span>
              </a>
            </article>
          ))}
        </div>
      </div>
      <details className="rj-more">
        <summary>More workflow builds</summary>
        <ul>{archived.map((study) => <li key={study.slug}><a href={study.repoUrl}>{study.title}</a><span>{study.category}</span></li>)}</ul>
      </details>
    </section>
  );
}

function FooterInformation({ plans }: Pick<LandingProps, "plans">) {
  return (
    <div className="rj-reference" id="site-faq">
      <Anchor id="faq-section" />
      <div>
        <h2>Questions</h2>
        {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
      {plans && (
        <div id="pricing-section">
          <h2>Plans</h2>
          {plans.monthly.map(({ name, price, period, features }, index) => {
            const annual = plans.annually[index];
            return (
              <details key={name}>
                <summary>{name} <span>{price}{period}</span></summary>
                <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                {annual && (annual.price !== price || annual.period !== period) && <p>Annual plan {annual.price}{annual.period}</p>}
              </details>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function LandingPage({ demoHref, portalHref, auditWebhook, plans }: LandingProps) {
  return (
    <div className="rj" id="agency-top">
      <a className="rj-skip" href="#agency-main">Skip to content</a>
      <div className="rj-site-progress" aria-hidden="true" />
      <Dock links={navigation} />
      <main id="agency-main" tabIndex={-1}>
        <Showreel links={navigation} />
        <Pixels kind="dark" />
        <SignalChamber />
        <Pixels kind="light" />
        <Studio />
        <Pixels kind="silver" />
        <Capabilities />
        <Pixels kind="dark" />
        <WorkArchive />
        <Pixels kind="light" />
        <AuditTools demoHref={demoHref} auditWebhook={auditWebhook} />
        <FooterInformation plans={plans} />
      </main>
      <Pixels kind="silver" />
      <footer className="rj-footer" data-story-progress>
        <div className="rj-footer-metal" aria-hidden="true" />
        <div className="rj-footer-top">
          <span>Raijuu AI · Philippines</span>
          {portalHref && <a href={portalHref}>Client portal</a>}
          <a href="#agency-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <div className="rj-footer-brand" aria-hidden="true">RAIJUU</div>
      </footer>
      <StoryboardMotion />
    </div>
  );
}
