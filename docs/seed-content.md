# MVP Seed Content Specification (EN & ID) — VibePlaybook

| Metadata | Detail |
| :--- | :--- |
| **Product** | **VibePlaybook** (MVP v1.1) |
| **Schema Reference** | `docs/architecture.md` (Section 2 & 3) |
| **Content Totals** | `5` Product Tracks, `6` Design Trends, `8` Hosting Providers, `5` Deploy Playbook Stages, `6` Prompt Vault Snippets |
| **Languages** | Full Bilingual (**English `en`** + **Bahasa Indonesia `id`**); technical coding prompts & tokens are universal English-first |
| **Preview Image Policy** | All `design_trends` 16:9 previews (`1600x900`) MUST be original mockups produced in-house / via FigCraft during Design Gate 4B (zero third-party copyright risk) |

---

## 1. Product Tracks (`product_tracks` — 5 Records)

```json
[
  {
    "slug": "website",
    "name_i18n": { "en": "Website", "id": "Website" },
    "description_i18n": {
      "en": "Landing pages, portfolios, content hubs, and full-stack web apps shipped from zero to production.",
      "id": "Landing page, portofolio, hub konten, dan aplikasi web full-stack dari nol hingga live di production."
    },
    "icon_name": "Globe",
    "status": "active",
    "sort_order": 1
  },
  {
    "slug": "saas",
    "name_i18n": { "en": "SaaS Product", "id": "Produk SaaS" },
    "description_i18n": {
      "en": "Multi-tenant dashboards, subscription billing, onboarding flows, and SaaS deployment blueprints.",
      "id": "Dashboard multi-tenant, langganan berbayar, alur onboarding, dan blueprint deployment SaaS."
    },
    "icon_name": "Layers",
    "status": "coming_soon",
    "sort_order": 2
  },
  {
    "slug": "mobile-app",
    "name_i18n": { "en": "Mobile App", "id": "Aplikasi Mobile" },
    "description_i18n": {
      "en": "Cross-platform mobile UI patterns, Expo/React Native workflows, and App Store / Play Store launch guides.",
      "id": "Pola UI mobile lintas platform, workflow Expo/React Native, dan panduan rilis App Store / Play Store."
    },
    "icon_name": "Smartphone",
    "status": "coming_soon",
    "sort_order": 3
  },
  {
    "slug": "chrome-extension",
    "name_i18n": { "en": "Chrome Extension", "id": "Ekstensi Chrome" },
    "description_i18n": {
      "en": "Manifest V3 architecture, side-panel UI patterns, permissions hygiene, and Chrome Web Store submission.",
      "id": "Arsitektur Manifest V3, pola UI side-panel, higienitas izin, dan publikasi ke Chrome Web Store."
    },
    "icon_name": "Puzzle",
    "status": "coming_soon",
    "sort_order": 4
  },
  {
    "slug": "ai-agent",
    "name_i18n": { "en": "AI Agent & Workflow", "id": "AI Agent & Workflow" },
    "description_i18n": {
      "en": "Tool-calling patterns, evaluation harnesses, prompt guardrails, and MCP server integration blueprints.",
      "id": "Pola tool-calling, harness evaluasi, guardrail prompt, dan blueprint integrasi server MCP."
    },
    "icon_name": "Bot",
    "status": "coming_soon",
    "sort_order": 5
  }
]
```

---

## 2. Design Trends & Prompt Database (`design_trends` — 6 Records)

> **Catatan Seeding:** Seluruh 6 entri di bawah terhubung ke track `website` melalui `design_trend_tracks` dengan `status: "published"`. Setiap palet memiliki 8 role lengkap (`background`, `surface`, `text`, `textMuted`, `primary`, `primaryForeground`, `accent`, `border`) sehingga generator otomatis CSS `:root`, Tailwind v4 `@theme`, dan `shadcn/ui` CSS theme variables bekerja tanpa konfigurasi tambahan.

### 2.1 `swiss-editorial` — Swiss Editorial Grid
- **Metadata:** `style_category: "swiss-editorial"`, `website_types: ["portfolio", "content-blog", "landing-page"]`, `color_mood: "light"`, `complexity: "intermediate"`, `is_featured: true`, `sort_order: 1`
- **FigCraft 16:9 Preview Brief:** Asymmetric 12-column editorial hero on `#F7F6F2` paper canvas, crisp 1px `#D8D5CD` hairline rules, oversized grotesk headline, vermilion `#E03A24` index badge, tabular monospace metadata strip.
- **Bilingual Copy:**
  - `title_i18n`: `en`: `"Swiss Editorial Grid"` | `id`: `"Grid Editorial Swiss"`
  - `summary_i18n`:
    - `en`: `"High-contrast typographic hierarchy, crisp 1px rules, and disciplined asymmetric grids inspired by International Typographic Style."`
    - `id`: `"Hierarki tipografi kontras tinggi, garis 1px yang tajam, dan grid asimetris disiplin ala International Typographic Style."`
  - `description_i18n`:
    - `en`: `"Swiss Editorial strips away decorative gradients in favor of mathematical grid alignment, generous negative space, and bold typographic scale. Ideal for design studios, flagship personal portfolios, editorial publications, and technical documentation hubs that want immediate credibility."`
    - `id`: `"Gaya Swiss Editorial menanggalkan gradien dekoratif demi keselarasan grid matematis, ruang kosong yang lega, dan skala tipografi tegas. Cocok untuk studio desain, portofolio flagship, publikasi editorial, dan hub dokumentasi teknis yang mengutamakan kredibilitas instan."`
- **Do's & Don'ts:**
  - `en`:
    - `dos`: `["Use a strict 12-column grid with visible 1px hairline dividers", "Pair oversized tight-tracked display headings with tabular monospace metadata", "Reserve the vermilion accent strictly for primary CTAs and active states"]`
    - `donts`: `["Do not add drop shadows, glowing blurs, or rounded pill clutter", "Do not center-align long editorial paragraphs"]`
  - `id`:
    - `dos`: `["Gunakan grid 12 kolom ketat dengan garis pemisah 1px yang rapi", "Padukan judul besar dengan tracking rapat dan metadata monospace tabular", "Batasi warna aksen merah vermilion hanya untuk CTA utama dan status aktif"]`
    - `donts`: `["Jangan menambahkan drop shadow berat, efek glow, atau terlalu banyak badge bulat", "Jangan meratakan tengah paragraf editorial yang panjang"]`
- **Design Tokens:**
  - **Palette:**
    - `background`: `#F7F6F2` (Warm Paper)
    - `surface`: `#EFECE4` (Archival Stone)
    - `text`: `#121212` (Carbon Ink)
    - `textMuted`: `#595853` (Graphite Note)
    - `primary`: `#E03A24` (Signal Vermilion)
    - `primaryForeground`: `#FFFFFF` (Pure White)
    - `accent`: `#121212` (Deep Ink Accent)
    - `border`: `#D8D5CD` (Hairline Rule)
  - **Fonts:** `heading`: `"Plus Jakarta Sans"`, `body`: `"Inter"`, `mono`: `"IBM Plex Mono"`, `googleFontsUrl`: `"https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"`
  - **Radius:** `"0px"` | **Shadow:** `"none"`
- **1-Click Prompt Pack:**
  - `layoutPrompt`:
    ```text
    Design a Swiss Editorial Grid web layout for {{BRAND_NAME}} targeting {{TARGET_AUDIENCE}}. Use a disciplined 12-column CSS grid with visible 1px solid #D8D5CD structural hairline dividers and 0px border-radius across all containers. Build an asymmetric hero: left 8 columns contain a bold, tight-tracked display headline (-0.03em) and concise value proposition with primary CTA "{{PRIMARY_CTA}}"; right 4 columns display indexed monospace metadata (01 / 02 / 03). Follow with a 3-column index grid and a horizontal rule-separated feature table. Keep whitespace generous and avoid decorative gradients or drop shadows.
    ```
  - `tokensPrompt`:
    ```text
    Apply these exact Swiss Editorial design tokens in Tailwind CSS v4: canvas #F7F6F2, surface #EFECE4, ink #121212, muted ink #595853, primary #E03A24 (white foreground), hairline border #D8D5CD, border-radius 0px, box-shadow none. Use Plus Jakarta Sans (700/800) for display headings, Inter for body copy (16px, line-height 1.6), and IBM Plex Mono (12px uppercase tracking-widest) for section indices, tags, and table labels.
    ```
  - `auditPrompt`:
    ```text
    Critique this Swiss Editorial UI implementation for visual discipline: verify that every card and button uses 0px radius and zero drop shadows, check that #E03A24 is used sparingly (under 10% of viewport area), ensure text contrast exceeds 4.5:1 on #F7F6F2 and #EFECE4, and remove any generic SaaS floating blobs or centered boilerplate hero patterns.
    ```
  - `usageNotes_i18n`:
    - `en`: `"Best paired with crisp monochrome photography or architectural line diagrams."`
    - `id`: `"Paling efektif dipadukan dengan fotografi monokrom tajam atau diagram garis arsitektural."`

