import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { credentials } from '@/lib/validators/auth';
import { sections, sectionSchema, operationSchema, saveSchema } from '@/lib/validators/catalog';
import { emptyItem } from '@/lib/validators/defaults';
import { mediaSchema, uploadSchema } from '@/lib/validators/upload';
import { generateCssVariables, generateShadcnThemeCss, generateTailwindTheme } from '@/lib/design-tokens/formatters';

const seed = readFileSync('supabase/seed.sql', 'utf8').split('$seed$');
// Mirror the SQL defaults omitted by the design_trends seed insert.
const mediaDefaults = { preview_media_id: null, gallery_media_ids: [], reference_url: null };
const trend = sections['design-trends'].schema.parse({ ...mediaDefaults, ...JSON.parse(seed[3])[0] });
const hosting = sections.hosting.schema.parse(JSON.parse(seed[5])[0]);
const snippet = sections.vault.schema.parse(JSON.parse(seed[9])[0]);

describe('CMS validation', () => {
  it('accepts every organic seed record', () => {
    for (const [section, index] of [['design-trends', 3], ['hosting', 5], ['vault', 9]] as const) {
      for (const row of JSON.parse(seed[index])) {
        const item = section === 'design-trends' ? { ...mediaDefaults, ...row } : row;
        expect(saveSchema.parse({ section, id: null, item }).item).toEqual(item);
      }
    }
  });
  it('restricts admin operations to known entities and valid UUIDs', () => {
    expect(sectionSchema.safeParse('product_tracks').success).toBe(false);
    expect(operationSchema.safeParse({ section: 'vault', id: 'x', operation: 'delete' }).success).toBe(false);
    expect(operationSchema.safeParse({ section: 'hosting', id: crypto.randomUUID(), operation: 'archive' }).success).toBe(true);
    expect(saveSchema.safeParse({ section: 'hosting', id: null, item: trend }).success).toBe(false);
  });
  it('validates login without trimming the password', () => {
    expect(credentials.safeParse({ email: 'invalid', password: '' }).success).toBe(false);
    expect(credentials.parse({ email: 'admin@example.org', password: ' a ' }).password).toBe(' a ');
  });
  it('requires English to publish while allowing partially translated drafts', () => {
    const draft = { ...emptyItem('vault'), slug: 'draft' };
    expect(sections.vault.schema.safeParse(draft).success).toBe(true);
    expect(sections.vault.schema.safeParse({ ...draft, status: 'published' }).success).toBe(false);
    expect(sections.vault.schema.safeParse({ ...snippet, title_i18n: { en: 'Snippet' } }).success).toBe(true);
    expect(sections.vault.schema.safeParse({ ...snippet, file_name: '../bad' }).success).toBe(false);
    expect(sections.vault.schema.safeParse({ ...snippet, content: ' ' }).success).toBe(false);
  });
  it('enforces hosting ranges, safe URLs and English lists', () => {
    for (const patch of [{ setup_difficulty: 6 }, { starting_price_usd: -1 }, { docs_url: 'javascript:void(0)' },
      { pros_i18n: { en: [] } }, { category: 'other' }]) {
      expect(sections.hosting.schema.safeParse({ ...hosting, ...patch }).success).toBe(false);
    }
  });
  it('rejects invalid palettes, slugs and incomplete prompt packs', () => {
    const { palette } = trend.design_tokens;
    for (const patch of [{ slug: 'a/b' }, { title_i18n: { en: ' ' } }, { prompt_pack: { ...trend.prompt_pack, auditPrompt: '' } },
      ...[palette.slice(0, 4), [...palette.slice(1), palette[1]], [{ ...palette[0], hex: '#fff' }, ...palette.slice(1)]]
        .map(colors => ({ design_tokens: { ...trend.design_tokens, palette: colors } }))]) {
      expect(sections['design-trends'].schema.safeParse({ ...trend, ...patch }).success).toBe(false);
    }
  });
});

it('generates CSS, Tailwind v4 and derived shadcn variables, including optional fallbacks', () => {
  const tokens = trend.design_tokens;
  expect(generateCssVariables(tokens)).toContain(':root {\n  --background: #F7F6F2;');
  expect(generateTailwindTheme(tokens)).toContain('@theme {\n  --color-background: #F7F6F2;');
  expect(generateTailwindTheme(tokens)).toContain('--font-heading: "Plus Jakarta Sans"');
  const css = generateShadcnThemeCss(tokens);
  for (const rule of ['--card: #EFECE4;', '--primary-foreground: #FFFFFF;', '--border: #D8D5CD;', '--radius: 0px;']) {
    expect(css).toContain(rule);
  }
  const fallback = generateShadcnThemeCss({ ...tokens, palette: tokens.palette.filter(c =>
    !['primaryForeground', 'border', 'textMuted'].includes(c.role)) });
  expect(fallback).toContain('--primary-foreground: #FFFFFF;');
  expect(fallback).toContain('--muted-foreground: #121212;');
  expect(fallback).toContain('--input: color-mix');
});

it('accepts only the four supported upload types and a bounded trends key', () => {
  const upload = { contentType: 'image/png', sizeBytes: 5242880, folder: 'trends' };
  for (const contentType of ['image/png', 'image/jpeg', 'image/webp', 'image/avif']) {
    expect(uploadSchema.safeParse({ ...upload, contentType }).success).toBe(true);
  }
  for (const patch of [{ contentType: 'image/svg+xml' }, { sizeBytes: 0 }, { sizeBytes: 5242881 },
    { folder: '../trends' }, { key: 'unsafe' }]) {
    expect(uploadSchema.safeParse({ ...upload, ...patch }).success).toBe(false);
  }
  const meta = { ...upload, width: 1600, height: 900, r2Key: `trends/2026/12/${crypto.randomUUID()}.png` };
  expect(mediaSchema.safeParse(meta).success).toBe(true);
  expect(mediaSchema.safeParse({ ...meta, height: 800 }).success).toBe(false);
  expect(mediaSchema.safeParse({ ...meta, r2Key: 'trends/../bad.png' }).success).toBe(false);
});
