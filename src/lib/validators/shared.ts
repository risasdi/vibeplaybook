import { z } from 'zod';

export const statusSchema = z.enum(['draft', 'published', 'archived']);
export const slugSchema = z.string().trim().max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words separated by hyphens.');
export const common = { slug: slugSchema, status: statusSchema, sort_order: z.int32() };
export const text = z.string().trim().max(20000);
export const required = text.min(1, 'Required');
export const localized = z.strictObject({ en: text, id: text.optional() });
export const list = z.array(z.string().trim().max(1000)).max(100).transform(values => values.filter(Boolean));
export const localizedList = z.strictObject({ en: list, id: list.optional() });
export const url = z.url({ protocol: /^https?$/ }).max(2048);
