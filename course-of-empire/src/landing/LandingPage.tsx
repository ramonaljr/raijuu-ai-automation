import { CASE_STUDIES } from "../case-studies";
import Film from "./Film";
import { AuditTools } from "./interactive";
import "./landing.css";

const filmUrl = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260729_102822_0e6c87e8-c141-4744-bf32-ad30db296371.mp4";

const workflow = [
  { title: "Capture", description: "Pick up leads, invoices, and requests from the tools your team already uses." },
  { title: "Review", description: "Apply business rules and send exceptions to the person who can decide." },
  { title: "Complete", description: "Update records, notify the right people, and leave a trail your team can review." },
];

const featured = [
  { slug: "ai-invoice-processing-approval", name: "Match and approve invoices", image: "invoice", summary: "Check invoices against orders and receipts, send exceptions for review, then post approved bills." },
  { slug: "solar-lead-scoring-follow-up", name: "Route new leads", image: "lead", summary: "Capture an enquiry, check for duplicates, and give the right rep the context to follow up." },
  { slug: "ai-customer-support-agent", name: "Triage customer requests", image: "support", summary: "Answer routine questions from your own policies and hand sensitive cases to your team." },
];

const questions = [
  ["Where do we start?", "We map a frequent task, agree on how exceptions should be handled, and test the first workflow with your team."],
  ["Can you use the tools we already have?", "Yes. We check API access, permissions, and existing data before recommending changes to your stack."],
  ["Who owns the workflows and code?", "We agree on ownership during scoping. Handover typically includes the workflows, configuration, and recovery instructions in your accounts."],
  ["How do you handle sensitive data?", "We agree on access, retention, hosting, and human approval requirements before the build."],
  ["What happens after launch?", "We document how to run and recover the workflow. Ongoing monitoring and support can be scoped separately."],
];

type Plan = { name: string; price: string; period: string; features: readonly string[] };
export type LandingProps = {
  demoHref?: string;
  portalHref?: string;
  auditWebhook?: string;
  plans?: { monthly: readonly Plan[]; annually: readonly Plan[] };
};

function Anchor({ id }: { id: string }) {
  return <span id={id} className="rj-anchor" aria-hidden="true" />;
}

