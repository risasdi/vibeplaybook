# Product Requirements Document (PRD) — VibePlaybook

| Metadata | Detail |
| :--- | :--- |
| **Product Name** | **VibePlaybook** |
| **Document Version** | `v1.1` |
| **Status** | `Approved — Ready for Coding & QA Handoff` |
| **Author / Owner** | Product Owner & Lead Developer (Dogfooding Primary User) |
| **PRD Standard** | `github/awesome-copilot@prd` (Adapted for Full-Stack AI-Native Web Engineering) |
| **Target Scope (Current)** | Phase 1 (MVP) — Focus Track: **Website** (Modular Architecture for Multi-Track Expansion) |
| **Application Languages** | Bilingual (**English `en`** & **Bahasa Indonesia `id`**) from MVP |
| **Last Updated** | 2026-12-22 |

---

## 1. Executive Summary

### 1.1 Product Overview
**VibePlaybook** adalah platform web full-stack bertipe *evergreen playbook, workflow hub, & interactive toolkit* yang dirancang sebagai *second brain* harian bagi *vibe coder* dan developer AI-native untuk membangun produk digital dari ide mentah hingga live di production. Pada **Fase 1 (MVP)**, VibePlaybook berfokus pada alur pembuatan **Website**, sementara seluruh fondasi navigasi, taksonomi, dan skema database dirancang modular agar dapat diekspansi ke **Mobile App, SaaS, Chrome Extension, hingga AI Agent** di masa depan tanpa merombak arsitektur inti.

Proyek ini memiliki dua peran strategis:
1. **Daily Dogfooding Workspace:** Alat kerja nyata yang dipakai pemilik setiap kali memulai proyek baru (menyusun PRD, memilih referensi gaya UI + token desain + prompt pack, memantau checklist workflow, hingga memilih hosting dan mengeksekusi checklist deployment/SEO).
2. **Flagship Full-Stack Portfolio Project:** Bukti kapabilitas rekayasa perangkat lunak end-to-end (Next.js App Router, TypeScript, i18n bilingual, PostgreSQL/Supabase dengan Row-Level Security, Cloudflare R2 media pipeline, Admin CMS, dan kualitas production-grade SEO/Core Web Vitals).

### 1.2 Problem Statement
Vibe coder dan developer AI-native menghadapi fragmentasi akut saat membangun website dari nol hingga live: referensi desain UI tersebar di berbagai galeri tanpa token warna/tipografi atau prompt siap pakai, pembuatan PRD untuk AI coding agent sering tidak konsisten sehingga hasil generasi kode melebar (*scope drift*), serta keputusan hosting, DNS, dan checklist SEO production tersebar di puluhan artikel yang cepat usang. Di sisi lain, membangun portal berita harian memerlukan beban *maintenance* tinggi yang tidak berkelanjutan untuk proyek solo.

### 1.3 Proposed Solution
Membangun **VibePlaybook** sebagai platform *low-maintenance* berbasis fitur *evergreen* (Interactive Workflow Roadmap, Deterministic PRD Builder, Hosting Recommender, Zero-to-Live Playbook) yang dipadukan dengan katalog terkurasi (UI/UX Design Trends & Prompt Database, Hosting Matrix, Prompt & Setup Vault) yang dapat dikelola kapan saja melalui **Protected Admin CMS (`/admin`)** tanpa menyentuh kode atau melakukan *redeploy*, lengkap dengan dukungan **Bilingual ID-EN** sejak hari pertama.

### 1.4 Product Principles
- **Evergreen-First & Low-Maintenance:** Nilai utama berada pada *workflow*, *interactive tools*, dan *curated blueprints*—bukan arus berita harian. Konten katalog diperbarui secara organik via `/admin`.
- **Modular Multi-Track Ready:** MVP mengaktifkan track `website`, namun setiap entitas utama terhubung ke tabel `product_tracks` agar track baru (`mobile-app`, `saas`, `chrome-extension`, `ai-agent`) dapat diaktifkan melalui data, bukan refactor kode.
- **Zero-API-Cost MVP Utility:** Interactive PRD Builder bekerja secara *deterministic* di client-side (\$0 biaya token LLM, latensi < 100ms, selalu tersedia tanpa rate limit).
- **AI-Agent-Ready Outputs:** Setiap output (`PRD.md`, Design Tokens, 1-Click Prompt Pack, `AGENTS.md` snippets) diformat secara terstruktur agar langsung dapat ditempel ke AI coding/design agent (Antigravity, Cursor, Claude Code, v0, dll.).

### 1.5 Success Criteria (Measurable KPIs)

| Kategori | KPI / Metrik | Target (MVP Launch + 90 Hari) | Cara Pengukuran |
| :--- | :--- | :--- | :--- |
| **Dogfooding Adoption** | Proyek nyata yang dimulai menggunakan VibePlaybook (PRD + UI reference + deploy checklist) | >= 3 proyek personal dalam 90 hari pertama | Log penggunaan pribadi & ekspor `PRD.md` |
| **Workflow Efficiency** | Waktu penyusunan draf awal `PRD.md` terstruktur + pemilihan referensi UI & stack | <= 10 menit dari buka halaman hingga unduh `PRD.md` | Usability timing test pada alur end-to-end |
| **Performance (CWV)** | Lighthouse Score (Performance, Accessibility, Best Practices, SEO) pada halaman publik | Performance >= 90, Accessibility >= 95, Best Practices >= 95, SEO = 100 | Lighthouse CI / PageSpeed Insights (mobile & desktop) |
| **Search & Filter Latency** | Waktu respons pencarian & filter katalog UI/UX dan Hosting (dataset <= 500 entri) | <= 200ms (client/edge perceived response) | Web Vitals / Network profiling |
| **CMS Maintainability** | Waktu menambah 1 entri Design Trend baru (termasuk upload gambar R2 & publikasi bilingual) via `/admin` | <= 3 menit tanpa commit Git atau redeploy manual | Stopwatch test saat seeding konten |
| **Content Baseline (Launch)** | Jumlah konten terkurasi awal yang siap pakai di production (ID & EN) | >= 6–8 Design Trends, >= 8 Hosting Providers, >= 6–8 Prompt Vault snippets, 6 Workflow Stages, 5 Deploy Playbook stages | Query count di database production (`status = 'published'`) |

---

## 2. User Experience & Functionality

### 2.1 User Personas

#### Persona 1: Primary User — The Builder-Owner (Dogfooding)
- **Profil:** Developer / vibe coder yang rutin membangun proyek web baru (landing page, portfolio, web app, eksperimen produk) menggunakan AI coding agents.
- **Kebutuhan:** Satu workspace terpusat untuk memulai setiap proyek secara disiplin (tidak langsung *prompting* acak), memiliki referensi gaya visual + palet/font + prompt yang teruji, serta bisa menambah temuan gaya desain/prompt/hosting baru lewat CMS dalam hitungan menit.
- **Pain Points:** Lupa langkah SEO/DNS sebelum go-live; membuang waktu mencari hex color, font pairing, dan prompt UI yang konsisten setiap kali mulai proyek baru.

#### Persona 2: Secondary User — AI-Native Vibe Coder (Beginner–Intermediate)
- **Profil:** Indie hacker, desainer, atau developer pemula–menengah (Indonesia & global) yang membangun website dengan bantuan AI tools.
- **Kebutuhan:** Peta jalan visual yang jelas dari ide sampai live, generator PRD siap pakai untuk AI agent, rekomendasi hosting gratis/terjangkau yang tidak membingungkan, dan panduan deploy step-by-step.
- **Pain Points:** Kebingungan memilih stack hosting; hasil UI dari AI terasa generik karena kurang referensi gaya desain dan token yang jelas.

