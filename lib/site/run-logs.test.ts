import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SHOWCASE_BUILDS } from './automations';
import { RUN_LOGS } from './run-logs';

describe('automation cards', () => {
  it('has a run log and a process map for every build', () => {
    expect(Object.keys(RUN_LOGS).sort()).toEqual(SHOWCASE_BUILDS.map((b) => b.slug).sort());
    for (const { slug } of SHOWCASE_BUILDS) {
      expect(existsSync(`public/media/maps/${slug}.svg`), slug).toBe(true);
    }
  });

  it('only shows times for a dated test run, in order and within its total', () => {
    for (const [slug, log] of Object.entries(RUN_LOGS)) {
      const times = log.steps.flatMap((s) => (s.t === undefined ? [] : [s.t]));
      if (!log.ranOn) {
        expect(times, slug).toEqual([]);
        continue;
      }
      expect(times, slug).toHaveLength(log.steps.length);
      expect(times, slug).toEqual([...times].sort((a, b) => a - b));
      expect(times.at(-1), slug).toBeLessThanOrEqual(log.total ?? 0);
    }
  });

  it('keeps em-dashes and en-dashes out of the copy', () => {
    expect(JSON.stringify(RUN_LOGS)).not.toMatch(/[\u2013\u2014]/);
  });
});
