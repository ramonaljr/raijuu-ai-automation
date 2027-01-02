'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  AI_AUTOMATION,
  AUTOMATION_LEVELS,
  COMPARE_GROUPS,
  LEVEL_COMPARE_GROUPS,
  PACKAGES,
  peso,
  type CompareRow,
  type CompareValue,
} from '@/lib/site/pricing';
import { GLASS, GlassStage } from './GlassStage';
import { cn } from './ui';

type Column = {
  id: string;
  name: string;
  /** Small word above the price, such as "from". */
  prefix?: string;
  price: string;
  note: string;
  cta: string;
  href: string;
  featured?: boolean;
};

const PACKAGE_COLUMNS: readonly Column[] = PACKAGES.map((plan) => ({
  id: plan.id,
  name: plan.name,
  price: peso(plan.price),
  note: 'setup',
  cta: plan.cta,
  href: `/book?plan=${plan.id}`,
  featured: plan.featured,
}));

const LEVEL_COLUMNS: readonly Column[] = AUTOMATION_LEVELS.map((level) => ({
  id: level.name,
  name: level.name,
  prefix: level.from ? 'from' : undefined,
  price: peso(level.setup),
  note: level.setupTo ? `to ${peso(level.setupTo)} setup` : 'setup',
  cta: 'Ask for a quote',
  href: `/book?plan=${AI_AUTOMATION.id}`,
}));

const differs = (values: readonly CompareValue[]) => values.some((v) => v !== values[0]);

/** Background that runs down the recommended column. */
const FEATURED_CELL = 'border-x border-white/20 bg-white/[0.08]';

function Value({ value, featured }: { value: CompareValue; featured?: boolean }) {
  if (value === true) {
    return (
      <span
        className={cn(
          'inline-grid size-5 place-items-center rounded-full align-middle',
          featured ? 'bg-volt text-[#0b0d10]' : 'border border-white/20 bg-white/10 text-fg',
        )}
      >
        <Check aria-hidden className="size-3" strokeWidth={3} />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="text-fg/60">
        <span aria-hidden>–</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className={featured ? 'font-semibold text-fg' : 'text-fg/85'}>{value}</span>;
}

/** The three packages row by row. */
export function PlanCompare() {
  return (
    <CompareTable
      title="Compare plans"
      caption="Comparison of the three Raijuu packages"
      columns={PACKAGE_COLUMNS}
      rowGroups={COMPARE_GROUPS}
    />
  );
}

/** Simple, Standard and Complex automation row by row. */
export function LevelCompare() {
  return (
    <CompareTable
      title="Compare levels"
      caption="Comparison of the three AI Automation levels"
      columns={LEVEL_COLUMNS}
      rowGroups={LEVEL_COMPARE_GROUPS}
    />
  );
}

/** Side by side columns, with a switch that hides what they all share. */
function CompareTable({
  title,
  caption,
  columns,
  rowGroups,
}: {
  title: string;
  caption: string;
  columns: readonly Column[];
  rowGroups: readonly { name: string; rows: readonly CompareRow[] }[];
}) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const total = rowGroups.reduce((n, group) => n + group.rows.length, 0);
  const groups = rowGroups.map((group) => ({
    ...group,
    rows: onlyDifferences ? group.rows.filter((row) => differs(row.values)) : group.rows,
  })).filter((group) => group.rows.length > 0);
  const shown = groups.reduce((n, group) => n + group.rows.length, 0);

  return (
    <GlassStage className="mt-10 px-2 sm:px-6">
      <div className={cn(GLASS, 'mx-auto max-w-4xl overflow-hidden border-white/25')}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 px-3 py-4 sm:px-5">
          <p className="text-sm font-semibold">{title}</p>
          <button
            type="button"
            role="switch"
            aria-checked={onlyDifferences}
            onClick={() => setOnlyDifferences((on) => !on)}
            className="flex cursor-pointer items-center gap-3 text-[13px] text-fg/75 hover:text-fg"
          >
            Show differences only
            <span
              aria-hidden
              className={cn(
                'flex h-5 w-9 items-center rounded-full border p-0.5 transition-colors',
                onlyDifferences ? 'border-volt bg-volt' : 'border-white/30 bg-white/10',
              )}
            >
              <span
                className={cn(
                  'size-3.5 rounded-full transition-transform',
                  onlyDifferences ? 'translate-x-4 bg-[#0b0d10]' : 'bg-fg/75',
                )}
              />
            </span>
          </button>
        </div>

        <table className="w-full table-fixed border-collapse text-[12px] sm:text-[13px]">
          <caption className="sr-only">{caption}</caption>
          <colgroup>
            <col className="w-[34%] sm:w-[37%]" />
            <col />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <td className="px-3 pb-4 align-bottom sm:px-5">
                <span className="font-label text-[10.5px] uppercase tracking-[0.09em] text-fg/70">
                  {shown} of {total} rows
                </span>
              </td>
              {columns.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={cn(
                    'h-px px-1 py-0 text-left align-bottom font-normal sm:px-2',
                    plan.featured && cn(FEATURED_CELL, 'shadow-[inset_0_2px_0_var(--color-volt)]'),
                  )}
                >
                  <div className={cn('flex h-full flex-col py-3', columns.some((c) => c.prefix) ? 'justify-start' : 'justify-end')}>
                    {plan.featured ? (
                      <span className="font-label mb-1 text-[9px] uppercase tracking-[0.04em] text-volt sm:text-[10px] sm:tracking-[0.09em]">
                        Recommended
                      </span>
                    ) : null}
                    <span className="text-[12px] font-semibold leading-tight sm:text-sm">{plan.name}</span>
                    {columns.some((c) => c.prefix) ? (
                      <span className="mt-1 text-[11px] text-fg/75">{plan.prefix ?? '\u00a0'}</span>
                    ) : null}
                    <span className="font-display mt-1 text-[15px] font-semibold tabular-nums tracking-[-0.03em] sm:text-2xl">
                      {plan.price}
                    </span>
                    <span className="text-[11px] text-fg/75">{plan.note}</span>
                    <Link
                      href={plan.href}
                      className={cn(
                        'mt-2.5 flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border px-1.5 py-1.5 text-center text-[10.5px] font-medium leading-tight transition-colors sm:text-[12px]',
                        plan.featured
                          ? 'border-volt bg-volt text-[#0b0d10] hover:bg-volt/85'
                          : 'border-white/25 bg-black/35 hover:border-volt',
                      )}
                    >
                      {plan.cta}
                      <ArrowUpRight aria-hidden className="hidden size-3.5 shrink-0 sm:block" />
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.name}>
              <tr className="border-y border-white/15 bg-white/[0.07]">
                <th
                  scope="rowgroup"
                  className="font-label px-3 py-2 text-left text-[10px] font-medium uppercase tracking-[0.09em] text-fg/70 sm:px-5"
                >
                  {group.name}
                </th>
                {columns.map((plan) => (
                  <td key={plan.id} className={plan.featured ? FEATURED_CELL : undefined} />
                ))}
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-white/10">
                  <th scope="row" className="px-3 py-2.5 text-left font-medium leading-snug sm:px-5">
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td
                      key={columns[i].id}
                      className={cn('px-1 py-2.5 text-center leading-snug', columns[i].featured && FEATURED_CELL)}
                    >
                      <Value value={value} featured={columns[i].featured} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </GlassStage>
  );
}