#### Persona 3: Portfolio Reviewer (Tech Recruiter / Engineering Manager / Client)
- **Profil:** Pengambil keputusan teknis atau klien potensial yang mengevaluasi kualitas rekayasa full-stack dalam kunjungan singkat (2–5 menit).
- **Kebutuhan:** Antarmuka yang tajam, responsif, cepat dimuat, mendukung bilingual ID-EN mulus, serta fitur interaktif nyata yang menunjukkan kedalaman arsitektur (bukan sekadar situs statis *brochureware*).
- **Pain Points:** Proyek portfolio yang lambat, *broken links*, desain klise, atau hanya berupa *CRUD to-do list* tanpa nilai guna nyata.

---

### 2.2 User Stories & Acceptance Criteria (MVP — Phase 1)

#### Module A: Interactive Vibe-Coding Workflow & Deterministic PRD Builder
- **US-A1 (Visual Roadmap & Persistent Checklist):**
  *As a vibe coder, I want to follow a 6-stage visual workflow roadmap (Idea/Discovery → PRD → Wireframe & Design System → AI Coding → QA Testing → Deployment & SEO) with interactive checklists persisted in my browser so that I never skip critical steps while building a website.*
  - **Acceptance Criteria:**
    - Menampilkan 6 tahap berurutan dengan indikator progres keseluruhan (`0%–100%`) dan progres per tahap (`X/Y completed`).
    - Setiap item checklist dapat dicentang/batal centang, memiliki tautan langsung ke modul terkait (mis. tahap PRD → `/prd-builder`, tahap Design System → `/design-trends`, tahap Deployment → `/deploy`).
    - Status checklist tersimpan otomatis di `localStorage` dengan skema versi (`vibeplaybook_workflow_v1`) dan tetap utuh setelah reload browser.
    - Tersedia fitur **Multiple Local Projects / Reset Progress** (minimal 1 tombol "Reset Checklist" dengan dialog konfirmasi + kemampuan menamai proyek aktif secara lokal).

- **US-A2 (Deterministic Interactive PRD Builder):**
  *As a builder starting a new website, I want to fill out a structured interactive form (website type, target audience, core features, tech stack, visual style, bilingual/SEO preferences) and instantly generate a standardized `PRD.md` so that I can paste or download it directly for my AI coding agent.*
  - **Acceptance Criteria:**
    - Form terstruktur (multi-step atau accordion 5 bagian) dengan validasi input wajib menggunakan Zod dan tombol **"Load Sample Project"** untuk demo cepat bagi Portfolio Reviewer.
    - Integrasi ringan dengan katalog: pengguna dapat memilih preset gaya visual yang diambil dari entri `design_trends` (beserta ringkasan token warna/font-nya) untuk disisipkan otomatis ke bagian Design Guidelines di `PRD.md`.
    - Generasi output bersifat **deterministic client-side** (< 100ms, tanpa panggilan API LLM eksternal, biaya \$0).
    - Output mendukung pemilihan bahasa hasil dokumen (`English` atau `Bahasa Indonesia`) terlepas dari bahasa UI yang sedang aktif.
    - Output mengikuti struktur PRD ramah AI coding agent (Executive Summary, User Stories & AC, Scope/Non-Goals, Design System Tokens, Technical Architecture, File/Route Outline, QA & SEO Checklist).
    - Live Markdown preview (tab *Preview* & *Raw Markdown*), tombol **1-Click Copy Markdown** (dengan feedback visual "Copied!"), dan tombol **Download `PRD.md`**.
    - Draft form otomatis tersimpan di `localStorage` agar tidak hilang jika tab tertutup.

#### Module B: UI/UX Design Trends & Prompt Database
- **US-B1 (Browse, Search & Multi-Faceted Filter):**
  *As a vibe coder, I want to search and filter curated web design styles by visual style, website type, color mood, and complexity level so that I can quickly find an aesthetic direction that fits my project.*
  - **Acceptance Criteria:**
    - Pencarian teks penuh (*debounced* <= 200ms) mencakup judul, ringkasan, dan tag dalam bahasa aktif (`en` atau `id`).
    - Filter multi-kategori mendukung kombinasi: `Style Category` (mis. Swiss Editorial, Bento Grid, Dark SaaS, Neo-Brutalism, Glassmorphism, Minimalist Portfolio), `Website Type` (Landing Page, SaaS App, Portfolio, Docs/Blog, E-Commerce), `Color Mood` (Dark, Light, Vibrant, Monochrome, Warm), dan `Complexity` (Beginner, Intermediate, Advanced).
    - State filter tersinkronisasi dengan URL query params (mis. `?mood=dark&complexity=intermediate&q=bento`) agar hasil filter bisa dibagikan via link.
    - Tersedia tombol "Clear Filters" dan *empty state* yang informatif saat tidak ada hasil yang cocok.
    - Menampilkan switcher track (badge `Website — Active` dan indikator `Coming Soon` untuk Mobile App, SaaS, Chrome Extension, AI Agent).

- **US-B2 (Design Trend Detail, Design Tokens & 1-Click Prompt Pack):**
  *As a developer, I want to open a design trend detail page to inspect high-res previews, copy CSS/Tailwind design tokens in 1 click, and copy tailored AI prompts so that I can reproduce the aesthetic consistently.*
  - **Acceptance Criteria:**
    - Halaman detail `/[locale]/design-trends/[slug]` menampilkan gambar preview resolusi tinggi rasio **16:9** (dari Cloudflare R2 dengan `next/image` optimization & aspect-ratio lock agar CLS = 0). Seluruh gambar preview 16:9 menggunakan **aset mockup original yang konsisten (dibuat sendiri / via FigCraft)** agar tampilan katalog seragam dan bebas masalah hak cipta.
    - Halaman detail juga menampilkan deskripsi karakteristik desain dan *Do's & Don'ts*.
    - Panel **Design Tokens** menampilkan:
      - Swatch palet warna interaktif (klik swatch untuk salin kode Hex individual).
      - Font pairing (Heading, Body, Mono) dengan tautan Google Fonts / Fontsource.
      - Tab kode siap salin dengan tombol 1-click copy: (1) **CSS Variables (`:root`)**, (2) **Tailwind CSS v4 `@theme` snippet**, dan (3) **`shadcn/ui` CSS Theme Variables** (`--background`, `--foreground`, `--primary`, `--card`, `--border`, `--radius`) yang **di-generate otomatis dari palet warna** di client/formatter tanpa menambah beban input manual di CMS.
    - Panel **1-Click Prompt Pack** menyediakan minimal 3 tab prompt terstruktur: (1) *Initial Page Generation Prompt*, (2) *Design System & Component Prompt*, dan (3) *Visual Polish / Critique Prompt*, masing-masing dengan tombol 1-click copy.
    - Tombol **"Use in PRD Builder"** yang mengarahkan ke `/[locale]/prd-builder?style=[slug]` dan otomatis mengisi preferensi gaya visual pada form PRD.

#### Module C: Hosting & Deployment Matrix (Zero-to-Live Guide)
- **US-C1 (Structured Hosting Comparison Matrix):**
  *As a developer evaluating deployment options, I want to compare free vs. paid hosting, BaaS, storage, and VPS providers side-by-side so that I can pick the most cost-effective infrastructure.*
  - **Acceptance Criteria:**
    - Menampilkan daftar layanan (Vercel, Cloudflare Pages/Workers, Netlify, Supabase, Cloudflare R2, Neon, Coolify/VPS, dll.) dalam tampilan tabel responsif (desktop) dan kartu perbandingan (mobile).
    - Dapat difilter berdasarkan `Category` (`Frontend Hosting`, `Full-Stack PaaS`, `Database/BaaS`, `Object Storage`, `Self-Hosted VPS`) dan `Pricing Tier` (`Free Generous`, `Freemium`, `Paid`).
    - Setiap baris menampilkan batas free tier, estimasi harga mulai, dukungan SSR/DB, tingkat kesulitan setup (`1–5`), kelebihan/kekurangan ringkas, dan tautan dokumentasi resmi.