---

### 2.2 `bento-grid-pro` — Modular Bento Grid
- **Metadata:** `style_category: "bento-grid"`, `website_types: ["landing-page", "saas-app", "portfolio"]`, `color_mood: "light"`, `complexity: "beginner"`, `is_featured: true`, `sort_order: 2`
- **FigCraft 16:9 Preview Brief:** Crisp `#F8FAFC` canvas with multi-span `#FFFFFF` bento tiles (`16px` radius, subtle `#E2E8F0` border), featuring 1 large 2x2 product highlight tile, 1 metric KPI tile, 1 integration icon cluster, and 1 cobalt `#2563EB` highlight tile.
- **Bilingual Copy:**
  - `title_i18n`: `en`: `"Modular Bento Grid"` | `id`: `"Grid Bento Modular"`
  - `summary_i18n`:
    - `en`: `"Scannable multi-span cards with soft elevation, clean borders, and structured micro-visuals for modern product showcases."`
    - `id`: `"Kartu multi-span yang mudah dipindai dengan elevasi lembut, border bersih, dan mikro-visual terstruktur untuk showcase produk modern."`
  - `description_i18n`:
    - `en`: `"Modular Bento Grid organizes complex product capabilities into self-contained rectangular tiles of varying visual weights. It works exceptionally well on both desktop and mobile because each module stacks naturally while giving visitors an instant overview of key features."`
    - `id`: `"Grid Bento Modular menata fitur produk yang kompleks ke dalam ubin persegi panjang dengan bobot visual bervariasi. Sangat efektif di desktop maupun mobile karena tiap modul mudah bertumpuk rapi sekaligus memberi gambaran cepat seluruh keunggulan produk."`
- **Do's & Don'ts:**
  - `en`:
    - `dos`: `["Vary tile spans (e.g., 2x2 anchor tile paired with 1x1 stat tiles) to create clear focal hierarchy", "Keep consistent outer padding and gap rhythm (16px or 20px)", "Put one focused idea or metric inside each tile"]`
    - `donts`: `["Do not cram more than 3 lines of prose inside a small 1x1 bento card", "Do not mix wildly different border radii across adjacent tiles"]`
  - `id`:
    - `dos`: `["Variasikan ukuran span ubin (mis. ubin utama 2x2 dipadu ubin metrik 1x1) untuk hierarki fokus", "Jaga konsistensi jarak gap dan padding (16px atau 20px)", "Isi setiap ubin dengan satu ide atau metrik spesifik saja"]`
    - `donts`: `["Jangan memadatkan lebih dari 3 baris teks pada kartu bento 1x1", "Jangan mencampur radius sudut yang berbeda-beda antar kartu bersebelahan"]`
- **Design Tokens:**
  - **Palette:**
    - `background`: `#F8FAFC` (Slate Mist)
    - `surface`: `#FFFFFF` (Pure Tile)
    - `text`: `#0F172A` (Deep Slate)
    - `textMuted`: `#475569` (Cool Slate)
    - `primary`: `#2563EB` (Cobalt Blue)
    - `primaryForeground`: `#FFFFFF` (Pure White)
    - `accent`: `#0EA5E9` (Sky Highlight)
    - `border`: `#E2E8F0` (Soft Hairline)
  - **Fonts:** `heading`: `"Inter"`, `body`: `"Inter"`, `mono`: `"JetBrains Mono"`, `googleFontsUrl`: `"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"`
  - **Radius:** `"1rem"` | **Shadow:** `"0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)"`
- **1-Click Prompt Pack:**
  - `layoutPrompt`:
    ```text
    Create a Modular Bento Grid landing page for {{BRAND_NAME}} aimed at {{TARGET_AUDIENCE}}. Start with a clean top header and compact hero leading to "{{PRIMARY_CTA}}", followed by a responsive 4-column bento grid (collapsing cleanly to 2 columns on tablet and 1 column on mobile). Include: one col-span-2 row-span-2 anchor feature tile with an embedded UI schematic, two col-span-1 KPI metric tiles, one col-span-2 horizontal workflow strip, and one cobalt-accented highlight tile. Keep uniform 16px gaps and 16px corner radius throughout.
    ```
  - `tokensPrompt`:
    ```text
    Implement the Modular Bento Grid palette in Tailwind CSS v4: page background #F8FAFC, card surface #FFFFFF, primary text #0F172A, muted text #475569, primary #2563EB, accent #0EA5E9, border #E2E8F0. Use Inter for headings (tight tracking -0.02em) and body, JetBrains Mono for metrics and badges. Apply 1rem border radius and ultra-subtle 1px borders with gentle hover elevation.
    ```
  - `auditPrompt`:
    ```text
    Audit this Bento Grid layout at 360px, 768px, and 1280px viewports: check for unbalanced orphan gaps in the CSS Grid, verify every card maintains equal internal padding (24px desktop, 16px mobile), ensure no text truncates awkwardly inside 1x1 tiles, and confirm hover transitions stay subtle (150-200ms).
    ```
  - `usageNotes_i18n`:
    - `en`: `"Great default choice for indie tools, dev utilities, and multi-feature SaaS landing pages."`
    - `id`: `"Pilihan default terbaik untuk indie tools, utilitas developer, dan landing page SaaS dengan banyak fitur."`

---

### 2.3 `dark-linear-saas` — Dark Linear SaaS
- **Metadata:** `style_category: "dark-saas"`, `website_types: ["saas-app", "landing-page", "directory-catalog"]`, `color_mood: "dark"`, `complexity: "intermediate"`, `is_featured: true`, `sort_order: 3`
- **FigCraft 16:9 Preview Brief:** Deep obsidian `#09090B` canvas with `#111114` layered surface cards, subtle top specular 1px `#27272A` borders, crisp `#FAFAFA` typography, indigo `#6366F1` primary button, and an embedded dark command-palette preview.
- **Bilingual Copy:**
  - `title_i18n`: `en`: `"Dark Linear SaaS"` | `id`: `"SaaS Gelap Bergaya Linear"`
  - `summary_i18n`:
    - `en`: `"Precision dark-mode interface featuring layered obsidian surfaces, 1px specular borders, and razor-sharp developer typography."`
    - `id`: `"Antarmuka dark-mode presisi dengan permukaan obsidian berlapis, border spekular 1px, dan tipografi tajam khas produk developer."`
  - `description_i18n`:
    - `en`: `"Dark Linear SaaS communicates engineering rigor and speed. Instead of pure #000000 backgrounds, it relies on calibrated dark zinc surfaces, hairline border luminosity, and restrained indigo highlights so code blocks, command menus, and dense data tables remain effortless to read."`
    - `id`: `"Gaya Dark Linear SaaS memancarkan presisi engineering dan kecepatan. Alih-alih latar #000000 pekat, gaya ini memanfaatkan lapisan dark zinc terkalibrasi, garis border halus, dan aksen indigo terkendali agar blok kode, command menu, dan tabel data tetap nyaman dibaca."`
- **Do's & Don'ts:**
  - `en`:
    - `dos`: `["Use stepped surface luminance (#09090B -> #111114 -> #18181B) instead of harsh drop shadows", "Keep hairline borders subtle (#27272A) with brighter hover states", "Highlight keyboard shortcuts (⌘K) and monospace status chips"]`
    - `donts`: `["Do not flood the entire screen with heavy neon purple glows", "Do not use low-contrast grey text below WCAG 4.5:1 on dark panels"]`
  - `id`:
    - `dos`: `["Gunakan gradasi tingkat kecerahan permukaan (#09090B -> #111114 -> #18181B) alih-alih shadow tebal", "Jaga garis border tetap halus (#27272A) dengan state hover lebih terang", "Tonjolkan pintasan keyboard (⌘K) dan chip status monospace"]`
    - `donts`: `["Jangan memenuhi seluruh layar dengan efek neon ungu berlebihan", "Jangan memakai teks abu-abu kontras rendah di bawah rasio WCAG 4.5:1"]`
- **Design Tokens:**
  - **Palette:**
    - `background`: `#09090B` (Obsidian Base)
    - `surface`: `#111114` (Elevated Zinc)
    - `text`: `#FAFAFA` (Crisp Chalk)
    - `textMuted`: `#A1A1AA` (Zinc Secondary)
    - `primary`: `#6366F1` (Electric Indigo)
    - `primaryForeground`: `#FFFFFF` (Pure White)
    - `accent`: `#22D3EE` (Signal Cyan)
    - `border`: `#27272A` (Specular Hairline)
  - **Fonts:** `heading`: `"Geist"`, `body`: `"Inter"`, `mono`: `"JetBrains Mono"`, `googleFontsUrl`: `"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"`
  - **Radius:** `"0.625rem"` | **Shadow:** `"0 0 0 1px rgba(255, 255, 255, 0.06), 0 12px 32px rgba(0, 0, 0, 0.45)"`
