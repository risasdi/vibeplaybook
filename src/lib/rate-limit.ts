import 'server-only';

// Bounded per-process burst limit. Also enforce deployment-wide limits at the edge.
const windows = new Map<string, { count: number; end: number }>();

export function rateLimited(key: string, limit: number, intervalMs: number) {
  const now = Date.now();
  const current = windows.get(key);
  if (current && now < current.end) return ++current.count > limit;
  if (windows.size >= 10000) {
    for (const [id, window] of windows) if (window.end <= now) windows.delete(id);
    if (windows.size >= 10000) return true;
  }
  windows.set(key, { count: 1, end: now + intervalMs });
  return false;
}