- **US-C2 (Interactive Stack & Hosting Recommender):**
  *As a vibe coder unsure about infrastructure, I want to answer 3–4 quick questions (project type, database/storage needs, expected traffic/budget, self-host comfort) and receive a ranked stack & hosting recommendation with clear reasoning.*
  - **Acceptance Criteria:**
    - Form recommender maksimal 4 input pilihan (klik kartu/chip, tanpa ketik panjang).
    - Menghasilkan rekomendasi **Primary Stack** (Frontend + Database + Storage jika diperlukan) dan **Alternative Stack** berdasarkan *deterministic scoring rules* atas data `hosting_providers` di database.
    - Menampilkan estimasi biaya bulanan awal (mis. `\$0/mo — Free Tier Eligible`), alasan pemilihan, dan peringatan *gotcha* (mis. batas bandwidth, cold start, atau batas komersial).

- **US-C3 (Zero-to-Live Deployment & Production SEO Playbook):**
  *As a developer ready to launch, I want a step-by-step deployment playbook covering GitHub setup, Environment Variables, Custom Domain & DNS, and a Production SEO Checklist so that my site launches cleanly without configuration errors.*
  - **Acceptance Criteria:**
    - Menampilkan 5 tahap berurutan: (1) GitHub & Branch Hygiene, (2) Environment Variables & Secrets, (3) Build & Platform Deploy, (4) Custom Domain, SSL & DNS Records (`A`, `CNAME`, `TXT`), (5) Production SEO & Launch Checklist (`robots.txt`, `sitemap.xml`, Open Graph & Twitter Card, canonical URL, favicon/manifest, Core Web Vitals sanity check).
    - Checklist interaktif tersimpan di `localStorage` per proyek lokal.
    - Menyertakan snippet siap salin (contoh `robots.ts`, `sitemap.ts`, Next.js `metadata` template).

#### Module D: Prompt & Setup Vault (MVP Compact)
- **US-D1 (Curated AI Rules & Workflow Snippets):**
  *As an AI-native developer, I want to browse, filter, and copy battle-tested `AGENTS.md`/`CLAUDE.md` rule templates, responsive QA prompts, and AI/MCP setup guides so that I can configure new repositories in minutes.*
  - **Acceptance Criteria:**
    - Mendukung pencarian teks dan filter berdasarkan `Category` (`Agent Rules`, `Responsive QA`, `MCP & Tool Setup`, `UI Refinement`, `SEO Audit`) serta `Target Tool` (`Antigravity`, `Cursor`, `Claude Code`, `Universal`).
    - Menampilkan preview kode/markdown dengan *syntax highlighting*, tombol **1-Click Copy**, dan tombol **Download file** (mis. `AGENTS.md`).

#### Module E: Admin Dashboard (Protected CMS)
- **US-E1 (Owner Authentication & Route Protection):**
  *As the platform owner, I want `/admin` routes and mutation endpoints to be strictly protected by Supabase Auth + role verification so that only authorized admins can modify catalog data.*
  - **Acceptance Criteria:**
    - Akses ke `/admin/*` oleh pengguna belum login otomatis redirect ke `/admin/login`.
    - Login menggunakan Supabase Auth (Email + Password; registrasi publik dinonaktifkan di MVP).
    - Setiap Server Action / API Route mutasi memverifikasi sesi Supabase DAN mengecek keberadaan `auth.uid()` di tabel `admin_profiles` dengan `role IN ('owner', 'admin')` (ditambah enforcement RLS di level PostgreSQL).
    - Percobaan akses oleh user tanpa role admin mengembalikan HTTP `403 Forbidden`.

- **US-E2 (Focused Visual CRUD for Organic Entities + Bilingual Content Editor):**
  *As the platform owner, I want an English-only `/admin` interface to create, edit, draft, publish, and archive Design Trends, Hosting Providers, and Prompt Vault snippets in both English and Indonesian so that I can maintain organic catalog content effortlessly without touching code.*
  - **Acceptance Criteria:**
    - Antarmuka Admin UI `/admin` bersifat **English-only (non-localized)** untuk menjaga efisiensi pengembangan dan *maintenance*, sementara editor konten mendukung input bilingual **EN** dan **ID**.
    - Full Visual CRUD di `/admin` MVP mencakup **3 entitas organik utama**: `design_trends`, `hosting_providers`, dan `prompt_snippets` (plus Cloudflare R2 Image Uploader). Entitas struktural `product_tracks` dan `deploy_playbooks` dikelola melalui SQL seed/migration pada MVP (full UI CRUD-nya dijadwalkan di v1.1/Phase 2).
    - Dashboard ringkasan menampilkan jumlah item `published` vs `draft` untuk 3 entitas organik serta tombol aksi cepat "New Item".
    - Form CRUD memiliki tab bahasa **EN** dan **ID** yang jelas; validasi memastikan minimal field `en` wajib terisi untuk publikasi, dengan indikator visual apabila terjemahan `id` masih kosong (fallback otomatis ke `en` di sisi publik jika kosong).
    - Untuk `design_trends`, tersedia form terstruktur untuk Design Tokens (color picker + hex input, font pairing, radius, shadow) dan Prompt Pack tanpa harus menulis JSON mentah secara manual (opsional mode *Raw JSON import* untuk power-user). Tab output `shadcn/ui` CSS theme variables diturunkan otomatis dari palet warna yang tersimpan.
    - Perubahan konten yang disimpan memicu **on-demand cache revalidation** (`revalidateTag`) sehingga pembaruan tampil di halaman publik dalam <= 5 detik tanpa redeploy.

- **US-E3 (High-Resolution Image Upload to Cloudflare R2):**
  *As the platform owner, I want to upload UI preview screenshots directly inside the `/admin` editor to Cloudflare R2 so that high-resolution previews load quickly via CDN without bloating the database or Git repo.*
  - **Acceptance Criteria:**
    - Upload mendukung drag-and-drop (`PNG`, `JPG`, `WEBP`, `AVIF`), validasi ukuran maksimum `5 MB` per gambar, dan validasi MIME type di sisi client maupun server.
    - Upload menggunakan **Presigned PUT URL** yang dihasilkan oleh endpoint `/api/admin/upload-url` terautentikasi (browser mengunggah langsung ke Cloudflare R2 sehingga tidak melewati batas payload Serverless Function Vercel).
    - Setelah upload berhasil, metadata dicatat ke tabel `media_assets` dan preview langsung muncul di form editor.
    - Menghapus gambar dari entri menyediakan opsi pembersihan objek di R2 agar tidak menumpuk *orphan files*.

#### Module F: Bilingual Experience (ID-EN)
- **US-F1 (Seamless Language Switcher):**
  *As a user (Indonesian or international), I want to toggle between English (`EN`) and Bahasa Indonesia (`ID`) from the top navigation bar and have my preference remembered so that I can read both UI and catalog content comfortably.*
  - **Acceptance Criteria:**
    - Routing berbasis locale `/en/...` dan `/id/...` menggunakan `next-intl`; root `/` mendeteksi preferensi cookie/header `Accept-Language` lalu mengarahkan ke `/en` (default fallback) atau `/id`.
    - Mengubah bahasa melalui switcher mempertahankan path dan query params aktif (mis. `/en/design-trends/bento-grid` ↔ `/id/design-trends/bento-grid`).
    - Setiap halaman publik memancarkan tag `<link rel="alternate" hreflang="en" ...>`, `hreflang="id"`, dan `hreflang="x-default"` untuk SEO bilingual yang valid.

---

### 2.3 Functional Requirements Matrix: MVP (Phase 1) vs. Phase 2