- **1-Click Prompt Pack:**
  - `layoutPrompt`:
    ```text
    Build a precision Dark Linear SaaS interface for {{BRAND_NAME}} serving {{TARGET_AUDIENCE}}. Use a deep #09090B backdrop with subtle top-edge radial highlight (max 8% opacity) and #111114 elevated panels bordered by 1px #27272A lines. Structure the page with a sleek sticky navbar (height 56px), high-impact hero with "{{PRIMARY_CTA}}" plus a realistic dark application frame preview, a 3-column feature row with crisp 16px Lucide icons, and a dense structured comparison/metrics band.
    ```
  - `tokensPrompt`:
    ```text
    Configure Tailwind CSS v4 tokens for Dark Linear SaaS: background #09090B, surface #111114, text #FAFAFA, muted #A1A1AA, primary #6366F1, accent #22D3EE, border #27272A, radius 0.625rem. Apply tabular-nums to all metrics and timestamps. Keep hover interactions crisp by brightening borders from #27272A to #3F3F46.
    ```
  - `auditPrompt`:
    ```text
    Review this dark-mode SaaS UI for craft and readability: confirm muted text (#A1A1AA) maintains >= 4.5:1 contrast against #111114, check that glow/gradient effects remain restrained and never obscure typography, verify focus rings are clearly visible in dark mode (#6366F1), and ensure code blocks and tables scroll cleanly on mobile.
    ```
  - `usageNotes_i18n`:
    - `en`: `"Ideal for developer tools, AI platforms, API dashboards, and technical SaaS products."`
    - `id`: `"Ideal untuk developer tools, platform AI, dashboard API, dan produk SaaS teknis."`

---

### 2.4 `neo-brutalism-web` — Neo-Brutalism Studio
- **Metadata:** `style_category: "neo-brutalism"`, `website_types: ["portfolio", "landing-page", "ecommerce-lite"]`, `color_mood: "vibrant"`, `complexity: "beginner"`, `is_featured: false`, `sort_order: 4`
- **FigCraft 16:9 Preview Brief:** Cream `#FFFDF5` background, thick `2px` `#111111` outlines, hard offset `4px 4px 0 #111111` shadows, energetic `#FFE600` yellow and `#FF5C8A` coral accent cards with chunky geometric sans typography.
- **Bilingual Copy:**
  - `title_i18n`: `en`: `"Neo-Brutalism Studio"` | `id`: `"Neo-Brutalisme Studio"`
  - `summary_i18n`:
    - `en`: `"Thick black borders, hard offset shadows, and punchy saturated accents for unmistakable, high-energy indie brands."`
    - `id`: `"Garis tepi hitam tebal, bayangan offset tegas, dan warna aksen cerah untuk brand indie yang langsung mencuri perhatian."`
  - `description_i18n`:
    - `en`: `"Neo-Brutalism rejects timid corporate minimalism in favor of playful tactile geometry: solid ink borders, zero-blur hard shadows, and unapologetic primary color blocks. When balanced with clean spacing and readable body fonts, it delivers memorable personality without sacrificing usability."`
    - `id`: `"Neo-Brutalisme menolak minimalisme korporat yang kaku lewat geometri taktil yang berani: border hitam solid, shadow tanpa blur, dan blok warna cerah. Bila dipadukan dengan spasi rapi dan font isi yang nyaman dibaca, gaya ini menghasilkan karakter kuat tanpa mengorbankan kegunaan."`
- **Do's & Don'ts:**
  - `en`:
    - `dos`: `["Use consistent 2px solid #111111 borders and hard 4px 4px 0px #111111 offset shadows", "Animate buttons on press by translating (+2px, +2px) and shrinking the hard shadow", "Keep body paragraphs on neutral cream/white surfaces for comfortable reading"]`
    - `donts`: `["Do not put long body copy on neon yellow or bright pink backgrounds", "Do not use blurry drop shadows—keep shadow blur strictly 0px"]`
  - `id`:
    - `dos`: `["Gunakan border solid 2px #111111 dan hard shadow 4px 4px 0px #111111 secara konsisten", "Berikan efek tekan tombol dengan menggeser (+2px, +2px) sambil mengecilkan shadow", "Letakkan paragraf panjang pada permukaan krem/putih netral agar tetap mudah dibaca"]`
    - `donts`: `["Jangan menaruh teks panjang di atas latar kuning terang atau pink mencolok", "Jangan memakai drop shadow buram—nilai blur shadow harus tepat 0px"]`
- **Design Tokens:**
  - **Palette:**
    - `background`: `#FFFDF5` (Warm Cream)
    - `surface`: `#FFFFFF` (Crisp Card)
    - `text`: `#111111` (Solid Ink)
    - `textMuted`: `#3F3F46` (Charcoal Copy)
    - `primary`: `#FFE600` (Acid Yellow)
    - `primaryForeground`: `#111111` (Solid Ink)
    - `accent`: `#FF5C8A` (Punch Coral)
    - `border`: `#111111` (Heavy Ink Border)
  - **Fonts:** `heading`: `"Space Grotesk"`, `body`: `"Plus Jakarta Sans"`, `mono`: `"Space Mono"`, `googleFontsUrl`: `"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&family=Space+Mono:wght@400;700&display=swap"`
  - **Radius:** `"0.375rem"` | **Shadow:** `"4px 4px 0px #111111"`
- **1-Click Prompt Pack:**
  - `layoutPrompt`:
    ```text
    Design a high-energy Neo-Brutalism Studio page for {{BRAND_NAME}} targeting {{TARGET_AUDIENCE}}. Set the canvas to #FFFDF5 with bold 2px solid #111111 borders and hard 4px 4px 0px #111111 shadows on cards and buttons. Feature a punchy split hero with oversized Space Grotesk typography, an Acid Yellow (#FFE600) primary button "{{PRIMARY_CTA}}" with tactile press-down hover state, a sticker-style marquee/badge row, and a bold 3-card showcase grid where only card headers or badges carry saturated accents.
    ```
  - `tokensPrompt`:
    ```text
    Apply Neo-Brutalism design tokens in Tailwind CSS v4: background #FFFDF5, card surface #FFFFFF, ink #111111, muted #3F3F46, primary #FFE600 (ink foreground #111111), accent #FF5C8A, border #111111 (2px solid), radius 0.375rem, hard shadow "4px 4px 0px #111111". Use Space Grotesk Bold for headings and Plus Jakarta Sans for clean body readability.
    ```
  - `auditPrompt`:
    ```text
    Inspect this Neo-Brutalist UI for balance and accessibility: verify every button and card uses exact 0px-blur shadows, confirm #111111 text on #FFE600 and #FF5C8A meets WCAG AA contrast, check that thick borders do not double-stack awkwardly between adjacent grid items, and ensure mobile layouts stay uncluttered.
    ```
  - `usageNotes_i18n`:
    - `en`: `"Stands out instantly for creative portfolios, creator tools, community events, and micro-products."`
    - `id`: `"Sangat menonjol untuk portofolio kreatif, alat kreator, situs acara komunitas, dan produk mikro."`

---

### 2.5 `warm-minimalist-portfolio` — Warm Minimalist Portfolio
- **Metadata:** `style_category: "minimalist-portfolio"`, `website_types: ["portfolio", "content-blog", "landing-page"]`, `color_mood: "warm"`, `complexity: "beginner"`, `is_featured: true`, `sort_order: 5`
- **FigCraft 16:9 Preview Brief:** Soft alabaster `#FAF8F5` background, editorial serif display heading paired with clean sans body, warm clay `#B45309` subtle CTA link, generous vertical breathing room, and two frameless 16:9 case-study cards.
- **Bilingual Copy:**
  - `title_i18n`: `en`: `"Warm Minimalist Portfolio"` | `id`: `"Portofolio Minimalis Hangat"`
  - `summary_i18n`:
    - `en`: `"Calm editorial warmth combining refined serif display titles, tactile stone neutrals, and distraction-free case study storytelling."`
    - `id`: `"Ketenangan editorial hangat yang memadukan judul serif elegan, nuansa netral batu hangat, dan penceritaan studi kasus bebas distraksi."`
  - `description_i18n`:
    - `en`: `"Warm Minimalist Portfolio replaces sterile cold white with soft organic paper tones and humanist typography. It puts your writing, case studies, and shipped work front and center, creating an approachable yet executive impression for recruiters and design-conscious clients."`
    - `id`: `"Portofolio Minimalis Hangat menggantikan putih dingin yang kaku dengan rona kertas organik lembut dan tipografi humanis. Gaya ini menempatkan karya, tulisan, dan studi kasus sebagai pusat perhatian untuk memberi kesan ramah namun berkelas bagi rekruter dan klien."`
