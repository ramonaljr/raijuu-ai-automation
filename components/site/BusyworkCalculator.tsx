'use client';

import { useId, useState, type CSSProperties } from 'react';
import { Btn, Container, Heading, Label, cn } from './ui';

const TEAMS = [1, 3, 5, 10, 20] as const;
const WEEKS_A_YEAR = 48;
const HOURS_A_WEEK = 40;

/**
 * The visitor's own numbers, multiplied out. It shows time spent, and makes no
 * promise about how much of it automation would remove.
 */
export function BusyworkCalculator() {
  const id = useId();
  const [team, setTeam] = useState<number>(5);
  const [hours, setHours] = useState(6);

  const perYear = team * hours * WEEKS_A_YEAR;
  const weeks = Math.round(perYear / HOURS_A_WEEK);
  const share = hours / HOURS_A_WEEK;

  return (
    <section className="bg-canvas py-24" aria-labelledby="busywork-h">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Label>Do the maths</Label>
            <Heading id="busywork-h" lines={['How much of the week', 'is busywork?']} tone="text" enter="wipe" className="mt-5" />

            <fieldset data-reveal="" className="mt-10">
              <legend className="text-[15px] font-medium text-fg">People on your team</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {TEAMS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={team === n}
                    onClick={() => setTeam(n)}
                    className={cn(
                      'h-11 min-w-12 cursor-pointer rounded-full border px-4 text-[15px] font-medium tabular-nums transition-colors',
                      team === n ? 'border-volt bg-volt text-[#0b0d10]' : 'border-fg/20 text-fg hover:border-fg/50',
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </fieldset>

            <div data-reveal="" className="mt-8">
              <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-[15px] font-medium text-fg">
                Hours each person loses a week
                <span className="font-display text-[28px] font-semibold tracking-[-0.03em] tabular-nums">{hours}</span>
              </label>
              <input
                id={id}
                type="range"
                min={1}
                max={20}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="volt-range mt-3 w-full"
                style={{ '--fill': `${((hours - 1) / 19) * 100}%` } as CSSProperties}
              />
              <p className="mt-2 text-[14px] text-dim">Replying, chasing, booking, copying things between apps.</p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-fg/14 bg-panel p-7 sm:p-9">
            <div aria-live="polite">
              <p className="text-[15px] text-dim">Hours your team spends on it in a year</p>
              <p className="font-display mt-2 text-[clamp(4.2rem,11vw,8.5rem)] font-semibold leading-none tracking-[-0.055em] text-fg tabular-nums">
                {perYear.toLocaleString('en-US')}
              </p>
              <p className="mt-4 text-[17px] text-fg">
                That is <span className="hl-line font-semibold">{weeks === 1 ? '1 full work week' : `${weeks} full work weeks`}</span>{' '}
                of one person’s time.
              </p>
            </div>

            {/* One working week, 40 cells. The filled ones are busywork. */}
            <div className="mt-10">
              <div aria-hidden className="grid grid-cols-[repeat(20,1fr)] gap-1 sm:gap-1.5">
                {Array.from({ length: HOURS_A_WEEK }, (_, i) => (
                  <span
                    key={i}
                    className={cn('h-6 rounded-[4px] transition-colors duration-300', i < hours ? 'bg-volt' : 'bg-fg/12')}
                    style={{ transitionDelay: `${(i % 20) * 12}ms` }}
                  />
                ))}
              </div>
              <p className="mt-3 text-[14px] text-dim">
                {Math.round(share * 100)}% of each person&rsquo;s 40-hour week, over {WEEKS_A_YEAR} working weeks.
              </p>
            </div>

            <Btn href="/book" variant="volt" className="mt-8 self-start">
              See what we can take off it
            </Btn>
          </div>
        </div>
      </Container>
    </section>
  );
}
