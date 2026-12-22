import { afterEach, expect, it, vi } from 'vitest';
import { HeadObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { POST } from '@/app/api/admin/media/route';
import { DELETE } from '@/app/api/admin/media/[id]/route';
import { invalidateDesignTrend } from '@/lib/cache/tags';

const mocks = vi.hoisted(() => ({
  send: vi.fn(), insert: vi.fn(), remove: vi.fn(), from: vi.fn(),
}));
vi.mock('server-only', () => ({}));
vi.mock('@/lib/cache/tags', () => ({ invalidateDesignTrend: vi.fn() }));
vi.mock('@/lib/r2/client', () => ({
  getR2: () => ({ client: { send: mocks.send }, bucket: 'storage', publicUrl: (key: string) => 'https://cdn.example/' + key }),
}));
vi.mock('@/lib/supabase/admin-guard', () => ({
  requireAdmin: async () => ({ status: 200, user: { id: 'owner' }, supabase: { from: mocks.from } }),
}));

const id = crypto.randomUUID();
const r2Key = `trends/2026/12/${crypto.randomUUID()}.png`;
const base = 'https://example.org/api/admin/media';
const upload = { folder: 'trends', r2Key, contentType: 'image/png', sizeBytes: 1500, width: 1600, height: 900 };
const post = () => POST(new Request(base, { method: 'POST', body: JSON.stringify(upload) }));
const remove = () => DELETE(new Request(base + '/' + id, { method: 'DELETE' }), { params: Promise.resolve({ id }) });

afterEach(() => vi.resetAllMocks());

it('checks uploaded size and type before recording the asset', async () => {
  mocks.send.mockResolvedValueOnce({ ContentType: 'image/png', ContentLength: 5 });
  expect((await post()).status).toBe(409);
  expect(mocks.from).not.toHaveBeenCalled();
  mocks.send.mockResolvedValueOnce({ ContentType: 'image/png', ContentLength: 1500 });
  mocks.from.mockReturnValue({ insert: mocks.insert });
  mocks.insert.mockReturnValue({ select: () => ({ single: async () => ({ data: { id } }) }) });
  expect((await post()).status).toBe(201);
  expect(mocks.send).toHaveBeenCalledWith(expect.any(HeadObjectCommand));
  expect(mocks.insert).toHaveBeenCalledWith(expect.objectContaining({
    public_url: 'https://cdn.example/' + r2Key, r2_key: r2Key, size_bytes: 1500, uploaded_by: 'owner',
  }));
});

it('keeps the registry on R2 failure and invalidates affected previews on success', async () => {
  mocks.from.mockImplementation((table: string) => table === 'media_assets' ? {
    select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { r2_key: r2Key } }) }) }),
    delete: mocks.remove,
  } : { select: () => ({ eq: async () => ({ data: [{ slug: 'preview' }] }) }) });
  mocks.remove.mockReturnValue({ eq: () => ({ select: () => ({ single: async () => ({ data: { id } }) }) }) });
  mocks.send.mockRejectedValueOnce(new Error('Network unavailable'));
  expect((await remove()).status).toBe(503);
  expect(mocks.remove).not.toHaveBeenCalled();
  mocks.send.mockResolvedValueOnce({});
  expect((await remove()).status).toBe(204);
  expect(mocks.send).toHaveBeenCalledWith(expect.any(DeleteObjectCommand));
  expect(mocks.remove).toHaveBeenCalledOnce();
  expect(invalidateDesignTrend).toHaveBeenCalledWith('preview');
});