| Area | Phase 1 — MVP (In Scope) | Phase 2 — Future Roadmap (Out of Scope for MVP) |
| :--- | :--- | :--- |
| **Product Tracks** | Track `Website` aktif penuh; track lain (`Mobile App`, `SaaS`, `Chrome Extension`, `AI Agent`) tampil sebagai *Roadmap / Coming Soon* | Ekspansi katalog, workflow, PRD template, dan deploy matrix penuh untuk Mobile App, SaaS, Chrome Extension, & AI Agent |
| **User Accounts** | Tidak ada registrasi/login publik; hanya Owner/Admin Auth untuk `/admin` | Public User Auth (GitHub / Google OAuth via Supabase Auth) |
| **Persistence** | Checklist workflow, draft PRD Builder, & checklist deploy disimpan di `localStorage` | Cloud sync ke PostgreSQL: multi-project workspace, bookmark desain favorit, dan riwayat dokumen PRD |
| **PRD Builder** | Deterministic template generator (\$0, client-side, instant export `.md`) | Opsional BYOK / AI-assisted PRD refinement & export langsung ke GitHub Issues / Linear |
| **Content Curation & Admin CMS** | Full Visual CRUD di `/admin` (English-only UI) untuk 3 entitas organik (`design_trends`, `hosting_providers`, `prompt_snippets`) + R2 Uploader; `product_tracks` & `deploy_playbooks` dikelola via SQL seed/migration | Full Visual CRUD untuk `product_tracks` & `deploy_playbooks` di `/admin` (v1.1) + Community Submissions dengan antrean moderasi approval (Phase 2) |
| **Internationalization** | Bilingual penuh `EN` & `ID` untuk UI statis dan konten CMS | Penambahan bahasa lain (opsional) & auto-translation helper di Admin CMS |

### 2.4 Explicit Non-Goals (MVP Scope Guardrails)
Untuk mencegah *scope creep* dan menjaga prinsip *low-maintenance*, hal berikut **secara eksplisit BUKAN tujuan MVP**:
1. **Bukan portal berita harian / agregator RSS otomatis:** Tidak ada fitur news feed harian, blog harian, atau scraper otomatis.
2. **Bukan live code sandbox / IDE di browser:** Tidak menjalankan container WebContainers/Sandpack untuk kompilasi proyek user di dalam situs.
3. **Bukan layanan AI berbayar / LLM proxy:** MVP tidak menyimpan atau menanggung biaya API key LLM (OpenAI/Anthropic/Gemini) untuk publik.
4. **Bukan marketplace jual-beli template:** Tidak ada integrasi payment gateway (Stripe/Midtrans) atau sistem lisensi komersial pada MVP.
5. **Bukan sistem komentar/forum sosial:** Tidak ada kolom komentar, upvotes publik, atau sistem notifikasi sosial di MVP.

---

### 2.5 Non-Functional Requirements (Concrete & Measurable)

| Kategori | Persyaratan Spesifik & Terukur |
| :--- | :--- |
| **Performance** | LCP <= 2.5s, INP <= 200ms, CLS <= 0.05 pada 4G throttled; halaman katalog & detail memanfaatkan Next.js Server Components + ISR / `revalidateTag` |
| **Accessibility** | Kepatuhan WCAG 2.1 Level AA; seluruh elemen interaktif dapat dinavigasi via keyboard (`Tab`, `Enter`, `Esc`); kontras warna teks >= 4.5:1; seluruh tombol ikon memiliki `aria-label` dalam bahasa aktif |
| **Responsiveness** | Tata letak optimal tanpa *horizontal overflow* pada viewport `360px` (mobile), `768px` (tablet), `1280px` (laptop), dan `1440px+` (desktop) |
| **Security** | PostgreSQL Row-Level Security (RLS) aktif pada **100% tabel**; validasi skema input server-side dengan Zod pada semua Server Actions & API Routes; proteksi CSRF bawaan Next.js Server Actions; rate limiting pada `/admin/login` dan `/api/admin/upload-url`; HTTP security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) |
| **SEO & Discoverability** | Dynamic `sitemap.xml` (mencakup semua slug publik untuk `en` & `id`), `robots.txt` (memblokir `/admin/*` dan `/api/*`), metadata Open Graph + dynamic OG image per halaman utama/detail, canonical URL, dan `hreflang` |
| **Reliability & Cost** | Seluruh infrastruktur MVP berjalan dalam batas *free/hobby tier* (Vercel Hobby/Pro, Supabase Free, Cloudflare R2 Free 10GB storage / zero egress fee) dengan biaya operasional bulanan target <= \$0–\$20/bulan (hanya domain kustom) |
| **Code Quality** | TypeScript `strict: true` tanpa error `tsc --noEmit`; ESLint clean; unit tests untuk logic PRD generator & Hosting Recommender (coverage >= 80% pada modul core logic) |

---

### 2.6 Information Architecture & Sitemap

```text
/                                      -> Redirect otomatis ke /en atau /id (berdasarkan cookie / Accept-Language)
├── /[locale]                          -> Landing / Hub Overview (Value prop, Quick-Start Workflow, Featured Design Trends, Track Roadmap)
│   ├── /workflow                      -> Interactive 6-Stage Vibe-Coding Roadmap & Local Checklist Tracker
│   ├── /prd-builder                   -> Interactive Deterministic PRD Builder (Form + Live Preview + Export PRD.md)
│   ├── /design-trends                 -> UI/UX Design Trends & Prompt Database (Search, Multi-Filter, Track Switcher)
│   │   └── /[slug]                    -> Detail Gaya Desain (High-Res Preview, Interactive Tokens, CSS/Tailwind Copy, 1-Click Prompt Pack)
│   ├── /deploy                        -> Hosting & Deployment Hub
│   │   ├── (tab/section) Matrix       -> Perbandingan Hosting Gratis vs Berbayar
│   │   ├── (tab/section) Recommender  -> Interactive Stack & Hosting Recommender
│   │   └── (tab/section) Playbook     -> Zero-to-Live Guide & Production SEO Checklist
│   └── /vault                         -> Prompt & Setup Vault (AGENTS.md, QA Prompts, AI/MCP Setups)
│
├── /admin                             -> Protected CMS (English-only / non-localized UI — fokus 3 entitas organik pada MVP)
│   ├── /admin/login                   -> Supabase Email/Password Login
│   ├── /admin                         -> Overview Dashboard (Statistik konten, draft queue, quick actions)
│   ├── /admin/design-trends           -> List, Create (`/new`), Edit (`/[id]`) + R2 Image Uploader + Token/Prompt Editor
│   ├── /admin/hosting                 -> CRUD Hosting Providers & Recommender Tags
│   └── /admin/vault                   -> CRUD Prompt & Setup Vault Snippets
│   # Catatan MVP: `product_tracks` & `deploy_playbooks` dikelola via SQL seed/migration (UI CRUD di v1.1/Phase 2)
│
└── /api                               -> Backend Route Handlers
    ├── /api/admin/upload-url          -> Generate Cloudflare R2 Presigned PUT URL (Admin-only)
    ├── /api/admin/media/[id]          -> Delete R2 Object + Media Record (Admin-only)
    ├── /api/revalidate                -> Internal/Admin On-Demand ISR Revalidation (atau via Server Actions)
    └── /sitemap.xml & /robots.txt     -> Generated dynamically via Next.js Metadata Routes
```

---

### 2.7 Key User Flows

#### Flow 1: End-to-End Dogfooding ("Start a New Website Project")
```mermaid
flowchart LR
    A["Buka /[locale]/workflow"] --> B["Namai Proyek Lokal & Cek Tahap 1: Discovery"]
    B --> C["Klik CTA ke /design-trends"]
    C --> D["Filter Gaya Visual & Buka Detail Trend"]
    D --> E["Salin Tokens/Prompt atau Klik 'Use in PRD Builder'"]
    E --> F["Lengkapi Form di /prd-builder"]
    F --> G["Download PRD.md & Mulai Coding dengan AI Agent"]
    G --> H["Kembali ke /vault (Salin AGENTS.md & QA Prompts)"]
    H --> I["Buka /deploy (Recommender + Zero-to-Live & SEO Checklist)"]
    I --> J["Centang Tahap 6: Live in Production"]
```

