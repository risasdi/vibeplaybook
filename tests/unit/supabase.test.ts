import { afterEach, expect, it, vi } from 'vitest';
import { createClient } from '@supabase/supabase-js';
import { createPublicClient } from '@/lib/supabase/public';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { createServerClient as createSSRClient } from '@supabase/ssr';

const store = vi.hoisted(() => ({ getAll: vi.fn(), set: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('next/headers', () => ({ cookies: async () => store }));
vi.mock('@supabase/supabase-js', () => ({ createClient: vi.fn() }));
vi.mock('@supabase/ssr', () => ({ createServerClient: vi.fn() }));

function configure() {
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'public-test-key');
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

it('rejects missing config at client creation', () => {
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
  expect(createPublicClient).toThrow('NEXT_PUBLIC_SUPABASE_URL');
  expect(createClient).not.toHaveBeenCalled();
});

it('keeps anonymous reads independent of the request and auth session', () => {
  configure();
  createPublicClient();
  expect(createClient).toHaveBeenCalledWith('https://example.supabase.co', 'public-test-key', {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  expect(store.getAll).not.toHaveBeenCalled();
  expect(createSSRClient).not.toHaveBeenCalled();
});

it('reads cookies per request and only writes them in mutable contexts', async () => {
  configure();
  const cookies = [{ name: 'session', value: 'test', options: { httpOnly: true } }];
  store.getAll.mockReturnValue(cookies);
  for (const context of ['component', 'route', 'action'] as const) {
    await createServerClient(context);
    const options = vi.mocked(createSSRClient).mock.lastCall?.[2];
    expect(options?.cookieOptions?.httpOnly).toBe(true);
    expect(await options?.cookies.getAll()).toEqual(cookies);
    await options?.cookies.setAll?.(cookies, {});
    expect(store.set).toHaveBeenCalledTimes(context === 'component' ? 0 : 1);
    store.set.mockClear();
  }
});
