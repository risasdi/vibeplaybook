# Technical Architecture & Engineering Handoff — VibePlaybook

| Metadata | Detail |
| :--- | :--- |
| **Product** | **VibePlaybook** (MVP v1.1 — Track: `Website`, Bilingual `EN` / `ID`) |
| **Companion PRD** | `docs/PRD.md` (`v1.1 — Approved`) |
| **Companion Seed Data** | `docs/seed-content.md` |
| **Target Executor** | AI Coding Agent (Codex) & QA Engineer |
| **Stack** | Next.js 15+ (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4, `next-intl`, Zod, Supabase (PostgreSQL + `@supabase/ssr`), Cloudflare R2 (S3v3 Presigned PUT), Vercel |

---

## 1. Next.js App Router Directory Structure

```text
vibeplaybook/
├── AGENTS.md                                      # Project guardrails & coding conventions (Milestone M0)
├── next.config.ts                                 # next-intl plugin + R2 images.remotePatterns + security headers
├── tsconfig.json                                  # strict: true, path alias @/* -> ./src/*
├── vitest.config.ts                               # Unit tests for deterministic engines & token formatters
├── playwright.config.ts                           # E2E tests (bilingual routing, PRD builder, /admin auth guard)
├── .env.example                                   # Template env vars (Supabase, R2, Site URL)
├── docs/
│   ├── PRD.md
│   ├── architecture.md
│   └── seed-content.md
├── messages/
│   ├── en.json                                    # Static UI copy (English)
│   └── id.json                                    # Static UI copy (Bahasa Indonesia)
├── supabase/
│   ├── config.toml
│   ├── migrations/
│   │   └── 202612220001_initial_schema.sql        # Final DDL, FK/GIN indexes, private.is_admin(), RLS
│   └── seed.sql                                   # Initial tracks, playbooks, trends, hosting, vault (from docs/seed-content.md)
├── src/
│   ├── middleware.ts                              # Composed middleware: /admin auth guard + next-intl locale router
│   ├── i18n/
│   │   ├── routing.ts                             # locales: ['en', 'id'], defaultLocale: 'en', localePrefix: 'always'
│   │   ├── request.ts                             # next-intl getRequestConfig
│   │   └── navigation.ts                          # createNavigation(routing) -> Link, redirect, usePathname, useRouter
│   ├── app/
│   │   ├── globals.css                            # Tailwind v4 @import "tailwindcss"; @theme tokens
│   │   ├── layout.tsx                             # Root HTML shell minimal wrapper
│   │   ├── robots.ts                              # Disallow /admin and /api; allow /en and /id
│   │   ├── sitemap.ts                             # Dynamic sitemap for all locales + published design_trends slugs
│   │   ├── [locale]/
│   │   │   ├── layout.tsx                         # NextIntlClientProvider, Public Navbar, Footer, hreflang metadata
│   │   │   ├── page.tsx                           # Landing / Hub Overview
│   │   │   ├── opengraph-image.tsx                # Dynamic OG Image (Edge/Node)
│   │   │   ├── workflow/
│   │   │   │   └── page.tsx                       # Interactive 6-Stage Roadmap & localStorage Checklist
│   │   │   ├── prd-builder/
│   │   │   │   └── page.tsx                       # Deterministic Interactive PRD Builder (?style=<slug> prefill)
│   │   │   ├── design-trends/
│   │   │   │   ├── page.tsx                       # Catalog with Search, Multi-Filter (URL-synced), Track Switcher
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx                   # Detail: 16:9 Preview, Tokens (CSS/Tailwind/shadcn), Prompt Pack
│   │   │   ├── deploy/
│   │   │   │   └── page.tsx                       # Tabs: Hosting Matrix | Interactive Recommender | Zero-to-Live Playbook
│   │   │   └── vault/
│   │   │       └── page.tsx                       # Prompt & Setup Vault (Search, Filter, Copy, Download)
│   │   ├── admin/                                 # Non-localized (English-only UI), X-Robots-Tag: noindex
│   │   │   ├── layout.tsx                         # Admin Shell (Sidebar, Owner Info, Sign Out) + Server Auth Check
│   │   │   ├── login/
│   │   │   │   └── page.tsx                       # Supabase Email/Password Login
│   │   │   ├── page.tsx                           # Overview Stats (Published vs Draft for 3 organic entities)
│   │   │   ├── design-trends/
│   │   │   │   ├── page.tsx                       # List + status filter + quick actions
│   │   │   │   ├── new/page.tsx                   # Create Design Trend + R2 Uploader + EN/ID Tabs + Tokens/Prompts
│   │   │   │   └── [id]/page.tsx                  # Edit Design Trend
│   │   │   ├── hosting/
│   │   │   │   ├── page.tsx                       # List Hosting Providers
│   │   │   │   ├── new/page.tsx                   # Create Hosting Provider
│   │   │   │   └── [id]/page.tsx                  # Edit Hosting Provider
│   │   │   └── vault/
│   │   │       ├── page.tsx                       # List Prompt Snippets
│   │   │       ├── new/page.tsx                   # Create Prompt Snippet
│   │   │       └── [id]/page.tsx                  # Edit Prompt Snippet
│   │   └── api/
│   │       └── admin/
│   │           ├── upload-url/
│   │           │   └── route.ts                   # POST: Validate Admin + MIME/Size -> Return R2 Presigned PUT URL
│   │           └── media/
│   │               └── [id]/route.ts              # DELETE: Validate Admin -> Delete R2 Object + media_assets row
│   ├── components/
│   │   ├── ui/                                    # Radix / shadcn primitives (Button, Tabs, Dialog, Badge, Input, Toast)
│   │   ├── layout/                                # PublicHeader, LanguageSwitcher, TrackBadge, Footer, AdminSidebar
│   │   ├── workflow/                              # WorkflowBoard, StageCard, LocalProjectSelector
│   │   ├── prd-builder/                           # PrdBuilderWorkspace, PrdFormSteps, MarkdownPreview, ExportToolbar
│   │   ├── design-trends/                         # TrendFilters, TrendCard, TokenInspector, PromptPackTabs
│   │   ├── deploy/                                # HostingMatrixTable, StackRecommender, DeployPlaybookChecklist
│   │   ├── vault/                                 # VaultExplorer, SnippetCard, CodeCopyBlock
│   │   └── admin/                                 # R2ImageUploader, BilingualFieldTabs, DesignTokenEditor, StatusBadge
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts                          # createBrowserClient (client components, minimal use)
│   │   │   ├── server.ts                          # createServerClient (cookie-aware for auth/admin)
│   │   │   ├── public.ts                          # Cookie-less anon client for ISR/cached public reads
│   │   │   └── admin-guard.ts                     # requireAdmin(): getUser() + admin_profiles check (401/403)
│   │   ├── r2/
│   │   │   ├── client.ts                          # S3Client configured for Cloudflare R2 endpoint
│   │   │   └── presign.ts                         # Generate key, validate MIME/size, create PutObjectCommand URL
│   │   ├── cache/
│   │   │   └── tags.ts                            # Exact CACHE_TAGS constants & revalidate helpers
│   │   ├── i18n/
│   │   │   └── localized.ts                       # tField() & tList() helpers with automatic EN fallback
│   │   ├── design-tokens/
│   │   │   └── formatters.ts                      # Deterministic generators: CSS :root, Tailwind v4 @theme, shadcn/ui CSS
│   │   ├── prd-generator/
│   │   │   └── generate-prd.ts                    # Pure deterministic PRD.md builder (EN & ID templates)
│   │   ├── hosting-recommender/
│   │   │   └── recommend-stack.ts                 # Pure deterministic scoring engine over hosting_providers
│   │   ├── validators/
│   │   │   ├── design-trend.ts                    # Zod schemas (shared by Admin form & Server Actions)
│   │   │   ├── hosting-provider.ts
│   │   │   ├── prompt-snippet.ts
│   │   │   └── prd-builder.ts
│   │   ├── queries/                               # Cached read functions (unstable_cache with CACHE_TAGS)
│   │   │   ├── tracks.ts
│   │   │   ├── design-trends.ts
│   │   │   ├── hosting.ts
│   │   │   ├── playbooks.ts
│   │   │   └── vault.ts
│   │   └── actions/                               # Admin-only Server Actions (requireAdmin + Zod + revalidateTag)
│   │       ├── auth.ts
│   │       ├── design-trends.ts
│   │       ├── hosting.ts
│   │       └── vault.ts
│   └── types/
│       ├── database.ts                            # Auto-generated via `supabase gen types typescript`
│       └── domain.ts                              # Core application TypeScript contracts (Section 3)
└── tests/
    ├── unit/
    │   ├── generate-prd.test.ts
    │   ├── recommend-stack.test.ts
    │   └── token-formatters.test.ts
    └── e2e/
        ├── public-flows.spec.ts
        └── admin-auth-guard.spec.ts
```

### Key Middleware & Caching Rules
1. **Middleware Routing (`src/middleware.ts`):**
   - Requests matching `/api/*`, `/_next/*`, `/robots.txt`, `/sitemap.xml`, or static assets skip `next-intl`.
   - Requests matching `/admin/*`:
     - Skip `next-intl` (Admin UI is strictly English-only).
     - Refresh Supabase session cookies via `@supabase/ssr`.
     - If path is NOT `/admin/login` and `supabase.auth.getUser()` returns no user, redirect to `/admin/login`.
     - Attach header `X-Robots-Tag: noindex, nofollow`.
   - All other requests pass through `createMiddleware(routing)` from `next-intl`, redirecting `/` → `/en` or `/id`.
2. **Public Caching vs. Cookie-Aware Client:**
   - Public catalog queries (`src/lib/queries/*`) MUST use `src/lib/supabase/public.ts` (anon key, **no cookies**) wrapped with Next.js `unstable_cache(..., { tags: [...] })` so pages remain static/ISR-eligible and do not opt into dynamic rendering.
   - Admin reads and all mutations MUST use `src/lib/supabase/server.ts` (cookie-aware) and call `requireAdmin()` before touching Supabase.

---

## 2. Final SQL Migration (`supabase/migrations/202612220001_initial_schema.sql`)

Desain migrasi ini mematuhi **Supabase Postgres Best Practices**:
- Helper `private.is_admin()` ditempatkan pada schema `private` (tidak terekspose sebagai PostgREST RPC publik), menggunakan `SECURITY DEFINER` + `SET search_path = ''`, dan dipanggil melalui `(select private.is_admin())` pada seluruh RLS policy agar dievaluasi sekali per statement (*initPlan caching*).
- Seluruh kolom Foreign Key (termasuk `track_id` pada junction tables) memiliki B-Tree index eksplisit.
- RLS diaktifkan pada **100% tabel** dengan pendekatan *default-deny*.

```sql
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
```

### Post-Migration Verification Checklist (For Codex)
1. Pastikan seluruh 10 tabel di schema `public` memiliki `relrowsecurity = true`.
2. Uji akses `anon` ke `design_trends` yang berstatus `draft` → wajib mengembalikan `0 rows`.
3. Uji `INSERT` oleh authenticated user yang **tidak** ada di `admin_profiles` → wajib gagal dengan RLS violation (`42501`).
4. Buat user owner di Supabase Auth lalu sisipkan 1 baris ke `public.admin_profiles (user_id, role, display_name)` via service role / SQL Editor.

---

## 3. Core TypeScript Contracts (`src/types/domain.ts`)

```ts
// =============================================================================
// 1. Localization Contracts
// =============================================================================

export type Locale = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id?: string;
}

export interface LocalizedStringList {
  en: string[];
  id?: string[];
}

export type PublishStatus = 'draft' | 'published' | 'archived';
export type TrackStatus = 'active' | 'coming_soon' | 'archived';

/** Fallback helper: src/lib/i18n/localized.ts */
export function tField(field: LocalizedText, locale: Locale): string {
  const localized = locale === 'id' ? field.id?.trim() : field.en.trim();
  return localized && localized.length > 0 ? localized : field.en;
}

// =============================================================================
// 2. Design Tokens & Prompt Pack Contracts
// =============================================================================

export type ColorTokenRole =
  | 'background'
  | 'surface'
  | 'text'
  | 'textMuted'
  | 'primary'
  | 'primaryForeground'
  | 'accent'
  | 'border';

export interface ColorToken {
  name: string;        // e.g. "Canvas Ink", "Signal Vermilion"
  hex: string;         // Strict 6-digit hex: /^#[0-9A-Fa-f]{6}$/
  role: ColorTokenRole;
}

export interface FontPairing {
  heading: string;     // e.g. "Space Grotesk"
  body: string;        // e.g. "Inter"
  mono: string;        // e.g. "JetBrains Mono"
  googleFontsUrl?: string;
}

export interface DesignTokens {
  palette: ColorToken[]; // Minimum 5 core roles: background, surface, text, primary, accent
  fonts: FontPairing;
  radius: string;        // e.g. "0px", "0.5rem", "1rem"
  shadow: string;        // e.g. "none", "0 1px 2px rgba(0,0,0,0.06)", "4px 4px 0 #000000"
  /** Optional custom overrides; if omitted, deterministically generated by src/lib/design-tokens/formatters.ts */
  cssVariables?: string;
  tailwindSnippet?: string;
}

export interface PromptPack {
  layoutPrompt: string;        // Technical English prompt for initial page layout
  tokensPrompt: string;        // Technical English prompt for applying tokens & components
  auditPrompt: string;         // Technical English prompt for visual critique & polish
  usageNotes_i18n?: LocalizedText;
}

export interface DosAndDontsI18n {
  en: { dos: string[]; donts: string[] };
  id?: { dos: string[]; donts: string[] };
}

export type ColorMood = 'dark' | 'light' | 'vibrant' | 'monochrome' | 'warm';
export type ComplexityLevel = 'beginner' | 'intermediate' | 'advanced';

// =============================================================================
// 3. Deploy Playbook Contracts (Consistent LocalizedText Checklist)
// =============================================================================

export type DeployStageKey =
  | 'github_setup'
  | 'env_vars'
  | 'deployment'
  | 'domain_dns'
  | 'production_seo';

export interface DeployPlaybookStep {
  order: number;
  title: LocalizedText;
  body: LocalizedText;         // Markdown content
  codeSnippet?: {
    fileName?: string;
    language: string;
    code: string;
  };
}

export interface DeployChecklistItem {
  key: string;                 // Stable key for localStorage persistence, e.g. "seo_robots_txt"
  label: LocalizedText;        // { en: "...", id: "..." }
  isCritical: boolean;
}

// =============================================================================
// 4. Deterministic PRD Builder Contract
// =============================================================================

export type WebsiteType =
  | 'landing-page'
  | 'portfolio'
  | 'saas-app'
  | 'content-blog'
  | 'directory-catalog'
  | 'ecommerce-lite';

export type StackPreset =
  | 'nextjs-supabase-vercel'
  | 'nextjs-static-vercel'
  | 'astro-cloudflare'
  | 'nextjs-prisma-vps';

export interface PrdBuilderInput {
  projectName: string;
  tagline: string;
  websiteType: WebsiteType;
  targetAudience: string;
  problemStatement: string;
  coreFeatures: string[];      // 3..10 bullet items
  nonGoals: string[];          // 1..6 explicit MVP guardrails
  stackPreset: StackPreset;
  deploymentTarget: 'vercel' | 'cloudflare' | 'vps-coolify';
  needsAuth: boolean;
  needsDatabase: boolean;
  needsMediaStorage: boolean;
  isBilingual: boolean;
  outputLanguage: Locale;      // Language of generated PRD.md (independent from active UI locale)
  selectedDesignTrend?: {
    slug: string;
    title: string;
    styleCategory: string;
    tokens: DesignTokens;
  } | null;
}

// =============================================================================
// 5. Interactive Hosting & Stack Recommender Contract
// =============================================================================

export type HostingCategory =
  | 'frontend_hosting'
  | 'fullstack_paas'
  | 'database_baas'
  | 'object_storage'
  | 'self_hosted_vps';

export type PricingTier = 'free_generous' | 'freemium' | 'paid';

export interface HostingRecommenderInput {
  projectType: 'static-landing' | 'nextjs-fullstack' | 'media-heavy-catalog' | 'long-running-backend';
  databaseNeed: 'none' | 'postgres-auth' | 'postgres-only';
  storageNeed: 'none' | 'images-high-egress';
  budgetMode: 'zero-dollar-mvp' | 'low-cost-scalable' | 'self-hosted-control';
}

export interface RecommendedStackSlot {
  role: 'frontend' | 'database' | 'storage' | 'all-in-one';
  providerSlug: string;
  providerName: string;
  reason: LocalizedText;
}

export interface HostingRecommendationResult {
  primary: {
    label: LocalizedText;
    estimatedMonthlyCostUsd: string; // e.g. "$0/mo (Free Tier Eligible)"
    slots: RecommendedStackSlot[];
    gotchas: LocalizedStringList;
  };
  alternative: {
    label: LocalizedText;
    estimatedMonthlyCostUsd: string;
    slots: RecommendedStackSlot[];
    gotchas: LocalizedStringList;
  };
}

// =============================================================================
// 6. localStorage Schema Keys (Versioned Client Persistence)
// =============================================================================

export const LOCAL_STORAGE_KEYS = {
  workflow: 'vibeplaybook_workflow_v1',
  prdDraft: 'vibeplaybook_prd_draft_v1',
  deployChecklist: 'vibeplaybook_deploy_checklist_v1',
} as const;
```

### Automatic `shadcn/ui` Token Derivation Rule (`src/lib/design-tokens/formatters.ts`)
Tanpa menambah input manual di CMS, fungsi `generateShadcnThemeCss(tokens: DesignTokens)` secara deterministik memetakan `tokens.palette` (berdasarkan `role`) ke blok `:root` standar `shadcn/ui`:
- `--background` ← role `background`
- `--foreground` ← role `text`
- `--card` ← role `surface` (fallback ke `background`)
- `--card-foreground` ← role `text`
- `--popover` ← role `surface`
- `--popover-foreground` ← role `text`
- `--primary` ← role `primary`
- `--primary-foreground` ← role `primaryForeground` (atau dihitung otomatis via WCAG relative luminance: `#FFFFFF` jika luminance `primary` < 0.45, selain itu `#09090B`)
- `--secondary` ← role `surface`
- `--secondary-foreground` ← role `text`
- `--muted` ← role `surface`
- `--muted-foreground` ← role `textMuted` (fallback ke `text`)
- `--accent` ← role `accent`
- `--accent-foreground` ← dihitung via kontras luminance terhadap `accent`
- `--border` & `--input` ← role `border` (fallback: blend 15% `text` pada `background`)
- `--ring` ← role `primary`
- `--radius` ← `tokens.radius`

---

## 4. Cache Revalidation (`revalidateTag`) & Cloudflare R2 Upload Flow

### 4.1 Exact `revalidateTag` Keys (`src/lib/cache/tags.ts`)

```ts
export const CACHE_TAGS = {
  tracks: 'tracks',
  designTrends: 'design-trends',
  designTrendBySlug: (slug: string) => `design-trend:${slug}`,
  hostingProviders: 'hosting-providers',
  deployPlaybooks: 'deploy-playbooks',
  promptSnippets: 'prompt-snippets',
} as const;
```

| Server Action Mutation (in `src/lib/actions/*`) | Exact `revalidateTag` Calls | Extra `revalidatePath` |
| :--- | :--- | :--- |
| Create / Update / Delete / Publish `design_trends` | `CACHE_TAGS.designTrends`, `CACHE_TAGS.designTrendBySlug(slug)` (plus `oldSlug` jika slug berubah) | `/sitemap.xml` |
| Create / Update / Delete / Publish `hosting_providers` | `CACHE_TAGS.hostingProviders` | — |
| Create / Update / Delete / Publish `prompt_snippets` | `CACHE_TAGS.promptSnippets` | — |

> Catatan: `product_tracks` dan `deploy_playbooks` dikelola via SQL seed/migration pada MVP; keduanya tetap dibaca dengan `CACHE_TAGS.tracks` dan `CACHE_TAGS.deployPlaybooks` serta `revalidate: 3600` (1 jam) agar siap ketika UI CRUD-nya ditambahkan di v1.1.

---

### 4.2 Cloudflare R2 Presigned PUT URL Flow

```mermaid
sequenceDiagram
    participant B as Admin Browser (/admin)
    participant API as POST /api/admin/upload-url
    participant Auth as Supabase Auth + admin_profiles
    participant R2 as Cloudflare R2 Bucket
    participant SA as Server Action (Save Entity)
    participant DB as Supabase PostgreSQL

    B->>API: POST { filename, contentType, sizeBytes, width?, height? }
    API->>Auth: requireAdmin() -> getUser() + admin_profiles check
    Auth-->>API: OK (owner/admin userId)
    API->>API: Validate MIME (png/jpeg/webp/avif) & size <= 5MB
    API->>API: Generate key: trends/{yyyy}/{mm}/{uuid}.{ext}
    API-->>B: 200 { uploadUrl (60s TTL), r2Key, publicUrl }
    B->>R2: Direct HTTP PUT (uploadUrl, Content-Type, file binary)
    R2-->>B: 200 OK
    B->>SA: Save media_assets row + attach preview_media_id to design_trend
    SA->>DB: INSERT media_assets + UPSERT design_trends (RLS verified)
    SA->>SA: revalidateTag('design-trends') & design-trend:{slug}
    SA-->>B: 200 OK (Preview live via NEXT_PUBLIC_R2_PUBLIC_URL)
```

### 4.3 R2 Endpoint Contracts & Security Config

1. **`POST /api/admin/upload-url`**
   - **Auth:** Wajib lulus `requireAdmin()` (mengembalikan `401` jika belum login, `403` jika bukan `owner`/`admin`).
   - **Request Body (Zod validated):**
     ```json
     {
       "contentType": "image/webp",
       "sizeBytes": 412890,
       "folder": "trends"
     }
     ```
   - **Validation Rules:**
     - `contentType` ∈ `['image/png', 'image/jpeg', 'image/webp', 'image/avif']`
     - `1 <= sizeBytes <= 5_242_880` (`5 MB`)
     - `folder` ∈ `['trends']` (whitelist ketat, anti path-traversal)
   - **Response (`200 OK`):**
     ```json
     {
       "uploadUrl": "https://<account>.r2.cloudflarestorage.com/<bucket>/trends/2026/12/<uuid>.webp?X-Amz-...",
       "r2Key": "trends/2026/12/<uuid>.webp",
       "publicUrl": "https://media.vibeplaybook.dev/trends/2026/12/<uuid>.webp",
       "expiresInSeconds": 60
     }
     ```
   - **Presign Parameters:** `PutObjectCommand` wajib mengikat `Bucket`, `Key`, `ContentType`, dan `ContentLength` agar ukuran & tipe file tidak dapat dimanipulasi di sisi browser.

2. **`DELETE /api/admin/media/[id]`**
   - **Auth:** Wajib lulus `requireAdmin()`.
   - **Flow:** Ambil `r2_key` dari `media_assets` → jalankan `DeleteObjectCommand` ke R2 → hapus baris dari `media_assets` (`design_trends.preview_media_id` otomatis menjadi `NULL` via `ON DELETE SET NULL`).

3. **Cloudflare R2 Bucket CORS Policy (Wajib dikonfigurasi di Dashboard R2):**
   ```json
   [
     {
       "AllowedOrigins": [
         "http://localhost:3000",
         "https://vibeplaybook.dev",
         "https://*.vercel.app"
       ],
       "AllowedMethods": ["PUT", "HEAD"],
       "AllowedHeaders": ["Content-Type", "Content-Length"],
       "MaxAgeSeconds": 3600
     }
   ]
   ```

4. **Next.js Image Optimization (`next.config.ts`):**
   - Tambahkan hostname dari `NEXT_PUBLIC_R2_PUBLIC_URL` ke `images.remotePatterns` (`protocol: 'https'`) agar seluruh preview 16:9 teroptimasi via `next/image` dengan rasio tetap (`aspect-video` / `1600x900`).
