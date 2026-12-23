'use client';

import type { LucideIcon } from 'lucide-react';
import { cn } from './ui';

export function RailArrow({
  label,
  icon: Icon,
  disabled,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'grid size-11 cursor-pointer place-items-center rounded-full border border-fg/18 bg-panel text-fg transition-colors hover:border-[#FFD60A] hover:bg-[#FFD60A] hover:text-[#0b0d10] disabled:pointer-events-none disabled:opacity-35',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
      )}
    >
      <Icon aria-hidden className="size-[18px]" />
    </button>
  );
}
