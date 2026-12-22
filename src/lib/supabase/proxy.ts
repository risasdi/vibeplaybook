import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { Database } from '@/types/database';
import { requireAdmin } from './admin-guard';
import { readSupabaseConfig } from './env';

export async function adminProxy(request: NextRequest) {
  const config = readSupabaseConfig();
  const login = request.nextUrl.pathname === '/admin/login';
  const pending = new NextResponse();
  let status = 401;
  if (config) {
    const client = createServerClient<Database>(config.url, config.key, {
      cookieOptions: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' },
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(items, headers) {
          for (const { name, value, options } of items) {
            request.cookies.set(name, value);
            pending.cookies.set(name, value, options);
          }
          for (const [key, value] of Object.entries(headers)) pending.headers.set(key, value);
        },
      },
    });
    status = (await requireAdmin(client)).status;
  }

  let response: NextResponse;
  if (!login && status === 401) {
    response = NextResponse.redirect(new URL('/admin/login', request.url), 303);
  } else if (!login && status === 403) {
    response = new NextResponse('Forbidden', { status: 403 });
  } else {
    response = NextResponse.next({ request: { headers: request.headers } });
  }

  pending.headers.forEach((value, key) => {
    if (key !== 'set-cookie') response.headers.set(key, value);
  });
  for (const cookie of pending.cookies.getAll()) response.cookies.set(cookie);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}