- **Do's & Don'ts:**
  - `en`:
    - `dos`: `["Pair an expressive serif display font (Instrument Serif / Fraunces) with a calm sans-serif body", "Keep line lengths to 60–70 characters (max-w-prose) for effortless reading", "Use generous vertical spacing (96px–128px between major sections)"]`
    - `donts`: `["Do not clutter the navigation bar with more than 4–5 links", "Do not use heavy box borders around every paragraph or list item"]`
  - `id`:
    - `dos`: `["Padukan font judul serif ekspresif (Instrument Serif / Fraunces) dengan font isi sans-serif yang tenang", "Batasi panjang baris teks pada 60–70 karakter (max-w-prose) agar nyaman dibaca", "Berikan jarak vertikal yang lega (96px–128px antar bagian utama)"]`
    - `donts`: `["Jangan menjejali navbar dengan lebih dari 4–5 tautan", "Jangan membungkus setiap paragraf atau daftar dengan border kotak yang berat"]`
- **Design Tokens:**
  - **Palette:**
    - `background`: `#FAF8F5` (Alabaster Linen)
    - `surface`: `#F2EDE6` (Warm Sand)
    - `text`: `#1C1917` (Espresso Charcoal)
    - `textMuted`: `#57534E` (Warm Stone)
    - `primary`: `#9A3412` (Terracotta Clay)
    - `primaryForeground`: `#FFFBF7` (Warm White)
    - `accent`: `#D97706` (Amber Ochre)
    - `border`: `#E5DFD5` (Soft Pebble)
  - **Fonts:** `heading`: `"Fraunces"`, `body`: `"Plus Jakarta Sans"`, `mono`: `"JetBrains Mono"`, `googleFontsUrl`: `"https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=JetBrains+Mono:wght@400&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"`
  - **Radius:** `"0.75rem"` | **Shadow:** `"0 4px 20px rgba(28, 25, 23, 0.05)"`
- **1-Click Prompt Pack:**
  - `layoutPrompt`:
    ```text
    Design a Warm Minimalist Portfolio website for {{BRAND_NAME}} speaking to {{TARGET_AUDIENCE}}. Use a calm single-column container (max-w-5xl) on an Alabaster Linen (#FAF8F5) canvas. Include a minimal header (brand wordmark + 4 links), an editorial serif hero statement with a subtle Terracotta (#9A3412) CTA "{{PRIMARY_CTA}}", a 2-column selected works grid with clean 16:9 image frames and short outcome captions, an about/experience timeline separated by subtle #E5DFD5 dividers, and a serene contact footer.
    ```
  - `tokensPrompt`:
    ```text
    Set up Warm Minimalist tokens in Tailwind CSS v4: background #FAF8F5, surface #F2EDE6, text #1C1917, muted #57534E, primary #9A3412 (foreground #FFFBF7), accent #D97706, border #E5DFD5, radius 0.75rem. Use Fraunces (500/600) for display titles and Plus Jakarta Sans for clean UI & body copy with generous 1.7 line-height.
    ```
  - `auditPrompt`:
    ```text
    Review this Warm Minimalist layout for restraint and elegance: verify section rhythm has ample breathing room, ensure no harsh #000000 or pure cold #FFFFFF breaks the warm stone palette, check that serif headings scale gracefully down to 360px mobile screens without awkward word breaks, and confirm images maintain a crisp 16:9 ratio.
    ```
  - `usageNotes_i18n`:
    - `en`: `"Top pick for personal flagship portfolios, consultant sites, digital gardens, and long-form essays."`
    - `id`: `"Pilihan utama untuk portofolio flagship pribadi, situs konsultan, digital garden, dan tulisan esai."`

---

### 2.6 `glassmorphism-aurora` — Glassmorphism Aurora
- **Metadata:** `style_category: "glassmorphism"`, `website_types: ["landing-page", "saas-app"]`, `color_mood: "dark"`, `complexity: "advanced"`, `is_featured: false`, `sort_order: 6`
- **FigCraft 16:9 Preview Brief:** Deep midnight `#070B19` background with controlled ambient teal/violet aurora mesh softly behind frosted translucent `#111936` glass cards (`backdrop-blur-md`, 1px semi-transparent white top rim), luminous `#38BDF8` CTA.
- **Bilingual Copy:**
  - `title_i18n`: `en`: `"Glassmorphism Aurora"` | `id`: `"Glassmorphism Aurora"`
  - `summary_i18n`:
    - `en`: `"Frosted translucent glass layers floating over calibrated midnight aurora meshes with crisp specular edge highlights."`
    - `id`: `"Lapisan kaca buram translusen yang melayang di atas mesh aurora tengah malam dengan tepi spekular tajam."`
  - `description_i18n`:
    - `en`: `"Glassmorphism Aurora creates spatial depth and futuristic polish for AI launches and flagship product reveals. The key to making it look refined rather than muddy is keeping frosted surfaces readable (at least 65% dark fill opacity under blur), using crisp 1px light-catching borders, and respecting prefers-reduced-motion."`
    - `id`: `"Glassmorphism Aurora menghadirkan kedalaman spasial dan kesan futuristik untuk peluncuran produk AI maupun showcase flagship. Kuncinya agar tetap rapi dan tidak kusam adalah menjaga keterbacaan panel kaca (opasitas gelap memadai di balik blur), border spekular 1px yang tajam, serta mematuhi prefers-reduced-motion."`
- **Do's & Don'ts:**
  - `en`:
    - `dos`: `["Combine backdrop-blur-md with a tinted translucent dark surface (rgba(17,25,54,0.72)) so text contrast stays >= 4.5:1", "Add a subtle 1px border rgba(255,255,255,0.14) to define glass edges", "Provide a clean solid-surface fallback for low-power devices or prefers-reduced-transparency"]`
    - `donts`: `["Do not stack more than two blurred glass layers on top of each other (hurts GPU performance)", "Do not place bright white text directly over bright cyan aurora hotspots"]`
  - `id`:
    - `dos`: `["Padukan backdrop-blur-md dengan latar gelap translusen (rgba(17,25,54,0.72)) agar kontras teks tetap >= 4.5:1", "Tambahkan border tipis 1px rgba(255,255,255,0.14) untuk mempertegas tepi panel kaca", "Sediakan fallback permukaan solid untuk perangkat hemat daya"]`
    - `donts`: `["Jangan menumpuk lebih dari dua lapis backdrop-blur sekaligus (membebani GPU)", "Jangan menaruh teks putih langsung di atas area aurora cyan yang terlalu terang"]`
- **Design Tokens:**
  - **Palette:**
    - `background`: `#070B19` (Midnight Cosmos)
    - `surface`: `#111936` (Frosted Indigo Glass Base)
    - `text`: `#F8FAFC` (Ice White)
    - `textMuted`: `#94A3B8` (Mist Slate)
    - `primary`: `#38BDF8` (Aurora Cyan)
    - `primaryForeground`: `#070B19` (Midnight Ink)
    - `accent`: `#A78BFA` (Nebula Violet)
    - `border`: `#263354` (Specular Rim Base)
  - **Fonts:** `heading`: `"Plus Jakarta Sans"`, `body`: `"Inter"`, `mono`: `"JetBrains Mono"`, `googleFontsUrl`: `"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"`
  - **Radius:** `"1rem"` | **Shadow:** `"0 16px 40px rgba(3, 7, 18, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12)"`
- **1-Click Prompt Pack:**
  - `layoutPrompt`:
    ```text
    Create a refined Glassmorphism Aurora launch page for {{BRAND_NAME}} targeting {{TARGET_AUDIENCE}}. Anchor the background in deep #070B19 with two soft, static ambient radial gradients (#38BDF8 and #A78BFA at <= 18% opacity) positioned cleanly behind the hero and feature showcase. Render foreground containers as frosted glass cards (bg-[#111936]/75 backdrop-blur-md border border-white/15 rounded-2xl). Include a glass floating navbar, luminous hero with primary CTA "{{PRIMARY_CTA}}", a 3-card capability showcase, and an interactive spec highlight panel.
    ```
  - `tokensPrompt`:
    ```text
    Configure Glassmorphism Aurora tokens in Tailwind CSS v4: background #070B19, glass base #111936 (use at 70-80% opacity with backdrop-blur-md), text #F8FAFC, muted #94A3B8, primary #38BDF8 (dark foreground #070B19), accent #A78BFA, border #263354 (or rgba(255,255,255,0.14)), radius 1rem. Keep animations subtle and honor prefers-reduced-motion.
    ```
  - `auditPrompt`:
    ```text
    Audit this Glassmorphism Aurora page for performance and legibility: check that every text label over translucent glass achieves >= 4.5:1 contrast even where aurora blobs sit underneath, ensure no more than one nested backdrop-filter layer is active, verify smooth 60fps scrolling on mobile, and confirm buttons remain crisp without muddy blur halos.
    ```
  - `usageNotes_i18n`:
    - `en`: `"Best for flagship AI product reveals, interactive tool showcases, and modern SaaS hero sections."`
    - `id`: `"Terbaik untuk halaman peluncuran produk AI, showcase alat interaktif, dan bagian hero SaaS modern."`

