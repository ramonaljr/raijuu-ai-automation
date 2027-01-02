import { describe, expect, it } from 'vitest';
import { PACKAGES, getPlanName, peso, priceNow } from './pricing';

describe('peso', () => {
  it('formats whole pesos', () => {
    expect(peso(12000)).toBe('₱12,000');
    expect(peso(999)).toBe('₱999');
  });
});

describe('packages', () => {
  it('publishes exactly the three packages', () => {
    expect(PACKAGES.map((p) => [p.name, p.price, p.monthly])).toEqual([
      ['Website', 12000, 999],
      ['Website plus CRM', 29999, 3999],
      ['Automate', 59999, 7999],
    ]);
    expect(PACKAGES.filter((p) => p.featured).map((p) => p.id)).toEqual(['crm']);
    expect(PACKAGES.filter((p) => p.monthlyOptional).map((p) => p.id)).toEqual(['website']);
  });
});

describe('starter offer', () => {
  it('takes 30% off every setup price', () => {
    for (const item of PACKAGES) {
      expect(1 - item.starterPrice / item.price, item.id).toBeCloseTo(0.3, 2);
      expect(priceNow(item, true)).toBe(item.starterPrice);
      expect(priceNow(item, false)).toBe(item.price);
    }
  });
});

describe('getPlanName', () => {
  it('names known plans and ignores anything else', () => {
    expect(getPlanName('crm')).toBe('Website plus CRM');
    expect(getPlanName('online-store')).toBe('Online store');
    expect(getPlanName('<script>')).toBeUndefined();
    expect(getPlanName(undefined)).toBeUndefined();
  });
});
