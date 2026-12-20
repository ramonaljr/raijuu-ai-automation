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
  { slug: "ai-invoice-processing-approval", name: "Match and approve invoices", image: "invoice", summary: "A construction finance workflow that checks the details before a bill is posted.", steps: ["Invoice arrives by email", "A person approves in Slack", "Approved bill is added to QuickBooks"] },
  { slug: "solar-lead-scoring-follow-up", name: "Route new leads", image: "lead", summary: "A sales workflow that gives each enquiry a route to the right person.", steps: ["Website enquiry is checked for duplicates", "Rules score and assign the lead", "Manager is alerted if follow-up is overdue"] },
  { slug: "ai-customer-support-agent", name: "Triage customer requests", image: "support", summary: "A WhatsApp support workflow grounded in store policies and records.", steps: ["Customer sends a WhatsApp message", "Refunds and unusual cases go to a person", "The conversation is logged for the team"] },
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
      <section className="rj-hero rj-wrap" id="site-reel" aria-labelledby="rj-hero-title">
        <div className="rj-hero-copy">
          <p className="rj-hero-label">AI workflow automation</p>
          <h1 id="rj-hero-title">Automate the work<br /> <em>you repeat.</em></h1>
          <p className="rj-hero-description">Connect your existing tools to handle invoices, leads, and support requests, with people in charge of decisions.</p>
          <div className="rj-actions">
            <a className="rj-button rj-button-primary" href="#site-book">Request a workflow audit</a>
            <a className="rj-text-link" href="#site-portfolio">See sample builds</a>
          </div>
        </div>
        <Film videoSrc={filmUrl} trackId="rj-film-track" />
      </section>
      <div className="rj-bridge rj-wrap" aria-hidden="true">
        <span>Capture · Review · Complete</span><span className="rj-bridge-line" />
      </div>
      <section className="rj-workflow rj-wrap" id="site-systems" aria-labelledby="rj-workflow-title">
        <Anchor id="site-process" />
        <Anchor id="service-section" />
        <Anchor id="process-section" />
        <Anchor id="integrations-section" />
        <div className="rj-workflow-copy">
          <p className="rj-hero-label">How it works</p>
          <h2 id="rj-workflow-title">From request<br />to resolution.</h2>
          <p>Automate the handoffs across finance, sales, support, and operations, with a human review step whenever it matters.</p>
          <a className="rj-button rj-button-dark" href={demoHref ?? "#site-portfolio"}>{demoHref ? "Try the workflow demo" : "Explore workflow examples"}</a>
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
        <h2 id="rj-work-title">Workflow examples</h2>
        <p>Demonstration builds using sample data. Each shows what starts the workflow, where people step in, and what happens next.</p>
      </div>
      <ul className="rj-work-index">
        {featured.map(({ slug, name, image, summary, steps }) => {
          const study = CASE_STUDIES.find((item) => item.slug === slug);
          if (!study) return null;
          return (
            <li key={slug}>
              <article className="rj-work-row">
                <span className={`rj-work-image rj-image-${image}`} aria-hidden="true" />
                <div className="rj-work-copy">
                  <span className="rj-work-category">{study.category}</span>
                  <h3>{name}</h3>
                  <p>{summary}</p>
                  <ol className="rj-work-facts">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
                  <a className="rj-work-link" href={study.repoUrl} aria-label={`View source code for ${name.toLowerCase()} on GitHub`}>View source code <span aria-hidden="true">↗</span></a>
                </div>
              </article>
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
      <h2 id="rj-founder-title">Meet Ramon.</h2>
      <p>I’m <a href="https://ramonvallejera.com/">Ramon Vallejera Jr.</a>, an AI automation engineer with a finance background. I start by mapping how work moves through your business and where people need to step in.</p>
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