#### Flow 2: Hosting & Stack Recommender
```mermaid
flowchart TD
    A["User Buka /[locale]/deploy (Tab Recommender)"] --> B["Pilih 4 Parameter: Tipe Web, Kebutuhan DB/Storage, Budget, Preferensi Self-Host"]
    B --> C["Deterministic Scoring Engine Evaluasi Data hosting_providers"]
    C --> D["Tampilkan Primary Stack + Alternative Stack + Estimasi Biaya & Gotchas"]
    D --> E["User Klik 'Buka Playbook Deploy' untuk Eksekusi Step-by-Step"]
```

#### Flow 3: Owner CMS Content Publishing + R2 Upload (`/admin`)
```mermaid
flowchart LR
    A["Owner Login di /admin/login"] --> B["Buka /admin/design-trends/new"]
    B --> C["Drop Gambar Preview (PNG/WEBP <= 5MB)"]
    C --> D["Request Presigned PUT URL (/api/admin/upload-url)"]
    D --> E["Direct Upload Browser -> Cloudflare R2"]
    E --> F["Simpan Metadata ke media_assets & Isi Konten EN/ID + Tokens + Prompt Pack"]
    F --> G["Klik Publish (Server Action -> Supabase PostgreSQL)"]
    G --> H["Trigger revalidateTag('design-trends')"]
    H --> I["Konten Live di /en & /id dalam <= 5 detik"]
```

---

## 3. AI System & Prompt Engineering Requirements

Meskipun MVP **tidak** menjalankan panggilan LLM runtime (biaya \$0), VibePlaybook adalah sistem *AI-enabling* yang output utamanya dikonsumsi langsung oleh AI coding & design agents. Oleh karena itu, kualitas artefak teks/prompt menjadi persyaratan kelas satu.

### 3.1 Deterministic PRD Builder Output Contract
Output `PRD.md` yang dihasilkan oleh `/prd-builder` wajib memenuhi standar terstruktur agar AI coding agent dapat langsung mengeksekusinya tanpa kebingungan:
1. **Frontmatter / Project Context Block:** Nama proyek, tipe website, target bahasa, target deployment, dan stack pilihan.
2. **Problem, Personas & Core User Flows:** Disusun dari input form menjadi format user story yang eksplisit.
3. **MVP Feature Specification & Non-Goals:** Daftar fitur inti tercentang/terstruktur + batasan scope agar AI agent tidak melakukan *over-engineering*.
4. **Design System Specification (Optional Auto-Inject):** Jika pengguna memilih gaya dari Design Trends, blok ini otomatis menyertakan palet warna hex, font pairing, dan arahan estetika.
5. **Recommended Architecture & Directory Outline:** Struktur folder/routing yang sesuai dengan tech stack pilihan user.
6. **Agent Execution Guardrails & Launch Checklist:** Instruksi langsung bagi coding agent (verifikasi responsif, TypeScript strict, SEO metadata, env var hygiene).

### 3.2 Prompt Pack & Vault Quality Standards
- **Bahasa Prompt Teknis:** Semua *system/coding prompts* dan *design tokens* disimpan dalam **Bahasa Inggris teknis** (untuk akurasi optimal lintas model LLM), sementara judul, deskripsi penggunaan, dan konteks UI tersedia dalam **Bilingual ID-EN**.
- **Struktur 1-Click Prompt Pack (per Design Trend):**
  - `layout_prompt`: Prompt untuk menghasilkan struktur halaman & komposisi visual sesuai gaya desain.
  - `tokens_prompt`: Prompt untuk menerapkan warna, tipografi, radius, spacing, dan micro-interactions ke Tailwind/CSS.
  - `audit_prompt`: Prompt QA visual untuk mengkritik dan memoles hasil UI agar tidak terlihat seperti *generic AI template*.
- **Placeholders Eksplisit:** Setiap prompt menggunakan placeholder konsisten berbentuk `{{BRAND_NAME}}`, `{{TARGET_AUDIENCE}}`, `{{PRIMARY_CTA}}` agar mudah diganti oleh pengguna atau agen.

### 3.3 Evaluation & Verification Strategy (AI-Readiness QA)
Sebelum peluncuran MVP (Milestone M3), dilakukan uji validasi kualitas output:
- **PRD Usability Benchmark:** Menghasilkan 3 sampel `PRD.md` (Landing Page, SaaS Marketing + Dashboard, Personal Portfolio) dari `/prd-builder`, lalu memverifikasi bahwa dokumen lolos *completeness checklist* (0 placeholder kosong, Markdown valid, dapat langsung dijadikan konteks awal AI coding agent tanpa kontradiksi).
- **Design Token Validity Test:** Automated test memverifikasi bahwa seluruh entri `design_trends` memiliki kode warna hex valid (`^#[0-9A-Fa-f]{6}$`), minimal 5 token warna inti (`background`, `surface`, `text`, `primary`, `accent`), generator otomatis `shadcn/ui` CSS theme variables (`--background`, `--foreground`, `--primary`, `--card`, `--border`, `--radius`) menghasilkan sintaks valid, dan seluruh preview 16:9 menggunakan aset mockup original yang konsisten.

---

## 4. Technical Specifications

### 4.1 System Architecture Overview

```mermaid
flowchart TB
    subgraph Client["Browser (User & Owner)"]
        UI["Next.js App Router UI (EN / ID)"]
        LS["localStorage (Workflow Checklist, PRD Draft, Deploy Checklist)"]
        AdminUI["Admin CMS UI (/admin)"]
    end

    subgraph EdgeVercel["Vercel Platform (Next.js 15+ App Router)"]
        MW["Middleware (next-intl Locale Detection + /admin Auth Guard)"]
        RSC["Server Components + ISR Cache (revalidateTag)"]
        SA["Server Actions & Route Handlers (Zod Validation)"]
        Presign["/api/admin/upload-url (AWS SDK S3v3 Presigner)"]
    end

    subgraph Supabase["Supabase"]
        Auth["Supabase Auth (Owner/Admin Session Cookies)"]
        PG["PostgreSQL Database + Row-Level Security (RLS)"]
    end

    subgraph Cloudflare["Cloudflare R2 + CDN"]
        R2["R2 Bucket (High-Res UI Previews)"]
        CDN["Public Custom Media Domain (media.vibeplaybook.dev)"]
    end

    UI <--> LS
    UI --> MW --> RSC --> PG
    AdminUI --> MW --> SA --> PG
    AdminUI --> Auth
    SA --> Auth
    AdminUI --> Presign
    AdminUI -- "Direct PUT (Presigned URL)" --> R2
    R2 --> CDN --> UI
```

### 4.2 Validated Tech Stack & Justification

| Layer | Teknologi | Validasi & Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, v15+)** + React 19 | Mendukung Server Components untuk performa SEO optimal, ISR + `revalidateTag` untuk halaman katalog ultra-cepat, dan Server Actions untuk mutasi CMS tanpa boilerplate API berlebihan. |
| **Language** | **TypeScript (`strict: true`)** | Keamanan tipe end-to-end dari skema database Supabase (auto-generated types) hingga form validation & UI components. |
| **Styling & UI** | **Tailwind CSS v4** + Radix UI / shadcn/ui primitives + Lucide Icons | Pengembangan cepat, aksesibilitas tinggi (WCAG AA), dan sangat pas untuk mendemonstrasikan token desain & copyable Tailwind snippets. |
| **Internationalization** | **`next-intl`** | Standar industri untuk Next.js App Router dengan dukungan locale routing (`/en`, `/id`), Server Component translation tanpa membebani client bundle, dan `hreflang` metadata. |
| **Validation & Forms** | **Zod** + React Hook Form | Validasi skema tunggal yang dipakai ulang di client form (PRD Builder, Admin CMS) dan server mutation handlers. |
| **Database & Auth** | **Supabase (PostgreSQL + `@supabase/ssr`)** | Relasional kuat (JSONB untuk field bilingual & design tokens + GIN index), RLS bawaan untuk keamanan, dan Auth siap diekspansi ke public OAuth di Phase 2. |
| **Object Storage** | **Cloudflare R2** (`@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner`) | Zero egress fees (kritis untuk katalog penuh gambar UI resolusi tinggi), kompatibel S3 API, dan mudah disambungkan dengan custom domain CDN. |
| **Deployment** | **Vercel** | Integrasi native terbaik untuk Next.js App Router, Preview Deployments otomatis per PR, Analytics/Speed Insights, dan on-demand ISR revalidation. |
| **Testing** | **Vitest** (unit) + **Playwright** (E2E critical flows) | Memverifikasi engine PRD Builder, Hosting Recommender, bilingual routing, dan proteksi `/admin`. |

