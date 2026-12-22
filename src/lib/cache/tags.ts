import { revalidatePath, revalidateTag } from 'next/cache';

export const CACHE_TAGS = {
  tracks: 'tracks',
  designTrends: 'design-trends',
  designTrendBySlug: (slug: string) => `design-trend:${slug}` as const,
  hostingProviders: 'hosting-providers',
  deployPlaybooks: 'deploy-playbooks',
  promptSnippets: 'prompt-snippets',
} as const;

export type CacheTag = Extract<(typeof CACHE_TAGS)[keyof typeof CACHE_TAGS], string>
  | ReturnType<typeof CACHE_TAGS.designTrendBySlug>;

export function invalidateTag(tag: CacheTag) {
  revalidateTag(tag, { expire: 0 });
}

export function invalidateDesignTrend(slug: string, oldSlug?: string) {
  invalidateTag(CACHE_TAGS.designTrends);
  invalidateTag(CACHE_TAGS.designTrendBySlug(slug));
  if (oldSlug && oldSlug !== slug) {
    invalidateTag(CACHE_TAGS.designTrendBySlug(oldSlug));
  }
  revalidatePath('/sitemap.xml');
}
