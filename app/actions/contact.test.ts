import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  insertValues: vi.fn(),
  afterTasks: [] as (() => unknown)[],
  ip: 0,
}));

vi.mock('@/lib/db', () => ({
  hasDatabaseUrl: true,
  db: { insert: () => ({ values: mocks.insertValues }) },
}));
// A new visitor each time, so the hourly limit never affects these tests.
vi.mock('next/headers', () => ({
  headers: async () => new Headers({ 'x-forwarded-for': `10.0.0.${++mocks.ip}` }),
}));
vi.mock('next/server', () => ({
  after: (task: () => unknown) => {
    mocks.afterTasks.push(task);
  },
}));

import { submitLandingInquiry } from './contact';

const inquiry = {
  name: 'Test Person',
  email: 'test@example.com',
  services: ['Automation'],
  revenue: 'n/a',
  challenge: 'Missed calls after hours.',
  acceptedTerms: true,
};

const fetchMock = vi.fn();

beforeEach(() => {
  mocks.insertValues.mockReset().mockResolvedValue(undefined);
  mocks.afterTasks.length = 0;
  fetchMock.mockReset().mockResolvedValue(new Response('{}', { status: 200 }));
  vi.stubGlobal('fetch', fetchMock);
  vi.stubEnv('DISABLE_OUTBOUND_EMAIL', '');
  vi.stubEnv('RESEND_API_KEY', 'test-key');
  vi.stubEnv('RESEND_FROM', 'from@example.com');
  vi.stubEnv('RESEND_ADMIN_EMAIL', 'admin@example.com');
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('submitLandingInquiry', () => {
  it('keeps the server running until the email alert is sent', async () => {
    const result = await submitLandingInquiry(inquiry);

    expect(result.ok).toBe(true);
    expect(mocks.afterTasks).toHaveLength(1);
    await mocks.afterTasks[0]();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('still confirms when the save fails but the email reaches us', async () => {
    mocks.insertValues.mockRejectedValue(new Error('db down'));

    const result = await submitLandingInquiry(inquiry);

    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('tells the visitor when the save fails and the email is refused', async () => {
    mocks.insertValues.mockRejectedValue(new Error('db down'));
    fetchMock.mockResolvedValue(new Response('no', { status: 500 }));

    const result = await submitLandingInquiry(inquiry);

    expect(result.ok).toBe(false);
    expect(result.message).toMatch(/could not send/i);
  });

  it('tells the visitor when the save fails and the email service is unreachable', async () => {
    mocks.insertValues.mockRejectedValue(new Error('db down'));
    fetchMock.mockRejectedValue(new Error('network'));

    expect((await submitLandingInquiry(inquiry)).ok).toBe(false);
  });

  it('tells the visitor when the save fails and email is not set up', async () => {
    mocks.insertValues.mockRejectedValue(new Error('db down'));
    vi.stubEnv('RESEND_API_KEY', '');
    vi.spyOn(console, 'log').mockImplementation(() => {});

    expect((await submitLandingInquiry(inquiry)).ok).toBe(false);
  });
});
