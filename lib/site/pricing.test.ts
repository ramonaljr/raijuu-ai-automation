import { describe, expect, it } from 'vitest';
import { AUTOMATION_LEVELS, PACKAGES, QUOTE_SERVICES, describeLevel, getPlanName, peso } from './pricing';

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
      ['Website plus CRM', 29999, 2499],
      ['Automate', 59999, 4999],
    ]);
    expect(PACKAGES.filter((p) => p.featured).map((p) => p.id)).toEqual(['crm']);
    expect(PACKAGES.filter((p) => p.monthlyOptional).map((p) => p.id)).toEqual(['website']);
  });
});

describe('AI Automation levels', () => {
  it('publishes the three levels', () => {
    expect(AUTOMATION_LEVELS.map((level) => [level.name, describeLevel(level)])).toEqual([
      ['Simple', 'from ₱5,000 setup; ₱1,000 a month'],
      ['Standard', '₱18,000 setup; ₱2,500 a month'],
      ['Complex', 'from ₱50,000 setup; ₱5,000 a month and up'],
    ]);
  });
});

describe('other work', () => {
  it('gives every item a starting price', () => {
    expect(QUOTE_SERVICES.every((item) => item.price.startsWith('From ₱'))).toBe(true);
  });
});

describe('getPlanName', () => {
  it('names known plans and ignores anything else', () => {
    expect(getPlanName('crm')).toBe('Website plus CRM');
    expect(getPlanName('online-store')).toBe('Online store');
    expect(getPlanName('workflows')).toBe('AI Automation');
    expect(getPlanName('<script>')).toBeUndefined();
    expect(getPlanName(undefined)).toBeUndefined();
  });
});
