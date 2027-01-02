'use client';

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AppWindow, Bot, Workflow, type LucideIcon } from 'lucide-react';
import { SHOWCASE_BUILDS } from '@/lib/site/automations';
import { SAMPLE_WEBSITES } from '@/lib/site/demos';
import { AgentSystemShowcase } from './AgentSystemShowcase';
import { AutomationShowcase } from './AutomationShowcase';
import { DemoShowcase } from './DemoShowcase';
import { Btn, Container, Heading, Label, cn } from './ui';

/** The closest to everyday Philippine businesses, shown before the rest. */
const FIRST_DEMOS = ['dental', 'restaurant', 'hotel', 'real-estate'];

type Example = {
  id: string;
  label: string;
  count: string;
  icon: LucideIcon;
  intro: string;
  link: { href: string; label: string };
  panel: ReactNode;
};

const EXAMPLES: readonly Example[] = [
  {
    id: 'websites',
    label: 'Website + Funnel + CRM',
    count: `${SAMPLE_WEBSITES.length} sample sites`,
    icon: AppWindow,
    intro:
      'The businesses are made up, but the sites work, so you can click around before we build yours. Each one comes as a basic site, a premium site, a funnel, and a CRM.',
    link: { href: '/demos', label: 'Browse by industry' },
    panel: <DemoShowcase variant="service" first={FIRST_DEMOS} defaultView="rail" />,
  },
  {
    id: 'automations',
    label: 'AI Automation',
    count: `${SHOWCASE_BUILDS.length} working automations`,
    icon: Workflow,
    intro:
      'Each one takes a repeat task off your hands. Open one to see the problem, how it is fixed, and a test run with sample data.',
    link: { href: '/work', label: 'Open all work' },
    panel: <AutomationShowcase slideOnScroll={false} />,
  },
  {
    id: 'ai-teams',
    label: 'Multi-AI Agentic Workflow System',
    count: '3 sample AI teams',
    icon: Bot,
    intro:
      'Several AI helpers working together across a whole business. Pick a sample company to see its AI team at work.',
    link: { href: '/work', label: 'Open all work' },
    panel: <AgentSystemShowcase variant="home" />,
  },
];

/** Every example on the homepage, in one section with one selector. */
export function ExamplesSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = EXAMPLES.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="examples" className="border-t border-fg/14 bg-canvas py-20 sm:py-24" aria-labelledby="examples-h">
      <Container>
        <Label>Examples</Label>
        <Heading id="examples-h" lines={['See what', 'you can get.']} className="mt-5" />

        <div role="tablist" aria-label="Choose what to see" className="mt-9 grid gap-2.5 md:grid-cols-3 md:gap-4">
          {EXAMPLES.map((example, i) => {
            const selected = i === active;
            const Icon = example.icon;
            return (
              <button
                key={example.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-${example.id}-tab`}
                aria-selected={selected}
                aria-controls={`${uid}-${example.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(event) => onKeyDown(event, i)}
                className={cn(
                  'flex cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-5 md:py-4',
                  selected
                    ? 'border-[#FFD60A] bg-[#FFD60A] text-[#0b0d10]'
                    : 'border-fg/14 bg-panel text-fg hover:border-fg/35',
                )}
              >
                <span
                  className={cn(
                    'grid size-10 shrink-0 place-items-center rounded-xl',
                    selected ? 'bg-[#0b0d10] text-[#FFD60A]' : 'border border-fg/14 bg-raised text-accent',
                  )}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15.5px] font-semibold leading-snug tracking-[-0.01em]">{example.label}</span>
                  <span className={cn('mt-0.5 block text-[13px]', selected ? 'text-[#0b0d10]/75' : 'text-dim')}>
                    {example.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* All three stay in the page, so search engines and the browser's own search can read them. */}
        {EXAMPLES.map((example, i) => (
          <div
            key={example.id}
            role="tabpanel"
            id={`${uid}-${example.id}`}
            aria-labelledby={`${uid}-${example.id}-tab`}
            hidden={i !== active}
          >
            <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
              <p className="max-w-2xl text-dim">{example.intro}</p>
              <Btn href={example.link.href} variant="outline" className="shrink-0 self-start md:self-auto">
                {example.link.label}
              </Btn>
            </div>
            {example.panel}
          </div>
        ))}
      </Container>
    </section>
  );
}
