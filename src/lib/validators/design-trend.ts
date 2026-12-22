import { z } from 'zod';
import { common, list, localized, required, slugSchema, text, url } from './shared';

export const roles = ['background', 'surface', 'text', 'primary', 'accent', 'textMuted', 'primaryForeground', 'border'] as const;
const color = z.strictObject({
  name: required.max(100),
  hex: z.string().regex(/^#[a-f0-9]{6}$/i, 'Enter a six-digit hex color.'),
  role: z.enum(roles),
});
const font = required.max(100).regex(/^[\p{L}\d ._-]+$/u);
const tokens = z.strictObject({
  palette: z.array(color).min(5).max(8).refine(colors => {
    const keys = new Set(colors.map(c => c.role));
    return keys.size === colors.length && roles.slice(0, 5).every(role => keys.has(role));
  }, 'Provide one color per role including the five core roles.'),
  fonts: z.strictObject({
    heading: font, body: font, mono: font, googleFontsUrl: url.or(z.literal('')).optional(),
  }),
  radius: required.regex(/^(?:0|\d+(?:\.\d+)?(?:px|rem|em|%))$/, 'Use a CSS length such as 8px.'),
  shadow: required.max(500).regex(/^[a-z0-9(),.%# +\-/]+$/i).refine(v => !/url\s*\(/i.test(v)),
  cssVariables: text.optional(),
  tailwindSnippet: text.optional(),
});
const guidance = z.strictObject({ dos: list, donts: list });

export const designTrendSchema = z.strictObject({
  ...common,
  title_i18n: localized, summary_i18n: localized, description_i18n: localized,
  style_category: slugSchema, website_types: list,
  color_mood: z.enum(['dark', 'light', 'vibrant', 'monochrome', 'warm']),
  complexity: z.enum(['beginner', 'intermediate', 'advanced']),
  preview_media_id: z.uuid().nullable(), gallery_media_ids: z.array(z.uuid()).max(50),
  design_tokens: tokens,
  prompt_pack: z.strictObject({
    layoutPrompt: text, tokensPrompt: text, auditPrompt: text, usageNotes_i18n: localized.optional(),
  }),
  dos_and_donts_i18n: z.strictObject({ en: guidance, id: guidance.optional() }),
  reference_url: url.nullable(), is_featured: z.boolean(),
}).superRefine((item, ctx) => {
  if (item.status !== 'published') return;
  for (const field of ['title_i18n', 'summary_i18n', 'description_i18n'] as const) {
    if (!item[field].en) ctx.addIssue({ code: 'custom', path: [field, 'en'], message: 'English is required to publish.' });
  }
  for (const field of ['layoutPrompt', 'tokensPrompt', 'auditPrompt'] as const) {
    if (!item.prompt_pack[field]) ctx.addIssue({ code: 'custom', path: ['prompt_pack', field], message: 'Required to publish.' });
  }
});

export type DesignTrend = z.infer<typeof designTrendSchema>;