---

## 3. Hosting & Deployment Matrix (`hosting_providers` — 8 Records)

> Seluruh 8 provider terhubung ke track `website` (dan siap di-link ke `saas` di Phase 2) dengan `status: "published"`.

| # | Slug | Name | Category | Pricing Tier | Starting Price (USD) | SSR | DB | Setup Diff (1–5) | Recommender Tags |
| :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | `vercel` | Vercel | `frontend_hosting` | `freemium` | `0.00` (Pro `$20`) | `true` | `false` | `1` | `nextjs-optimal`, `zero-config`, `budget-zero`, `preview-deploys` |
| 2 | `cloudflare-pages-workers` | Cloudflare Pages / Workers | `frontend_hosting` | `free_generous` | `0.00` (Paid `$5`) | `true` | `false` | `2` | `unlimited-bandwidth`, `edge-global`, `budget-zero`, `static-optimal` |
| 3 | `netlify` | Netlify | `frontend_hosting` | `freemium` | `0.00` (Pro `$19`) | `true` | `false` | `1` | `static-optimal`, `forms-builtin`, `budget-zero`, `preview-deploys` |
| 4 | `supabase` | Supabase | `database_baas` | `freemium` | `0.00` (Pro `$25`) | `false` | `true` | `2` | `postgres-auth`, `rls-builtin`, `budget-zero`, `realtime` |
| 5 | `cloudflare-r2` | Cloudflare R2 | `object_storage` | `free_generous` | `0.00` (Pay-as-you-go) | `false` | `false` | `2` | `zero-egress`, `media-heavy`, `s3-compatible`, `budget-zero` |
| 6 | `neon` | Neon | `database_baas` | `freemium` | `0.00` (Launch `$19`) | `false` | `true` | `2` | `postgres-only`, `serverless-branching`, `budget-zero` |
| 7 | `coolify-vps` | Coolify on VPS (Hetzner/DO) | `self_hosted_vps` | `paid` | `5.00` | `true` | `true` | `4` | `self-host`, `predictable-cost`, `long-running`, `all-in-one` |
| 8 | `railway` | Railway | `fullstack_paas` | `paid` | `5.00` | `true` | `true` | `2` | `long-running`, `docker-friendly`, `all-in-one`, `low-cost-scalable` |

### Bilingual Detail per Provider

1. **`vercel`** (`https://vercel.com/docs`, `best_for_project_types: ["nextjs-fullstack", "static-landing", "media-heavy-catalog"]`)
   - `tagline_i18n`: `en`: `"Zero-config deployment platform built by the creators of Next.js."` | `id`: `"Platform deployment tanpa konfigurasi rumit buatan pembuat Next.js."`
   - `free_tier_limits_i18n`: `en`: `"Hobby tier free for personal/non-commercial projects; 100GB bandwidth, automatic preview URLs, Serverless Functions."` | `id`: `"Tier Hobby gratis untuk proyek personal/non-komersial; bandwidth 100GB, URL preview otomatis, Serverless Functions."`
   - `pros_i18n`:
     - `en`: `["Native Next.js App Router, ISR & revalidateTag support", "Instant GitHub PR preview deployments", "1-minute setup with automatic HTTPS"]`
     - `id`: `["Dukungan native terbaik untuk Next.js App Router, ISR & revalidateTag", "URL preview otomatis untuk setiap PR GitHub", "Setup 1 menit dengan HTTPS otomatis"]`
   - `cons_i18n`:
     - `en`: `["Hobby tier is non-commercial only (commercial use requires Pro $20/mo)", "Usage overages can spike if images or APIs are uncached"]`
     - `id`: `["Tier Hobby hanya untuk non-komersial (komersial wajib Pro $20/bulan)", "Biaya overage dapat naik jika gambar atau API tidak di-cache dengan baik"]`

2. **`cloudflare-pages-workers`** (`https://developers.cloudflare.com/workers/`, `best_for_project_types: ["static-landing", "media-heavy-catalog", "nextjs-fullstack"]`)
   - `tagline_i18n`: `en`: `"Global edge network with unlimited static bandwidth and affordable Workers compute."` | `id`: `"Jaringan edge global dengan bandwidth statis tak terbatas dan komputasi Workers yang sangat hemat."`
   - `free_tier_limits_i18n`: `en`: `"Unlimited static requests & bandwidth on free tier; 100,000 Workers requests/day; commercial use allowed."` | `id`: `"Request & bandwidth statis tak terbatas di tier gratis; 100.000 request Workers/hari; boleh untuk komersial."`
   - `pros_i18n`:
     - `en`: `["Commercial projects allowed on the free tier", "Zero bandwidth surprise bills for static assets", "Tight native integration with R2, D1, and Cloudflare DNS"]`
     - `id`: `["Proyek komersial diizinkan pada tier gratis", "Bebas kejutan tagihan bandwidth untuk aset statis", "Integrasi native erat dengan R2, D1, dan Cloudflare DNS"]`
   - `cons_i18n`:
     - `en`: `["Next.js App Router requires OpenNext adapter configuration", "Node.js API compatibility edge cases on Workers runtime"]`
     - `id`: `["Next.js App Router memerlukan konfigurasi adapter OpenNext", "Beberapa API Node.js tertentu memiliki keterbatasan di runtime Workers"]`

3. **`netlify`** (`https://docs.netlify.com/`, `best_for_project_types: ["static-landing", "nextjs-fullstack"]`)
   - `tagline_i18n`: `en`: `"Developer-friendly static & Jamstack hosting with built-in forms and split testing."` | `id`: `"Hosting statis & Jamstack ramah developer dengan fitur form dan deploy preview bawaan."`
   - `free_tier_limits_i18n`: `en`: `"100GB bandwidth/month, 300 build minutes/month, 100 built-in form submissions/month."` | `id`: `"Bandwidth 100GB/bulan, 300 menit build/bulan, 100 submisi form bawaan/bulan."`
   - `pros_i18n`:
     - `en`: `["Built-in Netlify Forms for static contact pages without a backend", "Clean Git deploy previews and instant rollbacks", "Great support for Astro, Vite, and Hugo"]`
     - `id`: `["Fitur Netlify Forms bawaan untuk halaman kontak statis tanpa backend", "Deploy preview Git dan rollback instan yang rapi", "Dukungan sangat baik untuk Astro, Vite, dan Hugo"]`
   - `cons_i18n`:
     - `en`: `["Next.js bleeding-edge features generally land on Vercel first", "300 build minutes can run out on frequent solo deployments"]`
     - `id`: `["Fitur terbaru Next.js biasanya hadir lebih dulu di Vercel", "Kuota 300 menit build bisa cepat habis jika sering deploy"]`

4. **`supabase`** (`https://supabase.com/docs`, `best_for_project_types: ["nextjs-fullstack", "media-heavy-catalog"]`)
   - `tagline_i18n`: `en`: `"Open-source Postgres platform with built-in Auth, Row-Level Security, and Realtime."` | `id`: `"Platform PostgreSQL open-source dengan Auth, Row-Level Security, dan Realtime bawaan."`
   - `free_tier_limits_i18n`: `en`: `"2 active projects, 500MB Postgres database, 50,000 MAU Auth, 1GB file storage (pauses after 7 days of inactivity)."` | `id`: `"2 proyek aktif, database Postgres 500MB, 50.000 MAU Auth, storage 1GB (otomatis pause jika 7 hari tanpa aktivitas)."`
   - `pros_i18n`:
     - `en`: `["Full PostgreSQL + Auth + RLS in one dashboard", "TypeScript types auto-generated directly from DB schema", "Easy to migrate away because it is standard Postgres"]`
     - `id`: `["PostgreSQL penuh + Auth + RLS dalam satu dashboard", "Tipe TypeScript dapat di-generate otomatis dari skema database", "Mudah dipindahkan kapan saja karena memakai PostgreSQL standar"]`
   - `cons_i18n`:
     - `en`: `["Free projects pause after 7 days with zero traffic", "Storage egress quota on free tier is smaller than Cloudflare R2"]`
     - `id`: `["Proyek gratis otomatis jeda setelah 7 hari tanpa trafik", "Kuota egress storage di tier gratis jauh lebih kecil dibanding Cloudflare R2"]`

