import { z } from 'zod';

export const extensions = {
  'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/avif': 'avif',
} as const;

export const uploadSchema = z.strictObject({
  contentType: z.enum(Object.keys(extensions) as (keyof typeof extensions)[]),
  sizeBytes: z.int().min(1).max(5_242_880),
  folder: z.literal('trends'),
});
export const keySchema = z.string().regex(/^trends\/\d{4}\/(0[1-9]|1[0-2])\/[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\.(png|jpg|webp|avif)$/);
export const mediaSchema = uploadSchema.extend({
  r2Key: keySchema,
  width: z.int().positive().max(16384),
  height: z.int().positive().max(16384),
}).refine(v => v.width * 9 === v.height * 16 && v.r2Key.endsWith('.' + extensions[v.contentType]));
export type Upload = z.infer<typeof uploadSchema>;
