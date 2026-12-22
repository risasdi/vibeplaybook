import type { Item, Section } from './catalog';
import { roles } from './design-trend';

export function emptyItem(section: Section): Item {
  const common = { slug: '', sort_order: 0, status: 'draft' as const };
  const copy = { en: '', id: '' };
  if (section === 'hosting') return {
    ...common, name: '', category: 'frontend_hosting', pricing_tier: 'freemium',
    tagline_i18n: copy, free_tier_limits_i18n: copy, starting_price_usd: 0,
    supports_db: false, supports_ssr: false, setup_difficulty: 1,
    best_for_project_types: [], recommender_tags: [],
    pros_i18n: { en: [], id: [] }, cons_i18n: { en: [], id: [] }, docs_url: '',
  };
  const titled = { ...common, title_i18n: copy, description_i18n: copy };
  if (section === 'vault') return {
    ...titled, category: 'agent_rules', content: '', file_name: null, tags: [], target_tools: [],
  };
  const colors = ['#09090B', '#111114', '#FAFAFA', '#06B6D4', '#22D3EE', '#A1A1AA', '#09090B', '#27272A'];
  return {
    ...titled, summary_i18n: copy, style_category: '', website_types: [],
    color_mood: 'dark', complexity: 'beginner', is_featured: false, reference_url: null,
    preview_media_id: null, gallery_media_ids: [],
    dos_and_donts_i18n: { en: { dos: [], donts: [] }, id: { dos: [], donts: [] } },
    prompt_pack: { layoutPrompt: '', tokensPrompt: '', auditPrompt: '', usageNotes_i18n: copy },
    design_tokens: {
      palette: roles.map((role, index) => ({ role, hex: colors[index], name: role })),
      fonts: { heading: 'Inter', body: 'Inter', mono: 'JetBrains Mono' },
      radius: '0.5rem', shadow: 'none',
    },
  };
}