5. **`cloudflare-r2`** (`https://developers.cloudflare.com/r2/`, `best_for_project_types: ["media-heavy-catalog", "nextjs-fullstack"]`)
   - `tagline_i18n`: `en`: `"S3-compatible object storage with zero egress fees for images and media."` | `id`: `"Object storage kompatibel S3 dengan biaya egress nol untuk gambar dan media."`
   - `free_tier_limits_i18n`: `en`: `"10GB storage/month, 1M Class A ops, 10M Class B ops, and $0 egress bandwidth every month."` | `id`: `"Storage 10GB/bulan, 1 juta operasi Class A, 10 juta Class B, dan $0 biaya egress bandwidth setiap bulan."`
   - `pros_i18n`:
     - `en`: `["Zero egress fees—safe for high-resolution UI screenshot catalogs", "Standard AWS S3v3 SDK & presigned PUT URLs work out of the box", "Custom domain CDN delivery via Cloudflare"]`
     - `id`: `["Tanpa biaya egress—aman untuk katalog penuh gambar UI resolusi tinggi", "Kompatibel langsung dengan AWS S3v3 SDK & presigned PUT URL", "Pengiriman CDN dengan domain kustom melalui Cloudflare"]`
   - `cons_i18n`:
     - `en`: `["Requires a credit card on file to activate R2 even on the free tier", "CORS policy must be configured explicitly for browser PUT uploads"]`
     - `id`: `["Membutuhkan kartu pembayaran untuk aktivasi R2 meski tetap gratis di bawah kuota", "Kebijakan CORS wajib diatur manual untuk upload PUT langsung dari browser"]`

6. **`neon`** (`https://neon.tech/docs`, `best_for_project_types: ["nextjs-fullstack", "long-running-backend"]`)
   - `tagline_i18n`: `en`: `"Serverless PostgreSQL with instant database branching and scale-to-zero."` | `id`: `"PostgreSQL serverless dengan fitur database branching instan dan scale-to-zero."`
   - `free_tier_limits_i18n`: `en`: `"0.5GB storage, 190 compute hours/month, and instant database branches for PR previews."` | `id`: `"Storage 0,5GB, 190 jam komputasi/bulan, dan branch database instan untuk preview PR."`
   - `pros_i18n`:
     - `en`: `["Branch your Postgres database like Git for preview environments", "Scales to zero automatically without manual pause/unpause clicks", "Works seamlessly with Drizzle ORM and Prisma"]`
     - `id`: `["Bisa membuat branch database layaknya Git untuk environment preview", "Scale-to-zero otomatis tanpa perlu menyalakan ulang manual", "Sangat cocok dipadukan dengan Drizzle ORM dan Prisma"]`
   - `cons_i18n`:
     - `en`: `["Database only—you must pair it with a separate Auth provider", "Brief cold start (~300–500ms) when waking from idle"]`
     - `id`: `["Hanya database—perlu dipasangkan dengan layanan Auth terpisah", "Ada sedikit cold start (~300–500ms) saat bangun dari kondisi idle"]`

7. **`coolify-vps`** (`https://coolify.io/docs`, `best_for_project_types: ["long-running-backend", "nextjs-fullstack", "media-heavy-catalog"]`)
   - `tagline_i18n`: `en`: `"Open-source self-hosted PaaS (Vercel/Heroku alternative) running on your own affordable VPS."` | `id`: `"PaaS self-hosted open-source (alternatif Vercel/Heroku) di atas VPS pribadi dengan biaya tetap."`
   - `free_tier_limits_i18n`: `en`: `"Coolify software is 100% free & open-source; you only pay for the VPS (~$5/mo on Hetzner/DO)."` | `id`: `"Software Coolify 100% gratis & open-source; kamu hanya membayar sewa VPS (~$5/bulan di Hetzner/DO)."`
   - `pros_i18n`:
     - `en`: `["Flat predictable monthly bill—host multiple apps & Postgres DBs on one server", "Supports long-running workers, cron jobs, and Docker Compose", "No vendor lock-in or surprise serverless overages"]`
     - `id`: `["Tagihan bulanan tetap & terprediksi—bisa host banyak aplikasi & Postgres dalam 1 server", "Mendukung background worker, cron job, dan Docker Compose tanpa timeout", "Bebas vendor lock-in dan lonjakan biaya serverless"]`
   - `cons_i18n`:
     - `en`: `["You own OS updates, backups, and uptime monitoring", "No built-in global edge CDN unless fronted by Cloudflare"]`
     - `id`: `["Pembaruan OS, backup database, dan monitoring uptime menjadi tanggung jawab sendiri", "Belum memiliki edge CDN global bawaan kecuali dipadukan dengan Cloudflare"]`

8. **`railway`** (`https://docs.railway.com/`, `best_for_project_types: ["long-running-backend", "nextjs-fullstack"]`)
   - `tagline_i18n`: `en`: `"Effortless container & full-stack PaaS with usage-based pricing and 1-click Postgres/Redis."` | `id`: `"PaaS kontainer & full-stack super praktis dengan harga berbasis pemakaian dan Postgres/Redis 1 klik."`
   - `free_tier_limits_i18n`: `en`: `"$5 trial credit to start; Hobby plan starts at $5/mo including $5 of usage credit."` | `id`: `"Kredit uji coba $5 di awal; paket Hobby mulai $5/bulan sudah termasuk kredit pemakaian $5."`
   - `pros_i18n`:
     - `en`: `["Deploys Next.js, Node workers, Python APIs, and Postgres on one canvas", "Zero serverless execution timeouts for long-running jobs", "Clean environment variable sharing across services"]`
     - `id`: `["Deploy Next.js, Node worker, API Python, dan Postgres dalam satu kanvas", "Tanpa batas timeout serverless untuk proses backend yang lama", "Berbagi environment variables antar layanan sangat mudah"]`
   - `cons_i18n`:
     - `en`: `["Not permanently $0/mo once trial credits expire", "Single-region deployment per service on entry plans"]`
     - `id`: `["Tidak permanen $0/bulan setelah kredit uji coba habis", "Deployment masih single-region per layanan pada paket dasar"]`

---

## 4. Deploy Playbooks (`deploy_playbooks` — 5 Stages for `website` Track)

> Semua checklist menggunakan kontrak konsisten `[{ key, label: { en, id }, isCritical }]`.

### Stage 1: `github_setup` — GitHub & Repository Hygiene (`sort_order: 1`)
- **Title:** `en`: `"1. GitHub & Repository Hygiene"` | `id`: `"1. GitHub & Kebersihan Repositori"`
- **Summary:** `en`: `"Lock down secrets, establish clean branches, and verify local production builds before connecting a host."` | `id`: `"Amankan secret, rapikan branch, dan pastikan production build lulus di lokal sebelum menghubungkan hosting."`
- **Steps Summary:** (1) Verify `.gitignore` excludes `.env*`, `.next`, `node_modules`; (2) Commit `.env.example` with placeholder keys only; (3) Run `npm run lint && npx tsc --noEmit && npm run build` locally; (4) Push `main` branch to GitHub.
- **Checklist (`checklist_items_i18n`):**
  ```json
  [
    { "key": "gh_gitignore_env", "label": { "en": "Verify .env.local and secrets are ignored in .gitignore and never committed", "id": "Pastikan .env.local dan file secret masuk .gitignore serta tidak pernah ter-commit" }, "isCritical": true },
    { "key": "gh_env_example", "label": { "en": "Maintain an up-to-date .env.example listing all required variables", "id": "Sediakan file .env.example terbaru yang mencatat seluruh variabel yang dibutuhkan" }, "isCritical": false },
    { "key": "gh_local_build", "label": { "en": "Local typecheck (tsc --noEmit), lint, and production build pass with 0 errors", "id": "Typecheck lokal (tsc --noEmit), lint, dan production build lulus dengan 0 error" }, "isCritical": true }
  ]
  ```

### Stage 2: `env_vars` — Environment Variables & Secrets (`sort_order: 2`)
- **Title:** `en`: `"2. Environment Variables & Secrets"` | `id`: `"2. Environment Variables & Secrets"`
- **Summary:** `en`: `"Separate public NEXT_PUBLIC_* variables from server-only keys across Preview and Production scopes."` | `id`: `"Pisahkan variabel publik NEXT_PUBLIC_* dari kunci khusus server pada lingkungan Preview dan Production."`
- **Steps Summary:** (1) Audit every `NEXT_PUBLIC_` key—never expose `SERVICE_ROLE` or R2 secret keys to the client; (2) Populate Vercel Environment Variables separately for Preview vs Production; (3) Configure Cloudflare R2 CORS to allow your production domain & `*.vercel.app`.
- **Checklist (`checklist_items_i18n`):**
  ```json
  [
    { "key": "env_no_secret_public", "label": { "en": "Confirm no private API key or service role key uses the NEXT_PUBLIC_ prefix", "id": "Pastikan tidak ada API key privat atau service role key memakai awalan NEXT_PUBLIC_" }, "isCritical": true },
    { "key": "env_vercel_set", "label": { "en": "All Supabase, Cloudflare R2, and NEXT_PUBLIC_SITE_URL variables are set in Vercel", "id": "Seluruh variabel Supabase, Cloudflare R2, dan NEXT_PUBLIC_SITE_URL sudah diisi di Vercel" }, "isCritical": true },
    { "key": "env_r2_cors", "label": { "en": "Cloudflare R2 bucket CORS allows PUT uploads from the production domain", "id": "CORS bucket Cloudflare R2 mengizinkan upload PUT dari domain production" }, "isCritical": true }
  ]
  ```

