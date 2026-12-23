import { Check } from 'lucide-react';
import type { Fix } from '@/lib/site/automation-solutions';
import { cn } from './ui';

const rowCls = 'grid gap-x-10 gap-y-2.5 sm:grid-cols-2';

/** Each problem beside what the workflow does about it. Stacks in pairs on phones. */
export function SolutionList({ fixes, className }: { fixes: readonly Fix[]; className?: string }) {
  return (
    <div className={className}>
      <div aria-hidden className={cn(rowCls, 'hidden pb-3 text-[13px] text-dim sm:grid')}>
        <p>When it is done by hand</p>
        <p className="pl-[30px]">What the workflow does</p>
      </div>
      <ul data-reveal="stagger" className="border-b border-fg/14">
        {fixes.map((f) => (
          <li key={f.name} className={cn(rowCls, 'border-t border-fg/14 py-4')}>
            <div>
              <p className="text-[15px] font-semibold leading-snug text-fg">{f.name}</p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-dim">{f.problem}</p>
            </div>
            <p className="flex gap-2.5 text-[15px] leading-relaxed text-fg">
              <span
                aria-hidden
                className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#FFD60A] text-[#0b0d10]"
              >
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span>
                <span className="sr-only">What the workflow does: </span>
                {f.fix}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