---

### 4.3 Bilingual Data Strategy (ID-EN)
Untuk menjaga keseimbangan antara **Bilingual sejak MVP** dan **Low-Maintenance CMS**:
1. **Static UI Copy:** Disimpan di `messages/en.json` dan `messages/id.json` (dikelola `next-intl`). Mencakup navigasi, hero, label filter, pertanyaan/template PRD Builder, tombol, dan pesan error.
2. **Dynamic CMS Content:** Menggunakan tipe JSONB terstandarisasi pada kolom teks PostgreSQL:
   ```ts
   type LocalizedText = {
     en: string;
     id?: string; // Opsional saat draft; sangat disarankan terisi saat publish
   };
   ```
3. **Helper & Fallback Rule:** Fungsi utilitas `tField(field: LocalizedText, locale: 'en' | 'id')` selalu mengembalikan `field[locale]?.trim() || field.en` agar halaman berbahasa Indonesia tidak pernah menampilkan teks kosong bila suatu entri baru selesai diterjemahkan sebagian.
4. **Search Indexing:** Menggunakan kolom generated `tsvector` atau query `ILIKE` / `pg_trgm` pada `(title_i18n->>'en')` dan `(title_i18n->>'id')` sehingga pencarian responsif dalam kedua bahasa.

---

### 4.4 Initial Database Schema (PostgreSQL / Supabase)

#### Entity Relationship Diagram
```mermaid
erDiagram
    product_tracks ||--o{ design_trend_tracks : "categorizes"
    design_trends ||--o{ design_trend_tracks : "belongs_to"
    product_tracks ||--o{ hosting_provider_tracks : "categorizes"
    hosting_providers ||--o{ hosting_provider_tracks : "supports"
    product_tracks ||--o{ prompt_snippet_tracks : "categorizes"
    prompt_snippets ||--o{ prompt_snippet_tracks : "applies_to"
    product_tracks ||--o{ deploy_playbooks : "has"
    media_assets ||--o{ design_trends : "preview_media"
    admin_profiles }o--|| auth_users : "maps_role"
```

#### Table Definitions

1. **`admin_profiles`** *(Akses CMS — mencegah user publik di Phase 2 mengakses `/admin`)*
   - `user_id` (`uuid`, PK, FK → `auth.users(id)` ON DELETE CASCADE)
   - `role` (`text`, NOT NULL, CHECK `role IN ('owner', 'admin')`)
   - `display_name` (`text`)
   - `created_at` (`timestamptz`, DEFAULT `now()`)

2. **`product_tracks`** *(Kunci Modularitas Multi-Track)*
   - `id` (`uuid`, PK, DEFAULT `gen_random_uuid()`)
   - `slug` (`text`, UNIQUE, NOT NULL — e.g. `website`, `mobile-app`, `saas`, `chrome-extension`, `ai-agent`)
   - `name_i18n` (`jsonb`, NOT NULL — `{ "en": "Website", "id": "Website" }`)
   - `description_i18n` (`jsonb`, NOT NULL)
   - `icon_name` (`text`, NOT NULL — nama ikon Lucide)
   - `status` (`text`, NOT NULL, CHECK `status IN ('active', 'coming_soon', 'archived')`, DEFAULT `'coming_soon'`)
   - `sort_order` (`integer`, NOT NULL, DEFAULT `0`)
   - `created_at`, `updated_at` (`timestamptz`)

3. **`media_assets`** *(Pelacakan Objek Cloudflare R2)*
   - `id` (`uuid`, PK, DEFAULT `gen_random_uuid()`)
   - `r2_key` (`text`, UNIQUE, NOT NULL)
   - `public_url` (`text`, NOT NULL)
   - `mime_type` (`text`, NOT NULL)
   - `size_bytes` (`integer`, NOT NULL)
   - `width` (`integer`, NULL)
   - `height` (`integer`, NULL)
   - `alt_text_i18n` (`jsonb`, NOT NULL, DEFAULT `'{"en":""}'`)
   - `uploaded_by` (`uuid`, FK → `auth.users(id)`)
   - `created_at` (`timestamptz`, DEFAULT `now()`)

4. **`design_trends`** *(Katalog UI/UX & Prompt Database)*
   - `id` (`uuid`, PK, DEFAULT `gen_random_uuid()`)
   - `slug` (`text`, UNIQUE, NOT NULL)
   - `title_i18n` (`jsonb`, NOT NULL)
   - `summary_i18n` (`jsonb`, NOT NULL)
   - `description_i18n` (`jsonb`, NOT NULL)
   - `style_category` (`text`, NOT NULL — e.g. `swiss-editorial`, `bento-grid`, `dark-saas`, `neo-brutalism`, `glassmorphism`, `minimalist-portfolio`)
   - `website_types` (`text[]`, NOT NULL, DEFAULT `'{}'` — e.g. `['landing-page', 'saas', 'portfolio']`)
   - `color_mood` (`text`, NOT NULL — `dark` | `light` | `vibrant` | `monochrome` | `warm`)
   - `complexity` (`text`, NOT NULL — `beginner` | `intermediate` | `advanced`)
   - `preview_media_id` (`uuid`, FK → `media_assets(id)` ON DELETE SET NULL — aset mockup original 16:9 yang dibuat sendiri / FigCraft agar seragam & bebas isu hak cipta)
   - `gallery_media_ids` (`uuid[]`, NOT NULL, DEFAULT `'{}'`)
   - `design_tokens` (`jsonb`, NOT NULL — struktur: `{ palette: [{ name, hex, role }], fonts: { heading, body, mono, googleFontsUrl }, radius, shadow, cssVariables, tailwindSnippet }`; tab **`shadcn/ui` theme variables** di-derive otomatis dari `palette` & `radius` oleh formatter utilitas tanpa kolom input terpisah di CMS)
   - `prompt_pack` (`jsonb`, NOT NULL — struktur: `{ layoutPrompt, tokensPrompt, auditPrompt, usageNotes_i18n }`)
   - `dos_and_donts_i18n` (`jsonb`, NOT NULL, DEFAULT `'{"en":{"dos":[],"donts":[]},"id":{"dos":[],"donts":[]}}'`)
   - `reference_url` (`text`, NULL)
   - `is_featured` (`boolean`, NOT NULL, DEFAULT `false`)
   - `status` (`text`, NOT NULL, CHECK `status IN ('draft', 'published', 'archived')`, DEFAULT `'draft'`)
   - `sort_order` (`integer`, NOT NULL, DEFAULT `0`)
   - `created_at`, `updated_at` (`timestamptz`)