### Stage 3: `deployment` — Production Build & Deploy (`sort_order: 3`)
- **Title:** `en`: `"3. Production Build & Deploy"` | `id`: `"3. Production Build & Deploy"`
- **Summary:** `en`: `"Connect GitHub to Vercel, validate Preview URLs, and smoke-test SSR/ISR routes plus admin protection."` | `id`: `"Hubungkan GitHub ke Vercel, verifikasi URL Preview, serta lakukan smoke test pada rute SSR/ISR dan proteksi admin."`
- **Steps Summary:** (1) Import repository on Vercel and select Node.js 20+; (2) Deploy Preview first and verify `/en`, `/id`, `/admin/login`, and image loading; (3) Promote to Production and verify zero 500s in Runtime Logs.
- **Checklist (`checklist_items_i18n`):**
  ```json
  [
    { "key": "dep_preview_smoke", "label": { "en": "Smoke-test both /en and /id routes on the Vercel Preview deployment", "id": "Lakukan smoke test pada rute /en dan /id di Vercel Preview deployment" }, "isCritical": true },
    { "key": "dep_admin_guard", "label": { "en": "Verify unauthenticated visits to /admin redirect cleanly to /admin/login", "id": "Pastikan akses tanpa login ke /admin otomatis redirect ke /admin/login" }, "isCritical": true },
    { "key": "dep_r2_upload_live", "label": { "en": "Test uploading a 16:9 image via /admin and confirm public CDN rendering", "id": "Uji unggah gambar 16:9 lewat /admin dan pastikan tampil lancar via CDN publik" }, "isCritical": true }
  ]
  ```

### Stage 4: `domain_dns` — Custom Domain, SSL & DNS (`sort_order: 4`)
- **Title:** `en`: `"4. Custom Domain, SSL & DNS"` | `id`: `"4. Domain Kustom, SSL & DNS"`
- **Summary:** `en`: `"Attach your root domain, media subdomain for R2, enforce HTTPS, and lock in canonical www/apex redirects."` | `id`: `"Hubungkan domain utama, subdomain media untuk R2, aktifkan HTTPS penuh, dan tetapkan redirect kanonik www/apex."`
- **Steps Summary:** (1) Point apex `A` record (`76.76.21.21`) and `www` `CNAME` (`cname.vercel-dns.com`) in Cloudflare/registrar DNS; (2) Attach `media.<yourdomain>` custom domain to your Cloudflare R2 bucket; (3) Update `NEXT_PUBLIC_SITE_URL` and Supabase Auth Redirect URLs to the production HTTPS domain.
- **Checklist (`checklist_items_i18n`):**
  ```json
  [
    { "key": "dns_apex_www", "label": { "en": "Root domain and www subdomain resolve with valid HTTPS SSL certificates", "id": "Domain utama dan subdomain www aktif dengan sertifikat SSL HTTPS valid" }, "isCritical": true },
    { "key": "dns_r2_custom", "label": { "en": "Custom media subdomain is connected to Cloudflare R2 and matches NEXT_PUBLIC_R2_PUBLIC_URL", "id": "Subdomain media kustom terhubung ke Cloudflare R2 dan cocok dengan NEXT_PUBLIC_R2_PUBLIC_URL" }, "isCritical": true },
    { "key": "dns_auth_urls", "label": { "en": "Supabase Auth Site URL and Redirect URLs updated to production domain", "id": "Site URL dan Redirect URLs di Supabase Auth sudah diperbarui ke domain production" }, "isCritical": true }
  ]
  ```

### Stage 5: `production_seo` — Production SEO & Launch Readiness (`sort_order: 5`)
- **Title:** `en`: `"5. Production SEO & Launch Checklist"` | `id`: `"5. SEO Produksi & Checklist Peluncuran"`
- **Summary:** `en`: `"Ensure search engines index both EN & ID pages cleanly, block /admin, and validate Open Graph previews & Core Web Vitals."` | `id`: `"Pastikan mesin pencari mengindeks halaman EN & ID secara bersih, memblokir /admin, serta memvalidasi Open Graph & Core Web Vitals."`
- **Ready-to-Copy Snippets Included in Playbook:**
  - `src/app/robots.ts`:
    ```ts
    import type { MetadataRoute } from 'next';

    export default function robots(): MetadataRoute.Robots {
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vibeplaybook.dev';
      return {
        rules: [
          { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
      };
    }
    ```
  - `src/app/sitemap.ts` (includes `/en/*`, `/id/*`, and dynamic published `design_trends` slugs with `alternates.languages`).
- **Checklist (`checklist_items_i18n`):**
  ```json
  [
    { "key": "seo_robots_txt", "label": { "en": "/robots.txt is live, links sitemap.xml, and disallows /admin/ and /api/", "id": "/robots.txt aktif, mencantumkan sitemap.xml, dan memblokir /admin/ serta /api/" }, "isCritical": true },
    { "key": "seo_sitemap_xml", "label": { "en": "/sitemap.xml lists all public EN & ID routes plus published design trend slugs", "id": "/sitemap.xml memuat seluruh rute publik EN & ID beserta slug design trend yang terbit" }, "isCritical": true },
    { "key": "seo_hreflang_canonical", "label": { "en": "Canonical URL and hreflang (en, id, x-default) tags render cleanly on public pages", "id": "Tag canonical URL dan hreflang (en, id, x-default) tampil valid di halaman publik" }, "isCritical": true },
    { "key": "seo_og_preview", "label": { "en": "Open Graph title, description, and 1200x630 image verified via social card debugger", "id": "Judul, deskripsi, dan gambar Open Graph 1200x630 terverifikasi di social card debugger" }, "isCritical": true },
    { "key": "seo_lighthouse_cwv", "label": { "en": "Lighthouse audit scores Performance >= 90, Accessibility >= 95, SEO = 100", "id": "Audit Lighthouse mencapai Performance >= 90, Accessibility >= 95, dan SEO = 100" }, "isCritical": true }
  ]
  ```

---

## 5. Prompt & Setup Vault (`prompt_snippets` — 6 Records)

> Seluruh 6 snippet terhubung ke track `website` dengan `status: "published"`.

### 5.1 `agents-md-nextjs-supabase` — Production `AGENTS.md` Template (Next.js + Supabase)
- **Category:** `agent_rules` | **File Name:** `AGENTS.md` | **Target Tools:** `["Antigravity", "Codex", "Cursor", "Claude Code"]` | **Tags:** `["nextjs", "supabase", "guardrails", "typescript"]` | **Sort Order:** `1`
- **Title:** `en`: `"Production AGENTS.md (Next.js + Supabase + Tailwind)"` | `id`: `"Template AGENTS.md Produksi (Next.js + Supabase + Tailwind)"`
- **Description:** `en`: `"Drop-in repository rulebook that keeps AI coding agents aligned with your PRD, strict TypeScript, RLS security, and responsive QA."` | `id`: `"Aturan repositori siap pakai agar AI coding agent tetap disiplin terhadap PRD, TypeScript ketat, keamanan RLS, dan QA responsif."`
- **Content:**
  ```markdown
  # AGENTS.md — Project Engineering Guardrails

  ## Source of Truth
  - Always read `docs/PRD.md` and `docs/architecture.md` before implementing new features.
  - Never invent features listed under Non-Goals or Phase 2 without explicit approval.

  ## Code & Architecture Rules
  - TypeScript `strict: true` is mandatory. Never use `any`; validate all external inputs with Zod.
  - Use Next.js App Router Server Components by default; add `'use client'` only for interactive leaf components.
  - Public read queries must use the cookie-less Supabase client + `unstable_cache` with explicit `CACHE_TAGS`.
  - All admin routes and Server Actions must verify `supabase.auth.getUser()` AND `admin_profiles` role before mutating data.

  ## Database & Security Rules
  - Every new PostgreSQL table MUST enable Row-Level Security (default-deny) and index all foreign key columns.
  - Never expose server-only environment variables with `NEXT_PUBLIC_`.

  ## Definition of Done (Before Reporting Completion)
  1. Run `npx tsc --noEmit`, `npm run lint`, and unit tests (`npm test`).
  2. Verify responsive layout at 360px, 768px, and 1280px with zero horizontal overflow.
  3. Confirm zero console/hydration errors and valid `EN`/`ID` rendering.
  ```

