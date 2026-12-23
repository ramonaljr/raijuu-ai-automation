import { afterEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ afterTasks: [] as (() => unknown)[] }));

vi.mock('@/lib/db', () => ({
  db: { insert: () => ({ values: async () => undefined }) },
}));
vi.mock('next/headers', () => ({ headers: async () => new Headers() }));
vi.mock('next/server', () => ({
  after: (task: () => unknown) => {
    mocks.afterTasks.push(task);
  },
}));
vi.mock('@/lib/demo/turnstile', () => ({ verifyTurnstile: async () => true }));

import { submitDemo } from './actions';
import { SUPPORTED_INDUSTRIES } from '@/lib/demo/content';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it('keeps the server running until the demo lead email is sent', async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
  vi.stubGlobal('fetch', fetchMock);
  vi.stubEnv('DISABLE_OUTBOUND_EMAIL', '');
  vi.stubEnv('RESEND_API_KEY', 'test-key');
  vi.stubEnv('RESEND_FROM', 'from@example.com');
  vi.stubEnv('RESEND_ADMIN_EMAIL', 'admin@example.com');
  const form = new FormData();
  form.set('email', 'test@example.com');
  form.set('industry', SUPPORTED_INDUSTRIES[0]);
  form.set('situationText', 'We miss calls after hours and lose the leads.');

  const result = await submitDemo(form);

  expect(result.ok).toBe(true);
  expect(mocks.afterTasks).toHaveLength(1);
  await mocks.afterTasks[0]();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});
