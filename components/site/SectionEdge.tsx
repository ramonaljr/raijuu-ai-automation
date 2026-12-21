import { cn } from './ui';

type EdgeSurface = 'night' | 'bone' | 'surface';

const FILL: Record<EdgeSurface, string> = {
  night: 'var(--color-canvas)',
  surface: 'var(--color-panel)',
  bone: '#f2f3ee',
};

/**
 * Diagonal or chevron wedge divider between sections with a crisp 1.5px
 * Raijuu Volt hairline accent along the cut.
 */
export function SectionEdge({
  variant = 'diagonal',
  from = 'night',
  to = 'surface',
  className,
}: {
  variant?: 'diagonal' | 'wedge';
  from?: EdgeSurface;
  to?: EdgeSurface;
  className?: string;
}) {
  const topFill = FILL[from];
  const botFill = FILL[to];

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative -my-px w-full overflow-hidden leading-none',
        className,
      )}
      style={{ background: topFill }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-[36px] w-full sm:h-[52px] lg:h-[64px]"
      >
        {variant === 'wedge' ? (
          <>
            <polygon points="0,10 720,62 1440,10 1440,72 0,72" fill={botFill} />
            <polyline
              points="0,10 720,62 1440,10"
              fill="none"
              stroke="#FFD60A"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              strokeOpacity="0.85"
            />
          </>
        ) : (
          <>
            <polygon points="0,58 1440,10 1440,72 0,72" fill={botFill} />
            <line
              x1="0"
              y1="58"
              x2="1440"
              y2="10"
              stroke="#FFD60A"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              strokeOpacity="0.85"
            />
          </>
        )}
      </svg>
    </div>
  );
}
