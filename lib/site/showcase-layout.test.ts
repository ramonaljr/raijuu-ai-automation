import { describe, expect, it } from 'vitest';
import { cardSpans } from './showcase-layout';

const SIXTHS = { full: 6, half: 3, third: 2 };

/** Fills rows left to right and fails if a card does not fit the space left. */
const rowsFill = (widths: number[], columns: number) => {
  let used = 0;
  for (const width of widths) {
    if (used + width > columns) return false;
    used = (used + width) % columns;
  }
  return used === 0;
};

describe('cardSpans', () => {
  it.each(Array.from({ length: 24 }, (_, i) => i + 1))('fills every row with %i cards', (count) => {
    for (const lead of [true, false]) {
      if (count === 1 && !lead) continue;
      const spans = cardSpans(count, lead);
      expect(spans).toHaveLength(count);
      expect(rowsFill(spans.map((s) => SIXTHS[s.desktop]), 6), `desktop, lead ${lead}`).toBe(true);
      expect(rowsFill(spans.map((s) => (s.tabletWide ? 2 : 1)), 2), `tablet, lead ${lead}`).toBe(true);
    }
  });

  it('opens on a full card only when asked, and never for a pair', () => {
    expect(cardSpans(11, true)[0].desktop).toBe('full');
    expect(cardSpans(11)[0].desktop).toBe('third');
    expect(cardSpans(2, true).map((s) => s.desktop)).toEqual(['half', 'half']);
  });
});
