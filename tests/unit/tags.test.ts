import { expect, it, vi } from 'vitest';
import { revalidatePath, revalidateTag } from 'next/cache';
import { invalidateDesignTrend } from '@/lib/cache/tags';

vi.mock('next/cache', () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));

it('expires the catalog and both slug entries after a rename', () => {
  invalidateDesignTrend('new', 'old');
  expect(vi.mocked(revalidateTag).mock.calls).toEqual([
    ['design-trends', { expire: 0 }],
    ['design-trend:new', { expire: 0 }],
    ['design-trend:old', { expire: 0 }],
  ]);
  expect(revalidatePath).toHaveBeenCalledWith('/sitemap.xml');
});
