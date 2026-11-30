import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import SystemGraphic from './SystemGraphic';
import CaseStudyGallery from './CaseStudyGallery';
import { SystemsGallery, DeliveryJourney, EngagementEntrances } from './CinematicSections';

const CURRENT_YEAR = new Date().getFullYear();

const FAQS = [
  ['Where should we start?', 'Start with one frequent, measurable bottleneck. In the workflow audit, we map your current process, identify the handoffs, and agree on what a useful first build would look like.'],
  ['Can you work with our existing tools?', 'We start with your current stack and check the available APIs, webhooks, permissions, and data access before recommending an approach. You do not need to replace everything to automate one process.'],
  ['Who owns the workflows and code?', 'The intended handover includes workflows, code, configuration notes, and recovery instructions in your own accounts. The exact deliverables and access arrangements are agreed in the project scope.'],
  ['How do you handle sensitive data?', 'We agree on data access, retention, and review requirements before a build. Hosting and model choices depend on those requirements; human approval can be kept around sensitive actions.'],
  ['What happens after launch?', 'We document the workflow, make failures visible, and walk your team through operating it. Ongoing support and monitoring can be scoped separately around your needs.'],
];

function Mark({ small = false }: { small?: boolean }) {
  return <svg className={small ? 'brand-mark small' : 'brand-mark'} viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="17" stroke="currentColor" strokeOpacity=".5" /><circle cx="20" cy="20" r="4" fill="currentColor" /></svg>;
}

