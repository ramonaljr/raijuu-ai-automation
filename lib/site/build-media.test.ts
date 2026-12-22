import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SHOWCASE_BUILDS } from './automations';
import { clockTime, getBuildMedia } from './build-media';
import { hasDemo, loadDemo } from './workflow-demos';
import { plan } from './workflow-demos/plan';

const inPublic = (path: string) => existsSync(join(process.cwd(), 'public', path));

describe('build media', () => {
  it('has a film with a local poster for every build', () => {
    for (const { slug } of SHOWCASE_BUILDS) {
      const media = getBuildMedia(slug);
      expect(media, slug).toBeDefined();
      expect(inPublic(media!.film.poster), slug).toBe(true);
    }
  });

  it('has a demo for every build, on the same platform, whose runs reach every step they have data for', async () => {
    for (const { slug, platform } of SHOWCASE_BUILDS) {
      expect(hasDemo(slug), slug).toBe(true);
      const { layout, scenarios } = (await loadDemo(slug))!;
      expect(layout.platform, slug).toBe(platform.toLowerCase());

      const names = new Set(layout.nodes.map((n) => n.name));
      const runs = scenarios(new Date('2026-12-22T09:00:00Z'));
      expect(runs.length, slug).toBeGreaterThan(0);
      for (const run of runs) {
        for (const step of Object.keys(run.output)) expect(names.has(step), `${slug}: ${step}`).toBe(true);

        const reached = new Set(plan(layout, run).steps);
        const missed = layout.nodes
          .filter((n) => n.name in run.output && n.shape !== 'sub' && n.shape !== 'tool' && !reached.has(n.name))
          .map((n) => n.name);
        expect(missed, `${slug} ${run.id}: steps never reached`).toEqual([]);
        for (const card of run.outcomes ?? []) {
          expect(reached.has(card.node), `${slug} ${run.id}: result card for ${card.node}`).toBe(true);
        }
        expect(JSON.stringify(run), slug).not.toMatch(/[\u2013\u2014]/);
      }
    }
  });

  it('formats a length as minutes and seconds', () => {
    expect(clockTime(166)).toBe('2:46');
    expect(clockTime(188)).toBe('3:08');
  });
});