5. **`hosting_providers`** *(Matriks Hosting & Input Recommender)*
   - `id` (`uuid`, PK, DEFAULT `gen_random_uuid()`)
   - `slug` (`text`, UNIQUE, NOT NULL)
   - `name` (`text`, NOT NULL)
   - `category` (`text`, NOT NULL — `frontend_hosting` | `fullstack_paas` | `database_baas` | `object_storage` | `self_hosted_vps`)
   - `tagline_i18n` (`jsonb`, NOT NULL)
   - `pricing_tier` (`text`, NOT NULL — `free_generous` | `freemium` | `paid`)
   - `free_tier_limits_i18n` (`jsonb`, NOT NULL)
   - `starting_price_usd` (`numeric(8,2)`, NOT NULL, DEFAULT `0`)
   - `supports_ssr` (`boolean`, NOT NULL, DEFAULT `false`)
   - `supports_db` (`boolean`, NOT NULL, DEFAULT `false`)
   - `setup_difficulty` (`smallint`, NOT NULL, CHECK `setup_difficulty BETWEEN 1 AND 5`)
   - `best_for_project_types` (`text[]`, NOT NULL, DEFAULT `'{}'`)
   - `recommender_tags` (`text[]`, NOT NULL, DEFAULT `'{}'` — e.g. `['nextjs-optimal', 'zero-egress', 'budget-zero', 'self-host']`)
   - `pros_i18n` (`jsonb`, NOT NULL — `{ "en": string[], "id": string[] }`)
   - `cons_i18n` (`jsonb`, NOT NULL — `{ "en": string[], "id": string[] }`)
   - `docs_url` (`text`, NOT NULL)
   - `status` (`text`, NOT NULL, CHECK `status IN ('draft', 'published', 'archived')`, DEFAULT `'draft'`)
   - `sort_order` (`integer`, NOT NULL, DEFAULT `0`)
   - `created_at`, `updated_at` (`timestamptz`)

6. **`deploy_playbooks`** *(Zero-to-Live Guide & SEO Checklist)*
   - `id` (`uuid`, PK, DEFAULT `gen_random_uuid()`)
   - `track_id` (`uuid`, NOT NULL, FK → `product_tracks(id)` ON DELETE CASCADE)
   - `slug` (`text`, UNIQUE, NOT NULL)
   - `stage_key` (`text`, NOT NULL — `github_setup` | `env_vars` | `deployment` | `domain_dns` | `production_seo`)
   - `title_i18n` (`jsonb`, NOT NULL)
   - `summary_i18n` (`jsonb`, NOT NULL)
   - `steps_i18n` (`jsonb`, NOT NULL — daftar langkah markdown + opsional code snippet)
   - `checklist_items_i18n` (`jsonb`, NOT NULL — `[{ key, label: { en, id }, isCritical }]`, konsisten dengan kontrak `LocalizedText`)
   - `sort_order` (`integer`, NOT NULL, DEFAULT `0`)
   - `status` (`text`, NOT NULL, CHECK `status IN ('draft', 'published', 'archived')`, DEFAULT `'draft'`)
   - `created_at`, `updated_at` (`timestamptz`)

7. **`prompt_snippets`** *(Prompt & Setup Vault)*
   - `id` (`uuid`, PK, DEFAULT `gen_random_uuid()`)
   - `slug` (`text`, UNIQUE, NOT NULL)
   - `title_i18n` (`jsonb`, NOT NULL)
   - `description_i18n` (`jsonb`, NOT NULL)
   - `category` (`text`, NOT NULL — `agent_rules` | `qa_responsive` | `mcp_setup` | `ui_refinement` | `seo_audit`)
   - `content` (`text`, NOT NULL — raw Markdown/snippet siap salin)
   - `file_name` (`text`, NULL — e.g. `AGENTS.md`, `robots.ts` untuk fitur Download)
   - `target_tools` (`text[]`, NOT NULL, DEFAULT `'{}'`)
   - `tags` (`text[]`, NOT NULL, DEFAULT `'{}'`)
   - `status` (`text`, NOT NULL, CHECK `status IN ('draft', 'published', 'archived')`, DEFAULT `'draft'`)
   - `sort_order` (`integer`, NOT NULL, DEFAULT `0`)
   - `created_at`, `updated_at` (`timestamptz`)

8. **Junction Tables (Modular Many-to-Many Track Mapping)**
   - `design_trend_tracks (design_trend_id uuid, track_id uuid, PRIMARY KEY (design_trend_id, track_id))`
   - `hosting_provider_tracks (hosting_provider_id uuid, track_id uuid, PRIMARY KEY (hosting_provider_id, track_id))`
   - `prompt_snippet_tracks (prompt_snippet_id uuid, track_id uuid, PRIMARY KEY (prompt_snippet_id, track_id))`

#### Indexing & Row-Level Security (RLS) Summary
- **Indexes:** B-Tree pada `slug`, `(status, sort_order)`, `style_category`, `color_mood`, `complexity`, `category`, serta **seluruh kolom Foreign Key** (`preview_media_id`, `uploaded_by`, `deploy_playbooks.track_id`, dan `track_id` pada junction tables); GIN index pada kolom array (`website_types`, `tags`, `target_tools`, `recommender_tags`).
- **RLS Policies (Default Deny):**
  - Helper SQL function `private.is_admin()` (`SECURITY DEFINER`, `SET search_path = ''`, dipanggil via `(select private.is_admin())` agar ter-cache per query dan tidak terekspos di PostgREST `public` schema) memeriksa eksistensi `(select auth.uid())` di `public.admin_profiles`.
  - **Public `SELECT`:** Diizinkan hanya untuk baris dengan `status = 'published'` (dan `product_tracks` dengan `status IN ('active', 'coming_soon')`, serta `media_assets` untuk aset publik).
  - **`INSERT` / `UPDATE` / `DELETE`:** Hanya diizinkan apabila `(select private.is_admin()) = true`.
- **Phase 2 Schema Readiness (Dokumentasi — Belum Dibuat di MVP):** Tabel mendatang `user_projects`, `user_prds`, `user_bookmarks`, dan `community_submissions` akan merujuk langsung ke `auth.users(id)`, `product_tracks(id)`, dan `design_trends(id)` tanpa mengubah struktur tabel MVP.

---

### 4.5 Integration Points & Environment Variables

| Integrasi | Kegunaan | Environment Variables Utama |
| :--- | :--- | :--- |
| **Supabase** | PostgreSQL database, RLS, Admin Auth (`@supabase/ssr`) | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server-only, khusus migrasi/seed) |
| **Cloudflare R2** | Presigned upload & CDN delivery preview gambar UI | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `NEXT_PUBLIC_R2_PUBLIC_URL` |
| **Vercel** | Hosting Next.js, Edge Middleware, ISR Revalidation | `NEXT_PUBLIC_SITE_URL` (untuk canonical, sitemap, OG URL) |

---

### 4.6 Security & Privacy
- **Auth & Session Handling:** Cookie HTTP-only berbasis `@supabase/ssr`; validasi sesi di Server Components & Server Actions wajib menggunakan `supabase.auth.getUser()` (bukan hanya `getSession()`).
- **Upload Safety:** Endpoint `/api/admin/upload-url` memvalidasi sesi admin, whitelist MIME (`image/png`, `image/jpeg`, `image/webp`, `image/avif`), batas ukuran `5 MB`, dan men-generate key acak `trends/{yyyy}/{mm}/{uuid}.{ext}` untuk mencegah path traversal atau overwrite tidak sengaja.
- **No Unnecessary PII (MVP):** Pengguna publik tidak perlu login atau mengirim data pribadi; seluruh progres checklist dan draft PRD disimpan lokal di `localStorage` browser pengguna.
- **Admin Exposure Protection:** Semua halaman `/admin` mengirim header `X-Robots-Tag: noindex, nofollow` dan diblokir di `robots.txt`.

---

## 5. Risks, Milestones & Phased Roadmap

### 5.1 Phased Rollout Strategy

