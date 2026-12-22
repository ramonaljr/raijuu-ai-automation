import {
  Bot,
  Braces,
  ClipboardList,
  Clock,
  FileText,
  GitFork,
  Globe,
  MessageSquare,
  PenLine,
  Repeat,
  Search,
  TriangleAlert,
  Webhook,
  type LucideIcon,
} from 'lucide-react';
import type { Stage, StepIcon, StepKind } from '@/lib/site/automations';
import { TOOL_ICONS, isToolName, type ToolName } from '@/lib/site/tool-icons';
import { cn } from './ui';

const KIND_ICONS: Record<StepKind, LucideIcon> = {
  ai: Bot,
  alert: TriangleAlert,
  chat: MessageSquare,
  check: GitFork,
  code: Braces,
  edit: PenLine,
  file: FileText,
  form: ClipboardList,
  loop: Repeat,
  search: Search,
  time: Clock,
  web: Globe,
  webhook: Webhook,
};

/** A tool's logo, or a letter tile when it has none. Always sits beside its name. */
export function ToolLogo({ name, className = 'size-4' }: { name: ToolName; className?: string }) {
  const icon = TOOL_ICONS[name];
  if ('path' in icon) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={cn('shrink-0', className)}>
        <path fill={icon.color} d={icon.path} />
      </svg>
    );
  }
  return (
    <span
      aria-hidden
      style={{ backgroundColor: icon.color }}
      className={cn(
        'grid shrink-0 place-items-center rounded-[4px] text-[9px] font-bold leading-none text-white',
        className,
      )}
    >
      {icon.letter}
    </span>
  );
}

function StepMark({ icon }: { icon: StepIcon }) {
  if (isToolName(icon)) return <ToolLogo name={icon} className="mt-[3px] size-3.5" />;
  const Icon = KIND_ICONS[icon];
  return <Icon aria-hidden className="mt-[3px] size-3.5 shrink-0 text-dim" strokeWidth={2} />;
}

// Whole class names, so Tailwind can find them.
const COLUMNS: Record<number, string> = {
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
};

/** The build's stages in order, each with its real steps. */
export function StageMap({
  stages,
  compact,
  className,
}: {
  stages: readonly Stage[];
  /** Hides the steps on phones, where five full stages would be a very long scroll. */
  compact?: boolean;
  className?: string;
}) {
  return (
    <ol className={cn('grid gap-x-6 sm:grid-cols-2', COLUMNS[stages.length], !compact && 'gap-y-8', className)}>
      {stages.map((stage, i) => (
        <li
          key={stage.title}
          className={cn('border-t border-fg/18', compact ? 'py-3 sm:pb-6 sm:pt-4' : 'pt-4')}
        >
          <p className="flex items-baseline gap-2.5 text-[15px] font-semibold leading-snug text-fg">
            <span className="font-label text-[12px] font-medium text-accent">{i + 1}</span>
            {stage.title}
          </p>
          <ul className={cn('mt-3 space-y-1.5', compact && 'hidden sm:block')}>
            {stage.steps.map(([icon, label], j) => (
              <li key={`${j}-${label}`} className="flex gap-2 text-[13.5px] leading-snug text-dim">
                <StepMark icon={icon} />
                {label}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
