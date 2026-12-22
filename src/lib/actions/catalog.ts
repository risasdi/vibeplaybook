'use server';

import { revalidatePath } from 'next/cache';
import { redirect, forbidden } from 'next/navigation';
import { requireAdmin } from '@/lib/supabase/admin-guard';
import { CACHE_TAGS, invalidateDesignTrend, invalidateTag } from '@/lib/cache/tags';
import { operationSchema, saveSchema, sections, type Section } from '@/lib/validators/catalog';

function refresh(section: Section, slug: string, previous?: string) {
  if (section === 'design-trends') invalidateDesignTrend(slug, previous);
  else invalidateTag(section === 'hosting' ? CACHE_TAGS.hostingProviders : CACHE_TAGS.promptSnippets);
  revalidatePath('/admin');
  revalidatePath('/admin/' + section);
}

export async function saveItem(input: unknown) {
  const auth = await requireAdmin('action');
  if (auth.status === 401) redirect('/admin/login');
  if (auth.status === 403) forbidden();
  const parsed = saveSchema.safeParse(input);
  if (!parsed.success) return 'Review your fields and try again.';
  const { section, id, item } = parsed.data;
  const db = auth.supabase;
  const table = sections[section].table;
  let previous: string | undefined;
  if (id && section === 'design-trends') {
    const before = await db.from('design_trends').select('slug').eq('id', id).single();
    if (before.error) return 'Could not load the previous trend.';
    previous = before.data.slug;
  }
  const query = id ? db.from(table).update(item).eq('id', id)
    : section === 'hosting' ? db.from('hosting_providers').insert(item)
    : section === 'vault' ? db.from('prompt_snippets').insert(item)
    : db.from('design_trends').insert(item);
  const { error } = await query.select('slug').single();
  if (error) return error.code === '23505' ? 'That slug is already in use.' : 'Could not save the item. Check your connection and retry.';
  refresh(section, item.slug, previous);
  redirect('/admin/' + section);
}

export async function changeItem(input: unknown) {
  const auth = await requireAdmin('action');
  if (auth.status === 401) redirect('/admin/login');
  if (auth.status === 403) forbidden();
  const parsed = operationSchema.safeParse(input);
  if (!parsed.success) return 'Invalid operation.';
  const { section, id, operation } = parsed.data;
  const table = auth.supabase.from(sections[section].table);
  const query = operation === 'archive' ? table.update({ status: 'archived' }) : table.delete();
  const { data, error } = await query.eq('id', id).select('slug').single();
  if (error) return 'Could not update this item. Refresh and try again.';
  refresh(section, data.slug);
  return '';
}
