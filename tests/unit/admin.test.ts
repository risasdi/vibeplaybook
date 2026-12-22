import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { requireAdmin } from '@/lib/supabase/admin-guard';
import { POST } from '@/app/api/admin/upload-url/route';
import { DELETE } from '@/app/api/admin/media/[id]/route';
import { rateLimited } from '@/lib/rate-limit';

const mock = vi.hoisted(() => ({
  getUser: vi.fn(), from: vi.fn(), eq: vi.fn(), roles: vi.fn(), profile: vi.fn(),
}));
vi.mock('server-only', () => ({}));
vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({ auth: { getUser: mock.getUser }, from: mock.from }),
}));

const id = '00000000-0000-4000-8000-000000000001';
const valid = { contentType: 'image/webp', sizeBytes: 123456, folder: 'trends' };
function request(data: unknown = valid) {
  return new Request('https://example.org/api/admin/upload-url', { method: 'POST', body: JSON.stringify(data) });
}
beforeEach(() => {
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'test-key');
  mock.getUser.mockResolvedValue({ data: { user: { id } } });
  mock.from.mockReturnValue({ select: () => ({ eq: mock.eq }) });
  mock.eq.mockReturnValue({ in: mock.roles });
  mock.roles.mockReturnValue({ maybeSingle: mock.profile });
  mock.profile.mockResolvedValue({ data: { user_id: id, role: 'owner' } });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

it('returns 401 before role lookup without a verified user', async () => {
  mock.getUser.mockResolvedValue({ data: { user: null }, error: new Error('Expired') });
  expect((await requireAdmin()).status).toBe(401);
  expect((await POST(request())).status).toBe(401);
  expect((await DELETE(request(), { params: Promise.resolve({ id }) })).status).toBe(401);
  expect(mock.from).not.toHaveBeenCalled();
});

it('returns 403 for missing, mismatched or unauthorized profiles', async () => {
  for (const data of [null, { user_id: id, role: 'member' }, { user_id: 'wrong', role: 'owner' }]) {
    mock.profile.mockResolvedValue({ data });
    expect((await requireAdmin()).status).toBe(403);
    expect((await POST(request())).status).toBe(403);
    expect((await DELETE(request(), { params: Promise.resolve({ id }) })).status).toBe(403);
  }
});

it.each(['owner', 'admin'])('allows verified %s accounts only after checking the matching profile', async role => {
  mock.profile.mockResolvedValue({ data: { user_id: id, role } });
  expect((await requireAdmin()).status).toBe(200);
  expect(mock.getUser).toHaveBeenCalledOnce();
  expect(mock.from).toHaveBeenCalledWith('admin_profiles');
  expect(mock.eq).toHaveBeenCalledWith('user_id', id);
  expect(mock.roles).toHaveBeenCalledWith('role', ['owner', 'admin']);
});

it('rejects bad input and cross-site requests before issuing a URL', async () => {
  expect((await POST(request({ ...valid, sizeBytes: 0 }))).status).toBe(400);
  const foreign = request();
  foreign.headers.set('Origin', 'https://other.example');
  expect((await POST(foreign)).status).toBe(403);
});

it('signs a real 60-second PUT locally with a random R2 key, type and length', async () => {
  vi.stubEnv('R2_ACCOUNT_ID', 'testaccount');
  vi.stubEnv('R2_ACCESS_KEY_ID', 'dummy');
  vi.stubEnv('R2_SECRET_ACCESS_KEY', 'test-only');
  vi.stubEnv('R2_BUCKET_NAME', 'test-bucket');
  vi.stubEnv('NEXT_PUBLIC_R2_PUBLIC_URL', 'https://media.example.org');
  const response = await POST(request());
  expect(response.status).toBe(200);
  const body = await response.json();
  const url = new URL(body.uploadUrl);
  expect(url.hostname).toBe('test-bucket.testaccount.r2.cloudflarestorage.com');
  expect(url.pathname).toMatch(/^\/trends\/\d{4}\/\d{2}\/[a-f0-9-]+\.webp$/);
  expect(body.publicUrl).toBe('https://media.example.org/' + body.r2Key);
  expect(url.searchParams.get('X-Amz-Expires')).toBe('60');
  expect(url.searchParams.get('X-Amz-SignedHeaders')?.split(';')).toEqual(expect.arrayContaining(['content-length', 'content-type', 'host']));
});

it('limits repeated attempts within a time window', () => {
  expect(rateLimited('test', 1, 60000)).toBe(false);
  expect(rateLimited('test', 1, 60000)).toBe(true);
});
