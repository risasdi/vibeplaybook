import 'server-only';

export function failure(status: number) {
  const message = {
    400: 'Invalid image request.', 401: 'Sign in again.', 403: 'Forbidden.',
    404: 'Image not found.', 409: 'Image metadata conflict.',
    429: 'Too many uploads. Try again in a minute.',
    503: 'Media service unavailable. Check R2 and Supabase configuration.',
  }[status];
  return Response.json({ error: message }, { status });
}

// Admin API endpoints are called only by the same-origin browser editor.
export function crossSite(request: Request) {
  const origin = request.headers.get('origin');
  if (request.headers.get('sec-fetch-site') === 'cross-site') return true;
  if (origin === null) return false;
  const host = request.headers.get('host');
  return origin !== 'https://' + host && origin !== 'http://' + host;
}
