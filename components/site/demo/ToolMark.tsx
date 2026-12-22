import type { CSSProperties } from 'react';

type Tool = { name: string; slug?: string; color: string };

/** An app's logo in its brand color, or a letter tile when there is no logo file. */
export function ToolMark({ tool, size = 22 }: { tool: Tool; size?: number }) {
  if (!tool.slug) {
    return (
      <span
        aria-hidden
        className="tool-mark flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
        style={{ '--tool-color': tool.color, width: size, height: size, fontSize: size * 0.55 } as CSSProperties}
      >
        {tool.name.charAt(0)}
      </span>
    );
  }

  const mask = `url(/media/tools/${tool.slug}.svg) center / contain no-repeat`;

  return (
    <span
      aria-hidden
      className="tool-mark shrink-0"
      style={{ '--tool-color': tool.color, width: size, height: size, WebkitMask: mask, mask } as CSSProperties}
    />
  );
}
