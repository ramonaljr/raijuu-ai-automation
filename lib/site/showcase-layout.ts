export type CardSpan = {
  /** Desktop width. `full` puts the picture beside the copy. */
  desktop: 'full' | 'half' | 'third';
  /** Fills both columns on tablets. */
  tabletWide: boolean;
};

/**
 * Card widths for a gallery of any size, so no row is left with a gap.
 * With `lead` the first card fills its row. The rest run three to a row on desktop
 * (closing on rows of two when they do not divide by three) and two on tablets.
 */
export function cardSpans(count: number, lead = false): CardSpan[] {
  // A pair looks better side by side than stacked.
  const leads = lead && count !== 2 ? 1 : 0;
  const rest = count - leads;
  const halves = rest % 3 === 2 ? 2 : rest % 3 === 1 && rest >= 4 ? 4 : 0;

  return Array.from({ length: count }, (_, i) => {
    if (i < leads) return { desktop: 'full', tabletWide: true };
    return {
      desktop: i >= count - halves ? 'half' : 'third',
      tabletWide: i === count - 1 && rest % 2 === 1,
    };
  });
}