export default function Agency({ onCinema }: { onCinema: () => void }) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [team, setTeam] = useState(8);
  const [hours, setHours] = useState(5);
  const [cost, setCost] = useState(30);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const webhook = import.meta.env.VITE_AUDIT_WEBHOOK_URL?.trim();
  const hoursSaved = team * hours * 0.65;
  const savings = Math.round(hoursSaved * cost * 50);
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set<Animation>();
    const stopEntrances = () => {
      animations.forEach(animation => animation.cancel());
      animations.clear();
    };

    const backgroundObserver = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('motion-in-view', entry.isIntersecting);
    });
    const sections = Array.from(page.querySelectorAll<HTMLElement>('main > section, .agency-footer'));
    sections.forEach(section => backgroundObserver.observe(section));

    // Measure both edges so tall sections settle while their middle is visible.
    let scrollFrame = 0;
    const updateSectionMotion = () => {
      scrollFrame = 0;
      if (preference.matches || document.hidden || page.closest('[hidden]')) return;
      const viewport = window.innerHeight;
      const ramp = Math.min(viewport * 0.32, 280);
      const states = sections.map(section => {
        const bounds = section.getBoundingClientRect();
        const distance = Math.max(1, Math.min(ramp, bounds.height));
        const enter = Math.max(0, Math.min(1, (viewport - bounds.top) / distance));
        const leave = Math.max(0, Math.min(1, bounds.bottom / distance));
        return {
          section,
          visibility: Math.min(enter, leave).toFixed(3),
          shift: `${((1 - enter) * 46 - (1 - leave) * 34).toFixed(1)}px`,
        };
      });
      states.forEach(({ section, visibility, shift }) => {
        if (section.style.getPropertyValue('--section-visibility') === visibility
          && section.style.getPropertyValue('--section-shift') === shift) return;
        section.style.setProperty('--section-visibility', visibility);
        section.style.setProperty('--section-shift', shift);
      });
      page.classList.add('section-motion-ready');
    };
    const scheduleSectionMotion = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateSectionMotion);
    };
    const syncSectionMotion = () => {
      if (preference.matches) {
        page.classList.remove('section-motion-ready');
        sections.forEach(section => {
          section.style.removeProperty('--section-visibility');
          section.style.removeProperty('--section-shift');
        });
      } else {
        scheduleSectionMotion();
      }
    };
    window.addEventListener('scroll', scheduleSectionMotion, { passive: true });
    window.addEventListener('resize', scheduleSectionMotion);
    preference.addEventListener('change', syncSectionMotion);
    const sectionResizeObserver = new ResizeObserver(scheduleSectionMotion);
    sections.forEach(section => sectionResizeObserver.observe(section));
    syncSectionMotion();

    const entrances = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const group = entry.target;
        entrances.unobserve(group);
        if (preference.matches || document.hidden) continue;

        group.querySelectorAll<HTMLElement>('[data-agency-beat]').forEach((part, index) => {
          const isLight = part.dataset.agencyBeat === 'light';
          const animation = part.animate(isLight ? [
            { transform: 'translateX(-12%)', opacity: 0 },
            { opacity: 0.7, offset: 0.48 },
            { transform: 'translateX(12%)', opacity: 0 },
          ] : [
            { transform: 'translateY(12px)', opacity: 0.72 },
            { transform: 'translateY(0)', opacity: 1 },
          ], {
            duration: isLight ? 960 : 460,
            delay: isLight ? 0 : index * 65,
            easing: 'cubic-bezier(.22,1,.36,1)',
          });
          animations.add(animation);
          const forget = () => animations.delete(animation);
          animation.onfinish = forget;
          animation.oncancel = forget;
        });
      }
    }, { rootMargin: '0px 0px -8% 0px' });

    page.querySelectorAll('[data-agency-entrance]').forEach(group => entrances.observe(group));
    const syncVisibility = () => {
      page.classList.toggle('motion-paused', document.hidden);
      if (document.hidden || page.closest('[hidden]')) stopEntrances();
      else scheduleSectionMotion();
    };
    preference.addEventListener('change', stopEntrances);
    document.addEventListener('visibilitychange', syncVisibility);
    document.addEventListener('cinema-visibility', stopEntrances);
    document.addEventListener('cinema-visibility', scheduleSectionMotion);
    syncVisibility();
    return () => {
      entrances.disconnect();
      backgroundObserver.disconnect();
      sectionResizeObserver.disconnect();
      window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll', scheduleSectionMotion);
      window.removeEventListener('resize', scheduleSectionMotion);
      preference.removeEventListener('change', syncSectionMotion);
      page.classList.remove('section-motion-ready');
      sections.forEach(section => {
        section.style.removeProperty('--section-visibility');
        section.style.removeProperty('--section-shift');
      });
      preference.removeEventListener('change', stopEntrances);
      document.removeEventListener('visibilitychange', syncVisibility);
      document.removeEventListener('cinema-visibility', stopEntrances);
      document.removeEventListener('cinema-visibility', scheduleSectionMotion);
      stopEntrances();
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (formState === 'sending') return;
    if (!webhook) {
      setError('Online requests are unavailable. Please email Ramon using the link below.');
      setFormState('error');
      return;
    }
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (!String(values.name).trim()) {
      setError('Please enter your name.');
      return;
    }
    if (values.website) return;
    setFormState('sending');
    setError('');
    try {
      const response = await fetch(webhook, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, name: String(values.name).trim(), email: String(values.email).trim(), estimatedAnnualSavings: savings, bottleneck: 'Workflow audit', source: 'raijuu-landing' }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Delivery failed');
      setFormState('success');
      form.reset();
    } catch {
      setError('Your request could not be delivered. Please try again or email Ramon directly.');
      setFormState('error');
    }
  }

  return (
    <div className="agency-page" ref={pageRef}>
      <a className="skip-link" href="#agency-main">Skip to content</a>
      <header className="agency-nav">
        <a className="agency-brand" href="#agency-top" aria-label="Raijuu home"><Mark /><span>raijuu<span className="brand-sub">AI AUTOMATION</span></span></a>
        <button className="mobile-toggle" type="button" aria-expanded={menuOpen} aria-controls="agency-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close menu' : 'Menu'}<span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
        <nav id="agency-navigation" className={menuOpen ? 'agency-navigation is-open' : 'agency-navigation'} aria-label="Main navigation" onClick={() => setMenuOpen(false)} onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus(); } }}>
          <a href="#site-systems">What we build</a><a href="#site-portfolio">Selected work</a><a href="#site-process">Our approach</a>
          <button className="nav-cinema" type="button" onClick={onCinema}><span className="play-icon" aria-hidden="true">▷</span> The cinema</button>
          <a className="button button-small" href="#site-book">Let’s talk</a>
        </nav>
      </header>

      <main id="agency-main" tabIndex={-1}>
        <section className="agency-hero" id="agency-top" data-agency-entrance>
          <div className="hero-art" aria-hidden="true">
            <img src="assets/hall/plate.webp" alt="" width="2688" height="1512" fetchPriority="high" />
            <div className="hero-art-light" data-agency-beat="light" />
          </div>
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow" data-agency-beat><span className="eyebrow-line" /> Independent AI automation studio</p>
            <h1><span className="hero-title-line" data-agency-beat>The architecture</span>{' '}<span className="hero-title-line" data-agency-beat>of <em>better work.</em></span></h1>
            <p className="hero-description" data-agency-beat>We build AI workflows that connect your tools and take repetitive work off your team’s plate, with a person in the loop where decisions matter.</p>
            <div className="hero-actions"><a className="button hero-primary" href="#site-book">Request a workflow audit</a><a className="text-link" href="#site-systems">Explore what we build</a></div>
            <div className="hero-signature"><span className="signature-rule" /> Built around your business. Owned by you.</div>
          </div>
          <button className="cinema-invite" type="button" onClick={onCinema}><span className="cinema-play" aria-hidden="true">▷</span><span><span className="eyebrow">A different perspective</span><strong>Step into the cinema</strong><span className="cinema-invite-meta">An interactive 3D journey through change</span></span></button>
          <div className="hero-bottom"><span>Systems with intention.</span><span>Philippines · Working worldwide</span><a href="#site-systems">Discover the studio</a></div>
        </section>

        <section className="studio-interlude" aria-label="From complexity to clarity">
          <div className="interlude-gallery" data-agency-entrance>
            {['01', '05', '09', '13'].map((frame, index) => (
              <figure className="interlude-frame" key={frame}>
                <div className="interlude-art" data-agency-beat>
                  <img src={`assets/frames/${frame}.webp`} alt="" loading="lazy" width="450" height="650" />
                </div>
                <figcaption>{['The work', 'The friction', 'The shift', 'The possibility'][index]}</figcaption>
              </figure>
            ))}
          </div>
          <p className="studio-manifesto">The best systems don’t add more to your day.<br />They give you <em>something back.</em><span>Less chasing. Fewer handoffs. More room for the work you care about.</span></p>
        </section>

        <section className="stack-strip" aria-label="Technology we work with"><span>Good systems.<br /><strong>Familiar tools.</strong></span><div>{['n8n', 'OpenAI', 'Claude', 'Make', 'Postgres', 'Supabase'].map(tool => <span key={tool}>{tool}</span>)}</div></section>

        <SystemsGallery />

        <section className="section section-applications" id="site-portfolio"><CaseStudyGallery /></section>

        <section className="cinema-feature" aria-labelledby="cinema-heading"><img src="assets/hall/painting.webp" alt="A classical painting of an empire at its height" loading="lazy" width="1200" height="700" /><div className="cinema-feature-copy"><p className="eyebrow">The Raijuu cinema</p><h2 id="cinema-heading">Every system<br />has a <em>turning point.</em></h2><p>Architecture. Friction. Autonomy. Explore the story behind the studio in an immersive, scroll-driven 3D experience.</p><button className="button button-light" type="button" onClick={onCinema}>Enter the 3D cinema <span aria-hidden="true">▷</span></button><span className="cinema-note">Sound optional · Best explored at your own pace</span></div></section>

        <DeliveryJourney />

        <EngagementEntrances />

        <section className="section calculator-section" id="site-roi"><div><p className="eyebrow">A useful starting point</p><h2>What could your<br />team <em>get back?</em></h2><p className="section-intro">Explore the value of time spent on repetitive work. A starting conversation, not a promise.</p><div className="range-fields">{[
          { label: 'People on your team', value: team, max: 50, min: 1, unit: 'people', set: setTeam },
          { label: 'Repetitive work per person', value: hours, max: 30, min: 1, unit: 'hours / week', set: setHours },
          { label: 'Hourly time value (USD)', value: cost, max: 200, min: 10, unit: 'USD / hour', set: setCost },
        ].map(({ label, value, max, min, unit, set }) => <label key={label} className="range-field"><span>{label}<strong>{value} <small>{unit}</small></strong></span><input type="range" min={min} max={max} value={value} onChange={e => set(Number(e.target.value))} /></label>)}</div></div><div className="calculator-result"><div className="value-orbit" aria-hidden="true"><span /><span /><span /></div><Mark /><span className="eyebrow">Potential annual time value</span><output aria-live="polite">{money.format(savings)}</output><p>About <strong>{Math.round(hoursSaved)} hours each week</strong> for work that needs your people.</p><div className="calculator-assumptions">Illustrative estimate: 65% of repetitive hours recovered over 50 working weeks. Excludes implementation, tools, and ongoing costs. Time value is not guaranteed cash savings.</div><a className="button" href="#site-book">Explore your opportunity</a></div></section>

        <section className="section founder-section" id="site-about"><figure className="founder-portrait"><img src="assets/portraits/ramon-roman-general.jpg" alt="Ramon Vallejera Jr in a Roman-inspired oil portrait with bronze armor and a laurel wreath" loading="lazy" width="1024" height="1536" /><figcaption>Ramon Vallejera Jr · Founder &amp; Engineer</figcaption></figure><div><p className="eyebrow">The person behind the systems</p><h2>Hi, I’m <em>Ramon.</em></h2><p className="founder-role">Ramon Vallejera Jr · AI Automation Engineer</p><p>I build around a simple principle: understand the work before automating it. Keep calculations exact, use AI for the messy inputs, and make the system easy to understand when something needs attention.</p><div className="founder-links"><a className="text-link" href="https://ramonvallejera.com/" target="_blank" rel="noreferrer">Explore my portfolio</a><span>Philippines · Remote worldwide</span></div></div></section>

        <section className="section faq-section" id="site-faq"><div><p className="eyebrow">Before we begin</p><h2>Good questions.<br /><em>Clear answers.</em></h2><SystemGraphic variant="orbit" /></div><div className="faq-list">{FAQS.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>

        <section className="section booking-section" id="site-book" tabIndex={-1}><div className="booking-art" aria-hidden="true"><img src="assets/frames/10.webp" alt="" loading="lazy" /></div><div><p className="eyebrow">Let’s make room for better work</p><h2>Bring the bottleneck.<br />We’ll bring<br /><em>a fresh perspective.</em></h2><p className="section-intro">Tell us what takes too much time. We’ll start with a focused workflow conversation and see where automation can help.</p><a className="booking-email" href="mailto:ramonvallejerajr@gmail.com">ramonvallejerajr@gmail.com</a><p className="booking-note">A direct conversation with the engineer building your system.</p></div><div className="booking-panel"><h3>Start a conversation</h3><p>Share a little about your workflow.</p>{!webhook ? <div className="email-fallback"><span className="contact-symbol" aria-hidden="true">✉</span><h4>Let’s start with an email.</h4><p>Tell Ramon about your business, the tools you use, and the task you would love to stop doing manually.</p><a className="button" href="mailto:ramonvallejerajr@gmail.com?subject=Let%E2%80%99s%20talk%20about%20automation">Email Ramon</a><span>Your workflow, your questions, a direct reply.</span></div> : formState === 'success' ? <div className="form-success" role="status"><h4>Your request was delivered.</h4><p>Thanks for sharing your workflow. Ramon will review your request and follow up by email.</p><button type="button" className="text-link" onClick={() => setFormState('idle')}>Send another request</button></div> : <form onSubmit={submit}><div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label><label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label></div><label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={200} /></label><label>What would you like to simplify?<textarea name="notes" required rows={4} maxLength={3000} placeholder="Our tools, our process, and where things get stuck…" /></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label><p className="form-privacy">We use these details to respond to your enquiry. Please leave out passwords, credentials, or sensitive customer information.</p>{error && <p role="alert" className="form-error">{error}</p>}<button className="button" type="submit" disabled={formState === 'sending'}>{formState === 'sending' ? 'Sending your request…' : 'Request a conversation'}</button><a className="form-email" href="mailto:ramonvallejerajr@gmail.com">Prefer email? Contact Ramon directly.</a></form>}</div></section>
      </main>
      <footer className="agency-footer"><div className="footer-top"><a className="agency-brand" href="#agency-top"><Mark /><span>raijuu<span className="brand-sub">AI AUTOMATION</span></span></a><p>Less friction. More possibility.</p><a href="#agency-top">Back to top</a></div><div className="footer-bottom"><span>© {CURRENT_YEAR} Raijuu. Thoughtfully engineered.</span><button type="button" onClick={onCinema}>Visit the 3D cinema</button><a href="https://ramonvallejera.com/" target="_blank" rel="noreferrer">ramonvallejera.com</a></div></footer>
    </div>
  );
}
