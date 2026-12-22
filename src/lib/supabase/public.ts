import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { getSupabaseConfig } from './env';
import type { Database } from '@/types/database';

export function createPublicClient() {
  const { url, key } = getSupabaseConfig();
  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
