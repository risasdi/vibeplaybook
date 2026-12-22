'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import { saveItem } from '@/lib/actions/catalog';
import { saveSchema, sections, type Item, type Section } from '@/lib/validators/catalog';
import { categories } from '@/lib/validators/hosting-provider';
import { snippetCategories } from '@/lib/validators/prompt-snippet';
import { statusSchema } from '@/lib/validators/shared';
import type { Locale, LocalizedText, LocalizedStringList } from '@/types/domain';
import { Check, Choice, Field, Lines, Numeric } from './Fields';
import { TokenEditor } from './TokenEditor';
import { R2ImageUploader } from './R2ImageUploader';

type Props = { section: Section; id: string | null; item: Item; preview: string | null };

function Translations({ item, set }: { item: Item; set: (item: Item) => void }) {
  const [lang, select] = useState<Locale>('en');
  const missing = 'name' in item
    ? !item.tagline_i18n.id?.trim() || !item.free_tier_limits_i18n.id?.trim() ||
      !item.pros_i18n.id?.some(v => v.trim()) || !item.cons_i18n.id?.some(v => v.trim())
    : !item.title_i18n.id?.trim() || !item.description_i18n.id?.trim() ||
      ('summary_i18n' in item && !item.summary_i18n.id?.trim());

  function field(label: string, data: LocalizedText, change: (data: LocalizedText) => void, rows?: number) {
    return <Field label={label} value={data[lang] ?? ''} rows={rows} onChange={v => change({ ...data, [lang]: v })} />;
  }
  function lines(label: string, data: LocalizedStringList, change: (data: LocalizedStringList) => void) {
    return <Lines label={label} values={data[lang] ?? []} onChange={v => change({ ...data, [lang]: v })} />;
  }

  const guidance = 'dos_and_donts_i18n' in item ? item.dos_and_donts_i18n[lang] : null;
  return (
    <section className="panel">
      <div className="tabs">
        <h2 className="mr-auto">Content</h2>
        {missing && <span className="text-xs text-accent-text">Missing ID translation</span>}
        {(['en', 'id'] as const).map(code => <button type="button" key={code} className="btn"
          aria-pressed={lang === code} onClick={() => select(code)}>{code.toUpperCase()}</button>)}
      </div>
      {'name' in item ? (
        <>
          {field('Tagline', item.tagline_i18n, tagline_i18n => set({ ...item, tagline_i18n }))}
          {field('Free tier limits', item.free_tier_limits_i18n, free_tier_limits_i18n => set({ ...item, free_tier_limits_i18n }), 3)}
          <div className="fields">
            {lines('Pros', item.pros_i18n, pros_i18n => set({ ...item, pros_i18n }))}
            {lines('Cons', item.cons_i18n, cons_i18n => set({ ...item, cons_i18n }))}
          </div>
        </>
      ) : (
        <>
          {field('Title', item.title_i18n, title_i18n => set({ ...item, title_i18n }))}
          {'summary_i18n' in item && field('Summary', item.summary_i18n, summary_i18n => set({ ...item, summary_i18n }), 2)}
          {field('Description', item.description_i18n, description_i18n => set({ ...item, description_i18n }), 4)}
          {'prompt_pack' in item && (
            <>
              <div className="fields">
                {(['dos', 'donts'] as const).map(k => (
                  <Lines key={k} label={k === 'dos' ? 'Do' : 'Avoid'} values={guidance?.[k] ?? []}
                    onChange={v => set({ ...item, dos_and_donts_i18n: { ...item.dos_and_donts_i18n,
                      [lang]: { dos: [], donts: [], ...guidance, [k]: v } } })} />
                ))}
              </div>
              {field('Usage notes', item.prompt_pack.usageNotes_i18n ?? { en: '' },
                usageNotes_i18n => set({ ...item, prompt_pack: { ...item.prompt_pack, usageNotes_i18n } }), 2)}
            </>
          )}
        </>
      )}
    </section>
  );
}

