import 'server-only';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { requireAdminPage } from '@/lib/supabase/admin-guard';
import { sectionSchema, sections } from '@/lib/validators/catalog';
import { localized, statusSchema } from '@/lib/validators/shared';
import { tField } from '@/lib/i18n/localized';

export function getSection(name: string) {
  const result = sectionSchema.safeParse(name);
  if (!result.success) notFound();
  return result.data;
}

export async function overview() {
  const { supabase } = await requireAdminPage();
  return Promise.all(sectionSchema.options.map(async section => {
    const count = async (status: 'draft' | 'published') => {
      const result = await supabase.from(sections[section].table)
        .select('id', { count: 'exact', head: true }).eq('status', status);
      if (result.error) throw new Error('Unable to load catalog statistics.');
      return result.count ?? 0;
    };
    const [published, drafts] = await Promise.all([count('published'), count('draft')]);
    return { section, published, drafts };
  }));
}

export async function listItems(name: string, filter: unknown) {
  const { supabase } = await requireAdminPage();
  const section = getSection(name);
  const status = statusSchema.safeParse(filter).data;
  const select = section === 'hosting'
    ? supabase.from('hosting_providers').select('id, name, slug, status, tagline_i18n')
    : supabase.from(sections[section].table).select('id, title_i18n, slug, status');
  const query = status ? select.eq('status', status) : select;
  const { data, error } = await query.order('sort_order').order('slug');
  if (error) throw new Error('Unable to load catalog items.');
  const items = data.map(row => {
    const copy = localized.parse('name' in row ? row.tagline_i18n : row.title_i18n);
    return {
      id: row.id, slug: row.slug, status: row.status,
      title: 'name' in row ? row.name : tField(copy, 'en') || row.slug,
      missing: !copy.id,
    };
  });
  return { section, status, items };
}

export async function loadItem(name: string, key: string) {
  const { supabase } = await requireAdminPage();
  const section = getSection(name);
  const id = z.uuid().safeParse(key);
  if (!id.success) notFound();
  const config = sections[section];
  const { data, error } = await supabase.from(config.table).select('*').eq('id', id.data).maybeSingle();
  if (error) throw new Error('Could not load this item.');
  if (!data) notFound();
  const fields = Object.fromEntries(Object.entries(data).filter(([k]) => !['id', 'created_at', 'updated_at'].includes(k)));
  // Some PostgreSQL adapters serialize numeric(8,2) as a decimal string.
  if (section === 'hosting' && typeof fields.starting_price_usd === 'string') {
    fields.starting_price_usd = Number(z.string().regex(/^\d+(?:\.\d{1,2})?$/).parse(fields.starting_price_usd));
  }
  const item = config.schema.parse(fields);
  let preview = null;
  if ('preview_media_id' in item && item.preview_media_id) {
    const media = await supabase.from('media_assets').select('public_url').eq('id', item.preview_media_id).single();
    if (media.error) throw new Error('Could not load the preview.');
    preview = media.data.public_url;
  }
  return { section, id: data.id, item, preview };
}
