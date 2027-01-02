import { Check } from 'lucide-react';
import { AI_AUTOMATION, AUTOMATION_LEVELS, LEVEL_CHOICE, peso } from '@/lib/site/pricing';
import { GLASS, GlassStage } from './GlassStage';
import { SpotlightCard } from './SubpageMotion';
import { Btn, cn } from './ui';

const AMOUNT = 'font-display whitespace-nowrap text-4xl font-semibold tabular-nums tracking-[-0.04em] text-fg lg:text-[1.9rem] xl:text-4xl';

/** The three AI Automation levels, in the same frosted glass as the packages. */
export function AutomationLevels() {
  return (
    <GlassStage className="mt-8">
      <div data-reveal="stagger" className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        {AUTOMATION_LEVELS.map((level) => (
          <SpotlightCard key={level.name} className={cn(GLASS, 'flex flex-col border-white/25 px-6 pt-8 pb-4')}>
            <div className="relative z-10">
              <h3 className="font-label text-[12px] uppercase tracking-[0.12em] text-fg">{level.name}</h3>
              <p className="mt-3 text-sm text-fg/75">{level.from ? 'Setup from' : 'Setup'}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                <span className={AMOUNT}>{peso(level.setup)}</span>
                {level.setupTo ? (
                  <>
                    <span className="text-sm text-fg/75">to</span>
                    <span className={AMOUNT}>{peso(level.setupTo)}</span>
                  </>
                ) : null}
              </p>
              <p className="mt-2 text-sm font-medium text-fg">
                Plus {peso(level.monthly)} a month{level.monthlyAndUp ? ' and up' : ''}, per workflow
              </p>
              <p className="mt-5 border-t border-white/20 pt-5 text-[15px] font-medium text-fg">{level.text}</p>
              <ul className="mt-5 space-y-3 text-[15px] text-fg/90">
                {level.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10">
                      <Check className="size-3.5" />
                    </span>
                    <span className="pt-px">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-fg/75">
                <span className="font-medium text-fg">Example: </span>
                {level.example}
              </p>
            </div>
            <div className="relative z-10 -mx-2 mt-auto pt-8">
              <Btn
                href={`/book?plan=${AI_AUTOMATION.id}`}
                variant="outline"
                className="w-full justify-between bg-black/35!"
              >
                Ask for a quote
              </Btn>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div data-reveal="" className={cn(GLASS, 'mt-4 border-white/25 px-6 py-6 sm:px-8 lg:mt-5')}>
        <h3 className="font-display text-xl font-semibold text-fg">Standard or Complex?</h3>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-fg/90">{LEVEL_CHOICE.test}</p>
        <div className="mt-5 grid gap-6 border-t border-white/20 pt-5 md:grid-cols-2">
          {LEVEL_CHOICE.sides.map((side) => (
            <div key={side.name}>
              <h4 className="font-label text-[12px] uppercase tracking-[0.12em] text-fg">It is {side.name} when</h4>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-fg/90">
                {side.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-fg/75">
                <span className="font-medium text-fg">Same invoices: </span>
                {side.example}
              </p>
            </div>
          ))}
        </div>
      </div>
    </GlassStage>
  );
}
