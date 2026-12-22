import { z } from 'zod';
import { designTrendSchema } from './design-trend';
import { hostingSchema } from './hosting-provider';
import { snippetSchema } from './prompt-snippet';

export const sections = {
  'design-trends': { label: 'Design trends', table: 'design_trends', schema: designTrendSchema },
  hosting: { label: 'Hosting', table: 'hosting_providers', schema: hostingSchema },
  vault: { label: 'Prompt vault', table: 'prompt_snippets', schema: snippetSchema },
} as const;

export const sectionSchema = z.enum(['design-trends', 'hosting', 'vault']);
export type Section = z.infer<typeof sectionSchema>;
export type Item = z.infer<(typeof sections)[Section]['schema']>;
export const saveSchema = z.discriminatedUnion('section', [
  z.strictObject({ section: z.literal('design-trends'), id: z.uuid().nullable(), item: designTrendSchema }),
  z.strictObject({ section: z.literal('hosting'), id: z.uuid().nullable(), item: hostingSchema }),
  z.strictObject({ section: z.literal('vault'), id: z.uuid().nullable(), item: snippetSchema }),
]);
export const operationSchema = z.strictObject({
  section: sectionSchema, id: z.uuid(), operation: z.enum(['archive', 'delete']),
});
