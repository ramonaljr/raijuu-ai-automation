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

export function StepMark({ icon, className = 'mt-[3px] size-3.5' }: { icon: StepIcon; className?: string }) {
  if (isToolName(icon)) return <ToolLogo name={icon} className={className} />;
  const Icon = KIND_ICONS[icon];
  return <Icon aria-hidden className={cn('shrink-0 text-dim', className)} strokeWidth={2} />;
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
  className,
}: {
  stages: readonly Stage[];
  className?: string;
}) {
  return (
    <ol className={cn('grid gap-x-6 gap-y-8 sm:grid-cols-2', COLUMNS[stages.length], className)}>
      {stages.map((stage, i) => (
        <li key={stage.title} className="border-t border-fg/18 pt-4">
          <p className="flex items-baseline gap-2.5 text-[15px] font-semibold leading-snug text-fg">
            <span className="font-label text-[12px] font-medium text-accent">{i + 1}</span>
            {stage.title}
          </p>
          <ul className="mt-3 space-y-1.5">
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
