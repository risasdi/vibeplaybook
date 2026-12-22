'use server';

import { redirect, forbidden } from 'next/navigation';
import { credentials } from '@/lib/validators/auth';
import { createClient } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/admin-guard';
import { readSupabaseConfig } from '@/lib/supabase/env';
import { rateLimited } from '@/lib/rate-limit';

export async function signIn(input: unknown) {
  const parsed = credentials.safeParse(input);
  if (!parsed.success) return 'Enter a valid email and password.';
  if (!readSupabaseConfig()) return 'Supabase is not configured for this environment.';
  if (rateLimited('login:' + parsed.data.email.toLowerCase(), 6, 60000)) {
    return 'Too many attempts. Try again in a minute.';
  }
  const client = await createClient('action');
  const { error } = await client.auth.signInWithPassword(parsed.data);
  if (error) return 'Check your email and password and try again.';
  const auth = await requireAdmin(client);
  if (auth.status !== 200) {
    await client.auth.signOut({ scope: 'local' });
    if (auth.status === 403) forbidden();
    return 'Could not verify your session.';
  }
  redirect('/admin');
}

export async function signOut() {
  const auth = await requireAdmin('action');
  if (auth.status === 403) forbidden();
  if (auth.status === 200) {
    const { error } = await auth.supabase.auth.signOut({ scope: 'local' });
    if (error) throw new Error('Sign out failed. Try again.');
  }
  redirect('/admin/login');
}
