import { describe, expect, it } from 'vitest';
import { SOLUTIONS } from './automation-solutions';
import { SHOWCASE_BUILDS } from './automations';
import { AUTOMATION_BUILDS } from './content';

describe('automation solutions', () => {
  it('shows every automation build, each with its problems and fixes', () => {
    expect(SHOWCASE_BUILDS.map((b) => b.slug)).toEqual(AUTOMATION_BUILDS.map((b) => b.slug));
    expect(Object.keys(SOLUTIONS).sort()).toEqual(AUTOMATION_BUILDS.map((b) => b.slug).sort());
    for (const b of SHOWCASE_BUILDS) expect(b.solution.fixes, b.slug).toHaveLength(4);
  });

  it('gives every build a problem, a solution and an outcome', () => {
    for (const { slug, solution, automation, metric, metricLabel } of SHOWCASE_BUILDS) {
      for (const text of [solution.situation, solution.approach, solution.result, metric, metricLabel]) {
        expect(text, slug).toBeTruthy();
      }
      expect(automation.stages.length, slug).toBeGreaterThan(2);
    }
  });

  it('keeps em-dashes and en-dashes out of the copy', () => {
    expect(JSON.stringify(SOLUTIONS)).not.toMatch(/[\u2013\u2014]/);
  });
});
