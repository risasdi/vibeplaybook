import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { getSupabaseConfig } from './env';
import type { Database } from '@/types/database';

// In Server Components only the proxy can persist refreshed cookies.
export async function createClient(context: 'component' | 'action' | 'route') {
  const { url, key } = getSupabaseConfig();
  const store = await cookies();

  return createServerClient<Database>(url, key, {
    cookieOptions: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' },
    cookies: {
      getAll: () => store.getAll(),
      setAll(cookiesToSet) {
        if (context === 'component') return;
        for (const { name, value, options } of cookiesToSet) {
          store.set(name, value, options);
        }
      },
    },
  });
}
