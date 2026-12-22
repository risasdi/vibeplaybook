-- =============================================================================
-- VibePlaybook — Initial Schema Migration (MVP v1.1)
-- File: supabase/migrations/202612220001_initial_schema.sql
-- =============================================================================

-- 1. Extensions & Private Schema
create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

create schema if not exists private;
grant usage on schema private to anon, authenticated;

-- 2. Shared Trigger Function for updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =============================================================================
-- 3. Core Tables
-- =============================================================================

-- 3.1 Admin Profiles (Owner / Admin RBAC — Future-proof for Phase 2 public auth)
create table public.admin_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'admin')),
  display_name text,
  created_at timestamptz not null default now()
);

-- 3.2 Private Admin Helper (Not exposed via PostgREST public schema)
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_profiles
    where user_id = (select auth.uid())
      and role in ('owner', 'admin')
  );
$$;

revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

-- 3.3 Product Tracks (Modular vertical taxonomy: website active; others coming_soon)
create table public.product_tracks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_i18n jsonb not null check (jsonb_typeof(name_i18n) = 'object' and name_i18n ? 'en'),
  description_i18n jsonb not null check (jsonb_typeof(description_i18n) = 'object' and description_i18n ? 'en'),
  icon_name text not null,
  status text not null default 'coming_soon' check (status in ('active', 'coming_soon', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3.4 Media Assets (Cloudflare R2 Object Registry)
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  r2_key text not null unique,
  public_url text not null,
  mime_type text not null check (mime_type in ('image/png', 'image/jpeg', 'image/webp', 'image/avif')),
  size_bytes integer not null check (size_bytes > 0 and size_bytes <= 5242880),
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  alt_text_i18n jsonb not null default '{"en":""}'::jsonb check (jsonb_typeof(alt_text_i18n) = 'object'),
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

-- 3.5 Design Trends & Prompt Database
create table public.design_trends (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_i18n jsonb not null check (jsonb_typeof(title_i18n) = 'object' and title_i18n ? 'en'),
  summary_i18n jsonb not null check (jsonb_typeof(summary_i18n) = 'object' and summary_i18n ? 'en'),
  description_i18n jsonb not null check (jsonb_typeof(description_i18n) = 'object' and description_i18n ? 'en'),
  style_category text not null,
  website_types text[] not null default '{}',
  color_mood text not null check (color_mood in ('dark', 'light', 'vibrant', 'monochrome', 'warm')),
  complexity text not null check (complexity in ('beginner', 'intermediate', 'advanced')),
  preview_media_id uuid references public.media_assets (id) on delete set null,
  gallery_media_ids uuid[] not null default '{}',
  design_tokens jsonb not null check (jsonb_typeof(design_tokens) = 'object'),
  prompt_pack jsonb not null check (jsonb_typeof(prompt_pack) = 'object'),
  dos_and_donts_i18n jsonb not null default '{"en":{"dos":[],"donts":[]},"id":{"dos":[],"donts":[]}}'::jsonb
    check (jsonb_typeof(dos_and_donts_i18n) = 'object'),
  reference_url text,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3.6 Hosting & Infrastructure Providers
create table public.hosting_providers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null check (
    category in ('frontend_hosting', 'fullstack_paas', 'database_baas', 'object_storage', 'self_hosted_vps')
  ),
  tagline_i18n jsonb not null check (jsonb_typeof(tagline_i18n) = 'object' and tagline_i18n ? 'en'),
  pricing_tier text not null check (pricing_tier in ('free_generous', 'freemium', 'paid')),
  free_tier_limits_i18n jsonb not null check (jsonb_typeof(free_tier_limits_i18n) = 'object' and free_tier_limits_i18n ? 'en'),
  starting_price_usd numeric(8,2) not null default 0 check (starting_price_usd >= 0),
  supports_ssr boolean not null default false,
  supports_db boolean not null default false,
  setup_difficulty smallint not null check (setup_difficulty between 1 and 5),
  best_for_project_types text[] not null default '{}',
  recommender_tags text[] not null default '{}',
  pros_i18n jsonb not null check (jsonb_typeof(pros_i18n) = 'object' and pros_i18n ? 'en'),
  cons_i18n jsonb not null check (jsonb_typeof(cons_i18n) = 'object' and cons_i18n ? 'en'),
  docs_url text not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3.7 Deploy Playbooks (Zero-to-Live Stages & SEO Checklist — Managed via SQL Seed in MVP)
create table public.deploy_playbooks (
  id uuid primary key default gen_random_uuid(),
  track_id uuid not null references public.product_tracks (id) on delete cascade,
  slug text not null unique,
  stage_key text not null check (
    stage_key in ('github_setup', 'env_vars', 'deployment', 'domain_dns', 'production_seo')
  ),
  title_i18n jsonb not null check (jsonb_typeof(title_i18n) = 'object' and title_i18n ? 'en'),
  summary_i18n jsonb not null check (jsonb_typeof(summary_i18n) = 'object' and summary_i18n ? 'en'),
  steps_i18n jsonb not null check (jsonb_typeof(steps_i18n) = 'array'),
  checklist_items_i18n jsonb not null check (jsonb_typeof(checklist_items_i18n) = 'array'),
  sort_order integer not null default 0,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3.8 Prompt & Setup Vault Snippets
create table public.prompt_snippets (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_i18n jsonb not null check (jsonb_typeof(title_i18n) = 'object' and title_i18n ? 'en'),
  description_i18n jsonb not null check (jsonb_typeof(description_i18n) = 'object' and description_i18n ? 'en'),
  category text not null check (
    category in ('agent_rules', 'qa_responsive', 'mcp_setup', 'ui_refinement', 'seo_audit')
  ),
  content text not null,
  file_name text,
  target_tools text[] not null default '{}',
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3.9 Modular Junction Tables (Many-to-Many Track Mapping)
create table public.design_trend_tracks (
  design_trend_id uuid not null references public.design_trends (id) on delete cascade,
  track_id uuid not null references public.product_tracks (id) on delete cascade,
  primary key (design_trend_id, track_id)
);

create table public.hosting_provider_tracks (
  hosting_provider_id uuid not null references public.hosting_providers (id) on delete cascade,
  track_id uuid not null references public.product_tracks (id) on delete cascade,
  primary key (hosting_provider_id, track_id)
);

create table public.prompt_snippet_tracks (
  prompt_snippet_id uuid not null references public.prompt_snippets (id) on delete cascade,
  track_id uuid not null references public.product_tracks (id) on delete cascade,
  primary key (prompt_snippet_id, track_id)
);

-- =============================================================================
-- 4. Updated-At Triggers
-- =============================================================================

create trigger trg_product_tracks_updated_at
  before update on public.product_tracks
  for each row execute function public.set_updated_at();

create trigger trg_design_trends_updated_at
  before update on public.design_trends
  for each row execute function public.set_updated_at();

create trigger trg_hosting_providers_updated_at
  before update on public.hosting_providers
  for each row execute function public.set_updated_at();

create trigger trg_deploy_playbooks_updated_at
  before update on public.deploy_playbooks
  for each row execute function public.set_updated_at();

create trigger trg_prompt_snippets_updated_at
  before update on public.prompt_snippets
  for each row execute function public.set_updated_at();

-- =============================================================================
-- 5. Indexes (Foreign Keys, Filters, Sorting, Array GIN, Bilingual Search)
-- =============================================================================

-- Foreign key indexes (explicit per Postgres best practices)
create index media_assets_uploaded_by_idx on public.media_assets (uploaded_by);
create index design_trends_preview_media_id_idx on public.design_trends (preview_media_id);
create index deploy_playbooks_track_id_idx on public.deploy_playbooks (track_id);
create index design_trend_tracks_track_id_idx on public.design_trend_tracks (track_id);
create index hosting_provider_tracks_track_id_idx on public.hosting_provider_tracks (track_id);
create index prompt_snippet_tracks_track_id_idx on public.prompt_snippet_tracks (track_id);

-- Listing, status & filter B-Tree indexes
create index product_tracks_status_sort_idx on public.product_tracks (status, sort_order);
create index design_trends_status_sort_idx on public.design_trends (status, sort_order);
create index design_trends_filters_idx on public.design_trends (style_category, color_mood, complexity)
  where status = 'published';
create index design_trends_featured_idx on public.design_trends (is_featured, sort_order)
  where status = 'published';
create index hosting_providers_status_cat_idx on public.hosting_providers (status, category, pricing_tier, sort_order);
create index deploy_playbooks_track_status_sort_idx on public.deploy_playbooks (track_id, status, sort_order);
create index prompt_snippets_status_cat_sort_idx on public.prompt_snippets (status, category, sort_order);

-- Array GIN indexes
create index design_trends_website_types_gin on public.design_trends using gin (website_types);
create index hosting_providers_best_for_gin on public.hosting_providers using gin (best_for_project_types);
create index hosting_providers_tags_gin on public.hosting_providers using gin (recommender_tags);
create index prompt_snippets_tools_gin on public.prompt_snippets using gin (target_tools);
create index prompt_snippets_tags_gin on public.prompt_snippets using gin (tags);

-- Bilingual trigram search indexes (fast ILIKE <= 200ms)
create index design_trends_title_en_trgm on public.design_trends using gin ((title_i18n->>'en') gin_trgm_ops);
create index design_trends_title_id_trgm on public.design_trends using gin ((title_i18n->>'id') gin_trgm_ops);
create index prompt_snippets_title_en_trgm on public.prompt_snippets using gin ((title_i18n->>'en') gin_trgm_ops);
create index prompt_snippets_title_id_trgm on public.prompt_snippets using gin ((title_i18n->>'id') gin_trgm_ops);

-- =============================================================================
-- 6. Row-Level Security (Default Deny on 100% of Tables)
-- =============================================================================

alter table public.admin_profiles enable row level security;
alter table public.product_tracks enable row level security;
alter table public.media_assets enable row level security;
alter table public.design_trends enable row level security;
alter table public.hosting_providers enable row level security;
alter table public.deploy_playbooks enable row level security;
alter table public.prompt_snippets enable row level security;
alter table public.design_trend_tracks enable row level security;
alter table public.hosting_provider_tracks enable row level security;
alter table public.prompt_snippet_tracks enable row level security;

-- 6.1 admin_profiles: Authenticated user can only read their own profile row; mutations via service_role/SQL only
create policy "admin_profiles_select_self"
  on public.admin_profiles for select
  to authenticated
  using (user_id = (select auth.uid()));

-- 6.2 product_tracks
create policy "product_tracks_public_select"
  on public.product_tracks for select
  to anon, authenticated
  using (status in ('active', 'coming_soon') or (select private.is_admin()));

create policy "product_tracks_admin_write"
  on public.product_tracks for all
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- 6.3 media_assets
create policy "media_assets_public_select"
  on public.media_assets for select
  to anon, authenticated
  using (true);

create policy "media_assets_admin_insert"
  on public.media_assets for insert
  to authenticated
  with check ((select private.is_admin()));

create policy "media_assets_admin_update"
  on public.media_assets for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "media_assets_admin_delete"
  on public.media_assets for delete
  to authenticated
  using ((select private.is_admin()));

-- 6.4 design_trends
create policy "design_trends_public_select"
  on public.design_trends for select
  to anon, authenticated
  using (status = 'published' or (select private.is_admin()));

create policy "design_trends_admin_insert"
  on public.design_trends for insert
  to authenticated
  with check ((select private.is_admin()));

create policy "design_trends_admin_update"
  on public.design_trends for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "design_trends_admin_delete"
  on public.design_trends for delete
  to authenticated
  using ((select private.is_admin()));

-- 6.5 hosting_providers
create policy "hosting_providers_public_select"
  on public.hosting_providers for select
  to anon, authenticated
  using (status = 'published' or (select private.is_admin()));

create policy "hosting_providers_admin_insert"
  on public.hosting_providers for insert
  to authenticated
  with check ((select private.is_admin()));

create policy "hosting_providers_admin_update"
  on public.hosting_providers for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "hosting_providers_admin_delete"
  on public.hosting_providers for delete
  to authenticated
  using ((select private.is_admin()));

-- 6.6 deploy_playbooks
create policy "deploy_playbooks_public_select"
  on public.deploy_playbooks for select
  to anon, authenticated
  using (status = 'published' or (select private.is_admin()));

create policy "deploy_playbooks_admin_insert"
  on public.deploy_playbooks for insert
  to authenticated
  with check ((select private.is_admin()));

create policy "deploy_playbooks_admin_update"
  on public.deploy_playbooks for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "deploy_playbooks_admin_delete"
  on public.deploy_playbooks for delete
  to authenticated
  using ((select private.is_admin()));

-- 6.7 prompt_snippets
create policy "prompt_snippets_public_select"
  on public.prompt_snippets for select
  to anon, authenticated
  using (status = 'published' or (select private.is_admin()));

create policy "prompt_snippets_admin_insert"
  on public.prompt_snippets for insert
  to authenticated
  with check ((select private.is_admin()));

create policy "prompt_snippets_admin_update"
  on public.prompt_snippets for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "prompt_snippets_admin_delete"
  on public.prompt_snippets for delete
  to authenticated
  using ((select private.is_admin()));

-- 6.8 Junction Tables
create policy "design_trend_tracks_public_select"
  on public.design_trend_tracks for select
  to anon, authenticated
  using (true);

create policy "design_trend_tracks_admin_write"
  on public.design_trend_tracks for all
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "hosting_provider_tracks_public_select"
  on public.hosting_provider_tracks for select
  to anon, authenticated
  using (true);

create policy "hosting_provider_tracks_admin_write"
  on public.hosting_provider_tracks for all
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "prompt_snippet_tracks_public_select"
  on public.prompt_snippet_tracks for select
  to anon, authenticated
  using (true);

create policy "prompt_snippet_tracks_admin_write"
  on public.prompt_snippet_tracks for all
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- Explicit Data API grants, including projects without automatic grants.
revoke all on public.admin_profiles,
  public.product_tracks,
  public.media_assets,
  public.design_trends,
  public.hosting_providers,
  public.deploy_playbooks,
  public.prompt_snippets,
  public.design_trend_tracks,
  public.hosting_provider_tracks,
  public.prompt_snippet_tracks from anon, authenticated, public;
grant select on public.admin_profiles to authenticated;
grant select on
  public.product_tracks,
  public.media_assets,
  public.design_trends,
  public.hosting_providers,
  public.deploy_playbooks,
  public.prompt_snippets,
  public.design_trend_tracks,
  public.hosting_provider_tracks,
  public.prompt_snippet_tracks to anon, authenticated;
grant insert, update, delete on
  public.product_tracks,
  public.media_assets,
  public.design_trends,
  public.hosting_providers,
  public.deploy_playbooks,
  public.prompt_snippets,
  public.design_trend_tracks,
  public.hosting_provider_tracks,
  public.prompt_snippet_tracks to authenticated;

-- Attach new CMS items to the MVP track in the same transaction as the insert.
create function private.attach_website_track()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  website_id uuid;
begin
  select id into strict website_id from public.product_tracks where slug = 'website';
  case tg_table_name
    when 'design_trends' then
      insert into public.design_trend_tracks values (new.id, website_id);
    when 'hosting_providers' then
      insert into public.hosting_provider_tracks values (new.id, website_id);
    when 'prompt_snippets' then
      insert into public.prompt_snippet_tracks values (new.id, website_id);
  end case;
  return new;
end;
$$;

create trigger attach_website after insert on public.design_trends
  for each row execute function private.attach_website_track();
create trigger attach_website after insert on public.hosting_providers
  for each row execute function private.attach_website_track();
create trigger attach_website after insert on public.prompt_snippets
  for each row execute function private.attach_website_track();