export function ItemEditor({ item: initial, section, id, preview }: Props) {
  const [item, set] = useState(initial);
  const [url, setUrl] = useState(preview);
  const [uploading, setUploading] = useState(false);
  const [pending, start] = useTransition();
  const [error, setError] = useState('');

  function save() {
    const parsed = saveSchema.safeParse({ section, id, item });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return setError(issue.path.slice(1).join(' · ').replaceAll('_', ' ') + ' — ' + issue.message);
    }
    setError('');
    start(async () => {
      const message = await saveItem(parsed.data);
      if (message) setError(message);
    });
  }

  return (
    <>
      <p className="eyebrow">{sections[section].label}</p>
      <h1>{id ? 'Edit item' : 'New Item'}</h1>
      <form className="space-y-5" onSubmit={e => { e.preventDefault(); save(); }}>
        <fieldset disabled={pending || uploading}>
          <section className="panel">
            <div className="fields">
              <Field label="Slug" value={item.slug} onChange={slug => set({ ...item, slug })} />
              <Numeric label="Sort order" value={item.sort_order} onChange={sort_order => set({ ...item, sort_order })} />
            </div>
          </section>
          <Translations item={item} set={set} />
          {'design_tokens' in item ? (
            <>
              <section className="panel">
                <h2>Classification</h2>
                <div className="fields">
                  <Field label="Style category · slug" value={item.style_category} onChange={style_category => set({ ...item, style_category })} />
                  <Choice label="Color mood" value={item.color_mood} options={['dark', 'light', 'vibrant', 'monochrome', 'warm'] as const}
                    onChange={color_mood => set({ ...item, color_mood })} />
                  <Choice label="Complexity" value={item.complexity} options={['beginner', 'intermediate', 'advanced'] as const}
                    onChange={complexity => set({ ...item, complexity })} />
                  <Field label="Reference URL (optional)" value={item.reference_url ?? ''} onChange={v => set({ ...item, reference_url: v || null })} />
                  <Lines label="Website types" values={item.website_types} onChange={website_types => set({ ...item, website_types })} />
                  <Check checked={item.is_featured} onChange={is_featured => set({ ...item, is_featured })}>Featured</Check>
                </div>
              </section>
              <R2ImageUploader id={item.preview_media_id} url={url} onBusy={setUploading}
                onChange={(preview_media_id, src) => { setUrl(src); set({ ...item, preview_media_id }); }} />
              <TokenEditor value={item.design_tokens} onChange={design_tokens => set({ ...item, design_tokens })} />
              <section className="panel">
                <h2>Prompt pack · English</h2>
                {(['layoutPrompt', 'tokensPrompt', 'auditPrompt'] as const).map(k => (
                  <Field key={k} label={k.replace('Prompt', ' prompt')} mono rows={5} value={item.prompt_pack[k]}
                    onChange={v => set({ ...item, prompt_pack: { ...item.prompt_pack, [k]: v } })} />
                ))}
              </section>
            </>
          ) : 'name' in item ? (
            <section className="panel">
              <h2>Provider details</h2>
              <div className="fields">
                <Field label="Provider name" value={item.name} onChange={name => set({ ...item, name })} />
                <Field label="Documentation URL" value={item.docs_url} onChange={docs_url => set({ ...item, docs_url })} />
                <Choice label="Category" options={categories} value={item.category} onChange={category => set({ ...item, category })} />
                <Choice label="Pricing tier" options={['free_generous', 'freemium', 'paid'] as const}
                  value={item.pricing_tier} onChange={pricing_tier => set({ ...item, pricing_tier })} />
                <Numeric label="Starting price (USD)" step={0.01} value={item.starting_price_usd}
                  onChange={starting_price_usd => set({ ...item, starting_price_usd })} />
                <Numeric label="Setup difficulty (1–5)" value={item.setup_difficulty}
                  onChange={setup_difficulty => set({ ...item, setup_difficulty })} />
                <Check checked={item.supports_ssr} onChange={supports_ssr => set({ ...item, supports_ssr })}>Supports SSR</Check>
                <Check checked={item.supports_db} onChange={supports_db => set({ ...item, supports_db })}>Supports databases</Check>
                <Lines label="Best for project types" values={item.best_for_project_types}
                  onChange={best_for_project_types => set({ ...item, best_for_project_types })} />
                <Lines label="Recommender tags" values={item.recommender_tags} onChange={recommender_tags => set({ ...item, recommender_tags })} />
              </div>
            </section>
          ) : (
            <section className="panel">
              <h2>Snippet details</h2>
              <div className="fields">
                <Choice label="Category" options={snippetCategories} value={item.category} onChange={category => set({ ...item, category })} />
                <Field label="File name (optional)" value={item.file_name ?? ''} onChange={v => set({ ...item, file_name: v || null })} />
                <Lines label="Target tools" values={item.target_tools} onChange={target_tools => set({ ...item, target_tools })} />
                <Lines label="Tags" values={item.tags} onChange={tags => set({ ...item, tags })} />
              </div>
              <Field label="Markdown or code" mono rows={16} value={item.content} onChange={content => set({ ...item, content })} />
            </section>
          )}
        </fieldset>
        <div className="sticky bottom-0 space-y-3 rounded-xl border border-border bg-surface p-3">
          {error && <p className="notice" role="alert">{error}</p>}
          <div className="tabs">
            <select className="control w-auto min-w-0 flex-1 capitalize sm:max-w-44" aria-label="Status" value={item.status}
              disabled={pending || uploading} onChange={e => set({ ...item, status: statusSchema.parse(e.target.value) })}>
              {statusSchema.options.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
            <Link className="btn ml-auto" href={'/admin/' + section}>Cancel</Link>
            <button className="btn primary" type="submit" disabled={pending || uploading}>{pending ? 'Saving…' : 'Save item'}</button>
          </div>
        </div>
      </form>
    </>
  );
}
