import { z } from 'zod';
import { common, list, localized } from './shared';

export const snippetCategories = ['agent_rules', 'qa_responsive', 'mcp_setup', 'ui_refinement', 'seo_audit'] as const;
export const snippetSchema = z.strictObject({
  ...common,
  title_i18n: localized, description_i18n: localized,
  category: z.enum(snippetCategories),
  content: z.string().max(200000),
  file_name: z.string().max(150).regex(/^[\w-]+(?:\.[\w-]+)*$/, 'Use a file name without folders.').nullable(),
  target_tools: list, tags: list,
}).superRefine((item, ctx) => {
  if (item.status !== 'published') return;
  for (const field of ['title_i18n', 'description_i18n'] as const) {
    if (!item[field].en) ctx.addIssue({ code: 'custom', path: [field, 'en'], message: 'English is required to publish.' });
  }
  if (!item.content.trim()) ctx.addIssue({ code: 'custom', path: ['content'], message: 'Content is required to publish.' });
});
export type PromptSnippet = z.infer<typeof snippetSchema>;
