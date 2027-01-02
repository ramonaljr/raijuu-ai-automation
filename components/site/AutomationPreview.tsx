import { AI_AUTOMATION, AUTOMATION_LEVELS, AUTOMATION_VS_PACKAGE, peso } from '@/lib/site/pricing';
import { GLASS } from './GlassStage';
import { SpotlightCard } from './SubpageMotion';
import { Btn, cn } from './ui';

/** One wide glass pane with the AI Automation levels in short. Sits under the packages on the home page. */
export function AutomationPreview() {
  return (
    <div data-reveal="" className="mt-4 lg:mt-9">
      <SpotlightCard className={cn(GLASS, 'border-white/25 px-6 pt-8 pb-4 lg:pb-8')}>
        <div className="relative z-10">
          <h3 className="font-label text-[12px] uppercase tracking-[0.12em] text-fg">{AI_AUTOMATION.name}</h3>
          <p className="font-display mt-3 max-w-2xl text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-fg">
            {AUTOMATION_VS_PACKAGE.title}
          </p>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-fg/90">{AUTOMATION_VS_PACKAGE.text}</p>

          <ul className="mt-7 grid divide-y divide-white/20 border-t border-white/20 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {AUTOMATION_LEVELS.map((level) => (
              <li key={level.name} className="py-5 lg:px-6 lg:pt-6 lg:pb-0 lg:first:pl-0 lg:last:pr-0">
                <h4 className="text-[15px] font-medium text-fg">{level.name}</h4>
                <p className="mt-1.5 flex items-baseline gap-2">
                  {level.from ? <span className="text-sm text-fg/75">From</span> : null}
                  <span className="font-display whitespace-nowrap text-3xl font-semibold tabular-nums tracking-[-0.04em] text-fg">
                    {peso(level.setup)}
                  </span>
                  <span className="text-sm text-fg/75">setup</span>
                </p>
                <p className="mt-1 text-sm font-medium text-fg">
                  Plus {peso(level.monthly)} a month{level.monthlyAndUp ? ' and up' : ''}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-balance text-fg/90">
                  <span className="text-fg/75">Example: </span>
                  {level.short}
                </p>
              </li>
            ))}
          </ul>

          <div className="-mx-2 mt-3 lg:mx-0 lg:mt-8">
            <Btn
              href="/pricing#automation"
              variant="outline"
              className="w-full justify-between bg-black/35! lg:w-auto"
            >
              Compare the three levels
            </Btn>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
