import 'client-only';
import { createBrowserClient } from '@supabase/ssr';
import { getSupabaseConfig } from './env';
import type { Database } from '@/types/database';

export function createClient() {
  const { url, key } = getSupabaseConfig();
  return createBrowserClient<Database>(url, key);
}
