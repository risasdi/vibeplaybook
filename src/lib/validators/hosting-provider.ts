import { z } from 'zod';
import { common, list, localized, localizedList, required, url } from './shared';

export const categories = ['frontend_hosting', 'fullstack_paas', 'database_baas', 'object_storage', 'self_hosted_vps'] as const;
export const hostingSchema = z.strictObject({
  ...common,
  name: required.max(150), category: z.enum(categories),
  pricing_tier: z.enum(['free_generous', 'freemium', 'paid']),
  tagline_i18n: localized, free_tier_limits_i18n: localized,
  starting_price_usd: z.number().min(0).max(999999.99).multipleOf(0.01),
  supports_ssr: z.boolean(), supports_db: z.boolean(), setup_difficulty: z.int().min(1).max(5),
  best_for_project_types: list, recommender_tags: list,
  pros_i18n: localizedList, cons_i18n: localizedList, docs_url: url,
}).superRefine((item, ctx) => {
  if (item.status !== 'published') return;
  for (const field of ['tagline_i18n', 'free_tier_limits_i18n', 'pros_i18n', 'cons_i18n'] as const) {
    if (!item[field].en.length) ctx.addIssue({ code: 'custom', path: [field, 'en'], message: 'English is required to publish.' });
  }
});
export type HostingProvider = z.infer<typeof hostingSchema>;