| Fase | Versi | Fokus Utama |
| :--- | :--- | :--- |
| **Phase 1 (MVP)** | `v1.0` | Launch publik **VibePlaybook** track `Website`, Bilingual ID-EN, 5 modul MVP (Workflow + Deterministic PRD Builder, Design Trends & Prompt DB, Hosting Matrix + Recommender + Deploy Playbook, Prompt Vault, Protected Admin CMS + R2). |
| **Phase 1.1 (Post-Launch Polish)** | `v1.1` | Penambahan konten organik via `/admin` (target 20+ Design Trends), UI CRUD untuk `product_tracks` & `deploy_playbooks` di `/admin`, export PRD ke format JSON/Cursor Rules bundle, serta perbaikan UX berdasarkan penggunaan dogfooding harian. |
| **Phase 2 (Community & Cloud Sync)** | `v2.0` | Public User Auth (GitHub/Google), cloud-synced Projects/Checklists/Bookmarks/PRD History, Community Submissions dengan approval queue di `/admin`, dan aktivasi track penuh untuk **SaaS**, **Mobile App**, **Chrome Extension**, dan **AI Agent**. |

---

### 5.2 MVP Implementation Milestones (Step-by-Step)

| Milestone | Ruang Lingkup & Deliverables Konkret | Exit Criteria (Definition of Done) |
| :--- | :--- | :--- |
| **M0 — Foundation, `AGENTS.md` & Architecture Setup** | Setup `AGENTS.md` (aturan arsitektur, konvensi i18n, RLS guardrails, standar QA untuk Codex/coding agent), inisialisasi Next.js App Router + TypeScript strict + Tailwind CSS v4 + `next-intl` (`/en`, `/id`), konfigurasi Supabase client (`@supabase/ssr`), struktur folder modular sesuai `docs/architecture.md`, layout shell + theme + language switcher. | `AGENTS.md` aktif di root; app berjalan lokal tanpa error; routing `/en` & `/id` berfungsi; lint & `tsc --noEmit` lulus. |
| **M1 — Database Schema, Seed, Auth & Focused Admin CMS** | Jalankan migrasi SQL final (seluruh tabel MVP, junction tables, FK/GIN indexes, `private.is_admin()`, RLS default-deny), jalankan seed awal `product_tracks`, `deploy_playbooks`, & akun owner, bangun `/admin/login` + route guard, Cloudflare R2 presigned PUT upload endpoint, dan Visual CRUD (English-only UI) untuk **3 entitas organik** (`design_trends`, `hosting_providers`, `prompt_snippets`) + on-demand `revalidateTag`. | Owner bisa login, upload preview 16:9 ke R2, CRUD 3 entitas organik dalam EN & ID, dan publikasi muncul di publik <= 5 detik; akses non-admin mengembalikan `403`. |
| **Design Gate — FigCraft Wireframe (4A) & High-Fidelity UI (4B)** | **Gerbang wajib sebelum membangun halaman publik (M2):** (4A) Susun Low-Fidelity Wireframe seluruh halaman publik utama (Landing, Workflow, PRD Builder, Design Trends + Detail, Deploy Hub, Vault) di FigCraft untuk kunci layout & hierarki informasi; (4B) Finalisasi High-Fidelity UI, design system tokens VibePlaybook, serta produksi aset mockup preview 16:9 original untuk katalog awal Design Trends. | Wireframe 4A & High-Fidelity 4B disetujui owner; aset mockup preview 16:9 original siap diunggah ke R2. |
| **M2 — Core Public Modules (Evergreen Tools & Catalogs)** | Implementasi penuh 5 modul publik sesuai spesifikasi High-Fidelity 4B: Landing Hub, `/workflow` (6-stage roadmap + `localStorage`), `/prd-builder` (form + preset style injection + deterministic Markdown engine + copy/download), `/design-trends` & `/[slug]` (search/filter URL-synced + CSS/Tailwind/`shadcn/ui` auto-generated tokens + prompt pack), `/deploy` (matrix + recommender + playbook checklist), dan `/vault`. | Seluruh acceptance criteria US-A1 hingga US-F1 terpenuhi; unit tests untuk PRD generator, `shadcn/ui` token formatter, & Recommender lulus (coverage >= 80%). |
| **M3 — Content Seeding, Bilingual QA & Production SEO** | Publikasi konten awal nyata dari `docs/seed-content.md` (>= 6–8 Design Trends lengkap dengan preview 16:9 original di R2, >= 8 Hosting Providers, >= 6–8 Prompt Vault snippets, 6 Workflow Stages, 5 Deploy Playbook stages) dalam EN & ID; implementasi `sitemap.xml`, `robots.txt`, dynamic OG images, `hreflang`; E2E Playwright tests & audit Lighthouse/responsive. | 0 error console/hydration; 0 broken links/images; Lighthouse Performance >= 90, Accessibility >= 95, SEO = 100; responsif 360px–1440px terverifikasi. |
| **M4 — Production Deployment & Dogfooding Launch** | Setup env vars production di Vercel, konfigurasi domain kustom & Cloudflare R2 custom media domain, smoke test production (termasuk alur upload R2 & auth `/admin`), serta pemakaian nyata pertama untuk proyek pribadi. | Situs live di domain production HTTPS; checklist Zero-to-Live pada VibePlaybook sendiri tercentang 100%. |

---

### 5.3 Technical & Operational Risks & Mitigations

| Risiko | Dampak | Probabilitas | Mitigasi |
| :--- | :--- | :---: | :--- |
| **Beban Maintenance Bilingual di CMS** | Konten ID tertinggal dari EN sehingga halaman ID terasa tidak lengkap atau lambat di-update. | Sedang | Skema `LocalizedText` dengan fallback otomatis ke `en`, badge indikator "Missing ID translation" di `/admin`, dan menjaga teknis prompt pack tetap universal (English-first). |
| **Orphan Images di Cloudflare R2** | Penyimpanan R2 penuh oleh gambar draft yang dibatalkan atau diganti. | Rendah–Sedang | Catat seluruh upload di tabel `media_assets`, hapus objek R2 saat aset dihapus dari CMS, dan sediakan tombol cleanup aset tidak terpakai di `/admin`. |
| **Stale Cache setelah Edit di `/admin`** | Owner mengedit katalog namun perubahan tidak langsung tampil di publik. | Rendah | Gunakan `revalidateTag` terstruktur per domain (`design-trends`, `hosting`, `playbooks`, `vault`, `tracks`) di akhir setiap Server Action mutasi. |
| **Over-Engineering PRD Builder / Scope Creep** | MVP tertunda karena tergoda menambah AI chat, live preview sandbox, atau user auth publik terlalu dini. | Sedang | Patuhi Non-Goals bagian 2.4 secara ketat; pertahankan PRD Builder 100% deterministic pada v1.0. |
| **RLS Misconfiguration pada `/admin`** | Kebocoran data draft atau akses tulis tidak sah ke database. | Rendah (Dampak Tinggi) | Default-deny RLS di seluruh tabel, fungsi `is_admin()` terverifikasi, ditambah verifikasi ganda di Next.js middleware & Server Actions + uji akses negatif (unauthenticated/non-admin) di M1. |

---

## 6. Approval & Handoff Package

Dokumen ini merupakan **PRD v1.1 (`Approved`)** untuk **VibePlaybook** dan menjadi sumber kebenaran (*single source of truth*) bagi fase desain & implementasi. Paket handoff lengkap di direktori `docs/`:
- `docs/PRD.md` (dokumen ini — spesifikasi produk, ruang lingkup MVP vs Phase 2, acceptance criteria, dan milestone).
- `docs/architecture.md` (struktur folder Next.js App Router, migrasi SQL final dengan RLS default-deny, kontrak TypeScript inti, daftar exact `revalidateTag` keys, dan alur presigned PUT URL ke Cloudflare R2).
- `docs/seed-content.md` (konten awal nyata EN & ID untuk 5 tracks, 6–8 Design Trends, 8 Hosting Providers, 5 Deploy Playbooks, dan 6+ Prompt Vault snippets).

Tahap berikutnya sesuai milestone adalah eksekusi **M0 (`AGENTS.md` + Foundation)** → **M1 (DB, Auth & Focused Admin CMS)** → **Design Gate (FigCraft 4A & 4B)** → **M2–M4**.