### 5.2 `responsive-mobile-qa-audit` — Multi-Viewport Responsive QA Prompt
- **Category:** `qa_responsive` | **File Name:** `null` | **Target Tools:** `["Antigravity", "Codex", "Claude Code", "Cursor"]` | **Tags:** `["qa", "responsive", "mobile", "playwright"]` | **Sort Order:** `2`
- **Title:** `en`: `"Responsive Mobile & Tablet QA Audit Prompt"` | `id`: `"Prompt Audit QA Responsif Mobile & Tablet"`
- **Description:** `en`: `"Structured prompt instructing an AI agent to inspect overflow, tap targets, typography wrapping, and navigation across 360px–1440px."` | `id`: `"Prompt terstruktur agar AI agent memeriksa overflow, ukuran tombol sentuh, pemotongan teks, dan navigasi di 360px–1440px."`
- **Content:**
  ```text
  Perform a strict responsive QA audit on the rendered pages of this app across 4 viewports: 360x800 (small mobile), 390x844 (iPhone), 768x1024 (tablet), and 1440x900 (desktop).

  For every page, inspect and fix:
  1. Horizontal overflow (`document.documentElement.scrollWidth > window.innerWidth`).
  2. Sticky header crowding, wrapped nav items, or inaccessible mobile drawer controls.
  3. Interactive touch targets smaller than 40x40px on mobile.
  4. Tables, code blocks, and long URLs/hex tokens breaking container widths (must use clean horizontal scroll wrappers).
  5. Image aspect ratio shifts (ensure explicit width/height or `aspect-video` to keep CLS <= 0.05).

  Report every issue found with file path + exact fix applied, then re-verify with zero console errors.
  ```

### 5.3 `production-seo-metadata-audit` — Production SEO & Bilingual `hreflang` Audit
- **Category:** `seo_audit` | **File Name:** `null` | **Target Tools:** `["Antigravity", "Codex", "Claude Code", "Cursor"]` | **Tags:** `["seo", "hreflang", "metadata", "nextjs"]` | **Sort Order:** `3`
- **Title:** `en`: `"Next.js Bilingual SEO & Metadata Audit Prompt"` | `id`: `"Prompt Audit SEO Bilingual & Metadata Next.js"`
- **Description:** `en`: `"Audits dynamic metadata, Open Graph cards, robots.txt, sitemap.xml, canonical URLs, and EN/ID hreflang tags before launch."` | `id`: `"Memeriksa metadata dinamis, kartu Open Graph, robots.txt, sitemap.xml, URL kanonik, dan tag hreflang EN/ID sebelum peluncuran."`
- **Content:**
  ```text
  Audit this Next.js App Router project for production SEO readiness (target Lighthouse SEO = 100):
  1. Verify every public route under `src/app/[locale]/` exports `generateMetadata` with unique localized `title`, `description`, `alternates.canonical`, and `alternates.languages` (`en`, `id`, `x-default`).
  2. Verify Open Graph (`og:title`, `og:description`, `og:image` 1200x630) and Twitter summary_large_image tags.
  3. Check `src/app/robots.ts` blocks `/admin/` and `/api/` and references `${NEXT_PUBLIC_SITE_URL}/sitemap.xml`.
  4. Check `src/app/sitemap.ts` includes static locale routes and dynamically fetched published slugs.
  5. Verify all `/admin/*` pages set `robots: { index: false, follow: false }` and `X-Robots-Tag: noindex, nofollow`.
  6. Ensure single `<h1>` per page, semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), and descriptive `alt` text on all images.
  ```

### 5.4 `anti-generic-ui-polish` — Anti-Generic AI UI Critique & Polish Prompt
- **Category:** `ui_refinement` | **File Name:** `null` | **Target Tools:** `["Antigravity", "Cursor", "Claude Code", "v0"]` | **Tags:** `["ui-polish", "design-system", "typography"]` | **Sort Order:** `4`
- **Title:** `en`: `"Anti-Generic AI UI Critique & Craft Polish"` | `id`: `"Prompt Kritik & Pemolesan UI Anti-Generik"`
- **Description:** `en`: `"Eliminates cliché AI landing page tropes (generic gradients, weak hierarchy, inconsistent spacing) and elevates visual craft."` | `id`: `"Menghilangkan klise halaman AI generik (gradien acak, hierarki lemah, spasi tidak konsisten) dan menaikkan kualitas visual."`
- **Content:**
  ```text
  Review the current UI components as a principal product designer and remove generic AI-template artifacts:
  - Replace generic purple-on-white SaaS gradients and decorative floating blur orbs with disciplined surfaces, crisp 1px borders, and intentional accent restraint (<= 10% accent area).
  - Tighten display heading tracking (`-0.02em` to `-0.03em`) and establish clear 3-level typographic hierarchy (Display, Section Title, Muted Metadata).
  - Standardize spacing onto a strict 4px/8px scale; align card padding and grid gaps consistently.
  - Ensure every interactive state (hover, focus-visible, active, disabled, loading skeleton, empty state) is thoughtfully designed and keyboard accessible.
  - Preserve all functional behavior and data bindings while upgrading visual precision.
  ```

### 5.5 `supabase-rls-security-review` — Supabase SQL & RLS Default-Deny Review
- **Category:** `agent_rules` | **File Name:** `null` | **Target Tools:** `["Antigravity", "Codex", "Claude Code"]` | **Tags:** `["supabase", "postgres", "rls", "security"]` | **Sort Order:** `5`
- **Title:** `en`: `"Supabase Migration & RLS Security Review Prompt"` | `id`: `"Prompt Review Migrasi Supabase & Keamanan RLS"`
- **Description:** `en`: `"Verifies Postgres migrations against Supabase best practices: RLS enabled on 100% of tables, initPlan caching, and FK indexes."` | `id`: `"Memverifikasi migrasi Postgres terhadap best practice Supabase: RLS aktif di 100% tabel, caching initPlan, dan index FK."`
- **Content:**
  ```text
  Audit all SQL files in `supabase/migrations/` against Supabase PostgreSQL security and performance best practices:
  1. Confirm `ENABLE ROW LEVEL SECURITY` is set on 100% of tables in the `public` schema.
  2. Check that every RLS policy wraps `auth.uid()` and helper functions in `(select ...)` for per-statement caching.
  3. Ensure any `SECURITY DEFINER` helper sets `SET search_path = ''`, lives in a non-exposed `private` schema, and revokes `PUBLIC` execution.
  4. Verify explicit B-Tree indexes exist on every foreign key column (including the trailing column of junction table composite primary keys).
  5. List any potential policy bypasses where `anon` could read `draft` rows or non-admin `authenticated` users could write protected tables.
  ```

### 5.6 `mcp-workflow-starter-setup` — Vibe Coder AI & MCP Workflow Checklist
- **Category:** `mcp_setup` | **File Name:** `mcp-workflow-notes.md` | **Target Tools:** `["Antigravity", "Claude Code", "Cursor", "Codex"]` | **Tags:** `["mcp", "workflow", "figcraft", "supabase"]` | **Sort Order:** `6`
- **Title:** `en`: `"Vibe Coder Multi-Tool & MCP Workflow Blueprint"` | `id`: `"Blueprint Alur Kerja Multi-Tool & MCP Vibe Coder"`
- **Description:** `en`: `"Practical phase-by-phase handoff protocol connecting PRD authoring, FigCraft design gates, coding agents, and live browser QA."` | `id`: `"Protokol handoff bertahap yang menghubungkan penyusunan PRD, gerbang desain FigCraft, coding agent, dan QA browser."`
- **Content:**
  ```markdown
  # Vibe Coder Multi-Tool & MCP Workflow Blueprint

  1. **Spec Phase (PRD & Architecture):**
     - Lock `docs/PRD.md`, `docs/architecture.md`, and `docs/seed-content.md` before writing app code.
  2. **Repo Guardrails (`AGENTS.md`):**
     - Place `AGENTS.md` at repo root referencing your PRD, TypeScript strictness, and RLS checks.
  3. **Design Gate (FigCraft / Figma MCP):**
     - Gate 4A: Approve low-fidelity wireframes for layout & information hierarchy.
     - Gate 4B: Approve high-fidelity screens, color/type tokens, and original 16:9 mockup assets.
  4. **Implementation (Coding Agent + Supabase/Docs MCP):**
     - Execute Milestone by Milestone (M0 Foundation -> M1 DB/CMS -> M2 Public Modules).
     - Run `tsc --noEmit`, `lint`, and unit tests at the end of every milestone.
  5. **Browser QA & Launch:**
     - Audit 360px/768px/1440px responsiveness, console errors, bilingual switching, SEO tags, and live R2 uploads.
  ```
