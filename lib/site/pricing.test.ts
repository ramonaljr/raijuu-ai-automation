import { describe, expect, it } from 'vitest';
import {
  BUNDLES,
  CARE_PLANS,
  MONITORING_PLANS,
  SERVICE_PRICES,
  WEBSITES,
  getPlanName,
  peso,
  priceNow,
} from './pricing';

const setupOf = (id: string) => {
  const item = [...WEBSITES, ...SERVICE_PRICES].find((p) => p.id === id);
  if (!item) throw new Error(`No setup price for ${id}`);
  return item;
};

const monthlyOf = (id: string) => {
  const plan = [...CARE_PLANS, ...MONITORING_PLANS].find((p) => p.id === id);
  const monthly = plan?.monthly ?? SERVICE_PRICES.find((p) => p.id === id)?.monthly;
  if (!monthly) throw new Error(`No monthly price for ${id}`);
  return monthly;
};

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

describe('peso', () => {
  it('formats whole pesos', () => {
    expect(peso(4999)).toBe('₱4,999');
    expect(peso(999)).toBe('₱999');
  });
});

describe('starting price', () => {
  it('is 4,999 for a Basic Website, with no monthly fee or starter discount', () => {
    const basic = setupOf('basic');
    expect(basic.price).toBe(4999);
    expect(basic.starterPrice).toBeUndefined();
    expect(basic).not.toHaveProperty('monthly');
    expect(Math.min(...WEBSITES.map((w) => w.price))).toBe(4999);
  });
});

describe('starter offer', () => {
  it('takes 30% off every other setup price', () => {
    for (const item of [...WEBSITES, ...SERVICE_PRICES].filter((p) => p.id !== 'basic')) {
      expect(item.starterPrice, item.id).toBeDefined();
      expect(1 - item.starterPrice! / item.price, item.id).toBeCloseTo(0.3, 2);
    }
  });

  it('charges the regular price once the offer ends', () => {
    const business = setupOf('business');
    expect(priceNow(business, true)).toBe(10499);
    expect(priceNow(business, false)).toBe(14999);
    expect(priceNow(setupOf('basic'), true)).toBe(4999);
  });
});

describe('bundles', () => {
  it.each(BUNDLES.filter((b) => b.setupParts.length > 1))('$name costs less than its parts', (bundle) => {
    const parts = sum(bundle.setupParts.map((id) => setupOf(id).price));
    expect(bundle.price).toBeLessThan(parts);
    expect(bundle.monthly).toBeLessThan(sum(bundle.monthlyParts.map(monthlyOf)));
    // 30% comes off the separate prices, not off the bundle price a second time.
    expect(1 - bundle.starterPrice! / parts).toBeCloseTo(0.3, 2);
  });
});

describe('getPlanName', () => {
  it('names known plans and ignores anything else', () => {
    expect(getPlanName('business')).toBe('Business Website');
    expect(getPlanName('grow')).toBe('Grow bundle');
    expect(getPlanName('<script>')).toBeUndefined();
    expect(getPlanName(undefined)).toBeUndefined();
  });
});
