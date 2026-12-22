import 'server-only';
import { forbidden, redirect } from 'next/navigation';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';
import { createClient } from './server';
import { readSupabaseConfig } from './env';

export async function requireAdmin(
  context: 'component' | 'action' | 'route' | SupabaseClient<Database> = 'route',
) {
  if (typeof context === 'string' && !readSupabaseConfig()) return { status: 401 } as const;
  const supabase = typeof context === 'string' ? await createClient(context) : context;
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { status: 401 } as const;

  const { data: profile, error: denied } = await supabase.from('admin_profiles')
    .select('user_id, role, display_name')
    .eq('user_id', user.id)
    .in('role', ['owner', 'admin'])
    .maybeSingle();

  if (denied || profile?.user_id !== user.id || !['owner', 'admin'].includes(profile.role)) {
    return { status: 403 } as const;
  }
  return { status: 200, supabase, user, profile } as const;
}

export async function requireAdminPage() {
  const auth = await requireAdmin('component');
  if (auth.status === 401) redirect('/admin/login');
  if (auth.status === 403) forbidden();
  return auth;
}