function Flight({ demoHref }: Pick<LandingProps, "demoHref">) {
  return (
    <div id="rj-film-track" className="rj-flight">
      <Film videoSrc={filmUrl} trackId="rj-film-track" />
      <section className="rj-hero rj-wrap" id="site-reel" aria-labelledby="rj-hero-title">
        <div className="rj-hero-copy">
          <p className="rj-kicker">AI automation studio</p>
          <h1 id="rj-hero-title">Give work<br />a clearer <em>path.</em></h1>
          <p className="rj-hero-description">Connect the tools you already use. Take repeated work off your team’s plate and keep people in charge of the decisions.</p>
          <div className="rj-actions">
            <a className="rj-button rj-button-primary" href="#site-book">Request a workflow audit</a>
            <a className="rj-text-link" href="#site-portfolio">See sample builds</a>
          </div>
        </div>
        <a className="rj-scroll-guide" href="#site-systems">See how it works <span aria-hidden="true">↓</span></a>
      </section>
      <div className="rj-bridge" aria-hidden="true">
        <span className="rj-bridge-line" />
      </div>
      <section className="rj-workflow rj-wrap" id="site-systems" aria-labelledby="rj-workflow-title">
        <Anchor id="site-process" />
        <Anchor id="service-section" />
        <Anchor id="process-section" />
        <Anchor id="integrations-section" />
        <div className="rj-workflow-copy">
          <p className="rj-kicker">How it works</p>
          <h2 id="rj-workflow-title">From signal<br />to action.</h2>
          <p>Automate the handoffs across finance, sales, support, and operations, with a human review step whenever it matters.</p>
          <a className="rj-button rj-button-glass" href={demoHref ?? "#site-portfolio"}>{demoHref ? "Try the workflow demo" : "Explore workflow examples"}</a>
        </div>
        <ol className="rj-workflow-steps" aria-label="A workflow in three steps">
          {workflow.map(({ title, description }, index) => (
            <li key={title}>
              <span className="rj-step-index" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function WorkIndex() {
  const featuredSlugs = new Set(featured.map(({ slug }) => slug));
  const rest = CASE_STUDIES.filter(({ slug }) => !featuredSlugs.has(slug));

  return (
    <section id="site-portfolio" className="rj-work rj-wrap" aria-labelledby="rj-work-title">
      <Anchor id="projects-section" />
      <div className="rj-index-head">
        <div>
          <p className="rj-kicker">Workflow portfolio</p>
          <h2 id="rj-work-title">Built to run.</h2>
        </div>
        <p>Explore working demos, what each one handles, and the source code behind it.</p>
      </div>
      <ul className="rj-work-index">
        {featured.map(({ slug, name, image, summary }) => {
          const study = CASE_STUDIES.find((item) => item.slug === slug);
          if (!study) return null;
          return (
            <li key={slug}>
              <a className="rj-work-row" href={study.repoUrl}>
                <span className={`rj-work-image rj-image-${image}`} aria-hidden="true" />
                <span className="rj-work-copy">
                  <span className="rj-kicker">{study.category}</span>
                  <strong>{name}</strong>
                  <span>{summary}</span>
                </span>
                <span className="rj-work-link">View source <span aria-hidden="true">↗</span></span>
              </a>
            </li>
          );
        })}
      </ul>
      <details className="rj-other-work">
        <summary>More workflow builds</summary>
        <ul>
          {rest.map(({ slug, title, repoUrl, category }) => (
            <li key={slug}><a href={repoUrl}>{title}</a><span>{category}</span></li>
          ))}
        </ul>
      </details>
    </section>
  );
}

function Founder() {
  return (
    <section id="site-about" className="rj-founder rj-wrap" aria-labelledby="rj-founder-title">
      <Anchor id="about-section" />
      <Anchor id="team-section" />
      <Anchor id="values-section" />
      <p className="rj-kicker">About Raijuu</p>
      <div>
        <h2 id="rj-founder-title">Your process comes first.</h2>
        <p>I’m <a href="https://ramonvallejera.com/">Ramon Vallejera Jr.</a>, an AI automation engineer with a finance background. I start by mapping how work moves through your business and where people need to step in.</p>
      </div>
    </section>
  );
}

function Reference({ plans }: Pick<LandingProps, "plans">) {
  return (
    <section className="rj-reference rj-wrap" id="site-faq" aria-labelledby="rj-faq-title">
      <Anchor id="faq-section" />
      <div>
        <h2 id="rj-faq-title">Questions</h2>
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
    </section>
  );
}

export default function LandingPage({ demoHref, portalHref, auditWebhook, plans }: LandingProps) {
  return (
    <div className="rj" id="agency-top">
      <a className="rj-skip" href="#agency-main">Skip to content</a>
      <header className="rj-header" aria-label="Raijuu">
        <a className="rj-brand" href="#agency-top" aria-label="Raijuu AI home"><span className="rj-mark" aria-hidden="true" />raijuu<span>AI</span></a>
        <nav aria-label="Main navigation">
          <a href="#site-systems">Workflow</a>
          <a href="#site-portfolio">Work</a>
          <a href="#site-about">Studio</a>
        </nav>
        <a className="rj-header-action" href="#site-book">Contact <span aria-hidden="true">↗</span></a>
      </header>
      <main id="agency-main" tabIndex={-1}>
        <Flight demoHref={demoHref} />
        <div className="rj-content">
          <WorkIndex />
          <Founder />
          <AuditTools demoHref={demoHref} auditWebhook={auditWebhook} />
          <Reference plans={plans} />
        </div>
      </main>
      <footer className="rj-footer">
        <div className="rj-wrap rj-footer-inner">
          <span>Raijuu AI · Philippines</span>
          {portalHref && <a href={portalHref}>Client portal</a>}
          <a href="#agency-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}
