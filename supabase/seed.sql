-- VibePlaybook MVP. Run after the migration. Preserve subsequent editor changes.
-- Original preview assets will be attached after FigCraft 4B.
begin;

-- product_tracks (5)
insert into public.product_tracks (slug, name_i18n, description_i18n, icon_name, status, sort_order)
select slug, name_i18n, description_i18n, icon_name, status, sort_order
from jsonb_populate_recordset(null::public.product_tracks, $seed$
[
  {
    "slug": "website",
    "name_i18n": {
      "en": "Website",
      "id": "Website"
    },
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
    "name_i18n": {
      "en": "SaaS Product",
      "id": "Produk SaaS"
    },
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
    "name_i18n": {
      "en": "Mobile App",
      "id": "Aplikasi Mobile"
    },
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
    "name_i18n": {
      "en": "Chrome Extension",
      "id": "Ekstensi Chrome"
    },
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
    "name_i18n": {
      "en": "AI Agent & Workflow",
      "id": "AI Agent & Workflow"
    },
    "description_i18n": {
      "en": "Tool-calling patterns, evaluation harnesses, prompt guardrails, and MCP server integration blueprints.",
      "id": "Pola tool-calling, harness evaluasi, guardrail prompt, dan blueprint integrasi server MCP."
    },
    "icon_name": "Bot",
    "status": "coming_soon",
    "sort_order": 5
  }
]
$seed$::jsonb)
on conflict (slug) do nothing;

-- design_trends (6)
insert into public.design_trends (slug, style_category, website_types, color_mood, complexity, is_featured, sort_order, title_i18n, summary_i18n, description_i18n, design_tokens, prompt_pack, dos_and_donts_i18n, status)
select slug, style_category, website_types, color_mood, complexity, is_featured, sort_order, title_i18n, summary_i18n, description_i18n, design_tokens, prompt_pack, dos_and_donts_i18n, status
from jsonb_populate_recordset(null::public.design_trends, $seed$
[
  {
    "slug": "swiss-editorial",
    "style_category": "swiss-editorial",
    "website_types": [
      "portfolio",
      "content-blog",
      "landing-page"
    ],
    "color_mood": "light",
    "complexity": "intermediate",
    "is_featured": true,
    "sort_order": 1,
    "title_i18n": {
      "en": "Swiss Editorial Grid",
      "id": "Grid Editorial Swiss"
    },
    "summary_i18n": {
      "en": "High-contrast typographic hierarchy, crisp 1px rules, and disciplined asymmetric grids inspired by International Typographic Style.",
      "id": "Hierarki tipografi kontras tinggi, garis 1px yang tajam, dan grid asimetris disiplin ala International Typographic Style."
    },
    "description_i18n": {
      "en": "Swiss Editorial strips away decorative gradients in favor of mathematical grid alignment, generous negative space, and bold typographic scale. Ideal for design studios, flagship personal portfolios, editorial publications, and technical documentation hubs that want immediate credibility.",
      "id": "Gaya Swiss Editorial menanggalkan gradien dekoratif demi keselarasan grid matematis, ruang kosong yang lega, dan skala tipografi tegas. Cocok untuk studio desain, portofolio flagship, publikasi editorial, dan hub dokumentasi teknis yang mengutamakan kredibilitas instan."
    },
    "design_tokens": {
      "palette": [
        {
          "name": "Warm Paper",
          "hex": "#F7F6F2",
          "role": "background"
        },
        {
          "name": "Archival Stone",
          "hex": "#EFECE4",
          "role": "surface"
        },
        {
          "name": "Carbon Ink",
          "hex": "#121212",
          "role": "text"
        },
        {
          "name": "Graphite Note",
          "hex": "#595853",
          "role": "textMuted"
        },
        {
          "name": "Signal Vermilion",
          "hex": "#E03A24",
          "role": "primary"
        },
        {
          "name": "Pure White",
          "hex": "#FFFFFF",
          "role": "primaryForeground"
        },
        {
          "name": "Deep Ink Accent",
          "hex": "#121212",
          "role": "accent"
        },
        {
          "name": "Hairline Rule",
          "hex": "#D8D5CD",
          "role": "border"
        }
      ],
      "fonts": {
        "heading": "Plus Jakarta Sans",
        "body": "Inter",
        "mono": "IBM Plex Mono",
        "googleFontsUrl": "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
      },
      "radius": "0px",
      "shadow": "none"
    },
    "prompt_pack": {
      "layoutPrompt": "Design a Swiss Editorial Grid web layout for {{BRAND_NAME}} targeting {{TARGET_AUDIENCE}}. Use a disciplined 12-column CSS grid with visible 1px solid #D8D5CD structural hairline dividers and 0px border-radius across all containers. Build an asymmetric hero: left 8 columns contain a bold, tight-tracked display headline (-0.03em) and concise value proposition with primary CTA \"{{PRIMARY_CTA}}\"; right 4 columns display indexed monospace metadata (01 / 02 / 03). Follow with a 3-column index grid and a horizontal rule-separated feature table. Keep whitespace generous and avoid decorative gradients or drop shadows.",
      "tokensPrompt": "Apply these exact Swiss Editorial design tokens in Tailwind CSS v4: canvas #F7F6F2, surface #EFECE4, ink #121212, muted ink #595853, primary #E03A24 (white foreground), hairline border #D8D5CD, border-radius 0px, box-shadow none. Use Plus Jakarta Sans (700/800) for display headings, Inter for body copy (16px, line-height 1.6), and IBM Plex Mono (12px uppercase tracking-widest) for section indices, tags, and table labels.",
      "auditPrompt": "Critique this Swiss Editorial UI implementation for visual discipline: verify that every card and button uses 0px radius and zero drop shadows, check that #E03A24 is used sparingly (under 10% of viewport area), ensure text contrast exceeds 4.5:1 on #F7F6F2 and #EFECE4, and remove any generic SaaS floating blobs or centered boilerplate hero patterns.",
      "usageNotes_i18n": {
        "en": "Best paired with crisp monochrome photography or architectural line diagrams.",
        "id": "Paling efektif dipadukan dengan fotografi monokrom tajam atau diagram garis arsitektural."
      }
    },
    "dos_and_donts_i18n": {
      "en": {
        "dos": [
          "Use a strict 12-column grid with visible 1px hairline dividers",
          "Pair oversized tight-tracked display headings with tabular monospace metadata",
          "Reserve the vermilion accent strictly for primary CTAs and active states"
        ],
        "donts": [
          "Do not add drop shadows, glowing blurs, or rounded pill clutter",
          "Do not center-align long editorial paragraphs"
        ]
      },
      "id": {
        "dos": [
          "Gunakan grid 12 kolom ketat dengan garis pemisah 1px yang rapi",
          "Padukan judul besar dengan tracking rapat dan metadata monospace tabular",
          "Batasi warna aksen merah vermilion hanya untuk CTA utama dan status aktif"
        ],
        "donts": [
          "Jangan menambahkan drop shadow berat, efek glow, atau terlalu banyak badge bulat",
          "Jangan meratakan tengah paragraf editorial yang panjang"
        ]
      }
    },
    "status": "published"
  },
  {
    "slug": "bento-grid-pro",
    "style_category": "bento-grid",
    "website_types": [
      "landing-page",
      "saas-app",
      "portfolio"
    ],
    "color_mood": "light",
    "complexity": "beginner",
    "is_featured": true,
    "sort_order": 2,
    "title_i18n": {
      "en": "Modular Bento Grid",
      "id": "Grid Bento Modular"
    },
    "summary_i18n": {
      "en": "Scannable multi-span cards with soft elevation, clean borders, and structured micro-visuals for modern product showcases.",
      "id": "Kartu multi-span yang mudah dipindai dengan elevasi lembut, border bersih, dan mikro-visual terstruktur untuk showcase produk modern."
    },
    "description_i18n": {
      "en": "Modular Bento Grid organizes complex product capabilities into self-contained rectangular tiles of varying visual weights. It works exceptionally well on both desktop and mobile because each module stacks naturally while giving visitors an instant overview of key features.",
      "id": "Grid Bento Modular menata fitur produk yang kompleks ke dalam ubin persegi panjang dengan bobot visual bervariasi. Sangat efektif di desktop maupun mobile karena tiap modul mudah bertumpuk rapi sekaligus memberi gambaran cepat seluruh keunggulan produk."
    },
    "design_tokens": {
      "palette": [
        {
          "name": "Slate Mist",
          "hex": "#F8FAFC",
          "role": "background"
        },
        {
          "name": "Pure Tile",
          "hex": "#FFFFFF",
          "role": "surface"
        },
        {
          "name": "Deep Slate",
          "hex": "#0F172A",
          "role": "text"
        },
        {
          "name": "Cool Slate",
          "hex": "#475569",
          "role": "textMuted"
        },
        {
          "name": "Cobalt Blue",
          "hex": "#2563EB",
          "role": "primary"
        },
        {
          "name": "Pure White",
          "hex": "#FFFFFF",
          "role": "primaryForeground"
        },
        {
          "name": "Sky Highlight",
          "hex": "#0EA5E9",
          "role": "accent"
        },
        {
          "name": "Soft Hairline",
          "hex": "#E2E8F0",
          "role": "border"
        }
      ],
      "fonts": {
        "heading": "Inter",
        "body": "Inter",
        "mono": "JetBrains Mono",
        "googleFontsUrl": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
      },
      "radius": "1rem",
      "shadow": "0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)"
    },
    "prompt_pack": {
      "layoutPrompt": "Create a Modular Bento Grid landing page for {{BRAND_NAME}} aimed at {{TARGET_AUDIENCE}}. Start with a clean top header and compact hero leading to \"{{PRIMARY_CTA}}\", followed by a responsive 4-column bento grid (collapsing cleanly to 2 columns on tablet and 1 column on mobile). Include: one col-span-2 row-span-2 anchor feature tile with an embedded UI schematic, two col-span-1 KPI metric tiles, one col-span-2 horizontal workflow strip, and one cobalt-accented highlight tile. Keep uniform 16px gaps and 16px corner radius throughout.",
      "tokensPrompt": "Implement the Modular Bento Grid palette in Tailwind CSS v4: page background #F8FAFC, card surface #FFFFFF, primary text #0F172A, muted text #475569, primary #2563EB, accent #0EA5E9, border #E2E8F0. Use Inter for headings (tight tracking -0.02em) and body, JetBrains Mono for metrics and badges. Apply 1rem border radius and ultra-subtle 1px borders with gentle hover elevation.",
      "auditPrompt": "Audit this Bento Grid layout at 360px, 768px, and 1280px viewports: check for unbalanced orphan gaps in the CSS Grid, verify every card maintains equal internal padding (24px desktop, 16px mobile), ensure no text truncates awkwardly inside 1x1 tiles, and confirm hover transitions stay subtle (150-200ms).",
      "usageNotes_i18n": {
        "en": "Great default choice for indie tools, dev utilities, and multi-feature SaaS landing pages.",
        "id": "Pilihan default terbaik untuk indie tools, utilitas developer, dan landing page SaaS dengan banyak fitur."
      }
    },
    "dos_and_donts_i18n": {
      "en": {
        "dos": [
          "Vary tile spans (e.g., 2x2 anchor tile paired with 1x1 stat tiles) to create clear focal hierarchy",
          "Keep consistent outer padding and gap rhythm (16px or 20px)",
          "Put one focused idea or metric inside each tile"
        ],
        "donts": [
          "Do not cram more than 3 lines of prose inside a small 1x1 bento card",
          "Do not mix wildly different border radii across adjacent tiles"
        ]
      },
      "id": {
        "dos": [
          "Variasikan ukuran span ubin (mis. ubin utama 2x2 dipadu ubin metrik 1x1) untuk hierarki fokus",
          "Jaga konsistensi jarak gap dan padding (16px atau 20px)",
          "Isi setiap ubin dengan satu ide atau metrik spesifik saja"
        ],
        "donts": [
          "Jangan memadatkan lebih dari 3 baris teks pada kartu bento 1x1",
          "Jangan mencampur radius sudut yang berbeda-beda antar kartu bersebelahan"
        ]
      }
    },
    "status": "published"
  },
  {
    "slug": "dark-linear-saas",
    "style_category": "dark-saas",
    "website_types": [
      "saas-app",
      "landing-page",
      "directory-catalog"
    ],
    "color_mood": "dark",
    "complexity": "intermediate",
    "is_featured": true,
    "sort_order": 3,
    "title_i18n": {
      "en": "Dark Linear SaaS",
      "id": "SaaS Gelap Bergaya Linear"
    },
    "summary_i18n": {
      "en": "Precision dark-mode interface featuring layered obsidian surfaces, 1px specular borders, and razor-sharp developer typography.",
      "id": "Antarmuka dark-mode presisi dengan permukaan obsidian berlapis, border spekular 1px, dan tipografi tajam khas produk developer."
    },
    "description_i18n": {
      "en": "Dark Linear SaaS communicates engineering rigor and speed. Instead of pure #000000 backgrounds, it relies on calibrated dark zinc surfaces, hairline border luminosity, and restrained indigo highlights so code blocks, command menus, and dense data tables remain effortless to read.",
      "id": "Gaya Dark Linear SaaS memancarkan presisi engineering dan kecepatan. Alih-alih latar #000000 pekat, gaya ini memanfaatkan lapisan dark zinc terkalibrasi, garis border halus, dan aksen indigo terkendali agar blok kode, command menu, dan tabel data tetap nyaman dibaca."
    },
    "design_tokens": {
      "palette": [
        {
          "name": "Obsidian Base",
          "hex": "#09090B",
          "role": "background"
        },
        {
          "name": "Elevated Zinc",
          "hex": "#111114",
          "role": "surface"
        },
        {
          "name": "Crisp Chalk",
          "hex": "#FAFAFA",
          "role": "text"
        },
        {
          "name": "Zinc Secondary",
          "hex": "#A1A1AA",
          "role": "textMuted"
        },
        {
          "name": "Electric Indigo",
          "hex": "#6366F1",
          "role": "primary"
        },
        {
          "name": "Pure White",
          "hex": "#FFFFFF",
          "role": "primaryForeground"
        },
        {
          "name": "Signal Cyan",
          "hex": "#22D3EE",
          "role": "accent"
        },
        {
          "name": "Specular Hairline",
          "hex": "#27272A",
          "role": "border"
        }
      ],
      "fonts": {
        "heading": "Geist",
        "body": "Inter",
        "mono": "JetBrains Mono",
        "googleFontsUrl": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
      },
      "radius": "0.625rem",
      "shadow": "0 0 0 1px rgba(255, 255, 255, 0.06), 0 12px 32px rgba(0, 0, 0, 0.45)"
    },
    "prompt_pack": {
      "layoutPrompt": "Build a precision Dark Linear SaaS interface for {{BRAND_NAME}} serving {{TARGET_AUDIENCE}}. Use a deep #09090B backdrop with subtle top-edge radial highlight (max 8% opacity) and #111114 elevated panels bordered by 1px #27272A lines. Structure the page with a sleek sticky navbar (height 56px), high-impact hero with \"{{PRIMARY_CTA}}\" plus a realistic dark application frame preview, a 3-column feature row with crisp 16px Lucide icons, and a dense structured comparison/metrics band.",
      "tokensPrompt": "Configure Tailwind CSS v4 tokens for Dark Linear SaaS: background #09090B, surface #111114, text #FAFAFA, muted #A1A1AA, primary #6366F1, accent #22D3EE, border #27272A, radius 0.625rem. Apply tabular-nums to all metrics and timestamps. Keep hover interactions crisp by brightening borders from #27272A to #3F3F46.",
      "auditPrompt": "Review this dark-mode SaaS UI for craft and readability: confirm muted text (#A1A1AA) maintains >= 4.5:1 contrast against #111114, check that glow/gradient effects remain restrained and never obscure typography, verify focus rings are clearly visible in dark mode (#6366F1), and ensure code blocks and tables scroll cleanly on mobile.",
      "usageNotes_i18n": {
        "en": "Ideal for developer tools, AI platforms, API dashboards, and technical SaaS products.",
        "id": "Ideal untuk developer tools, platform AI, dashboard API, dan produk SaaS teknis."
      }
    },
    "dos_and_donts_i18n": {
      "en": {
        "dos": [
          "Use stepped surface luminance (#09090B -> #111114 -> #18181B) instead of harsh drop shadows",
          "Keep hairline borders subtle (#27272A) with brighter hover states",
          "Highlight keyboard shortcuts (⌘K) and monospace status chips"
        ],
        "donts": [
          "Do not flood the entire screen with heavy neon purple glows",
          "Do not use low-contrast grey text below WCAG 4.5:1 on dark panels"
        ]
      },
      "id": {
        "dos": [
          "Gunakan gradasi tingkat kecerahan permukaan (#09090B -> #111114 -> #18181B) alih-alih shadow tebal",
          "Jaga garis border tetap halus (#27272A) dengan state hover lebih terang",
          "Tonjolkan pintasan keyboard (⌘K) dan chip status monospace"
        ],
        "donts": [
          "Jangan memenuhi seluruh layar dengan efek neon ungu berlebihan",
          "Jangan memakai teks abu-abu kontras rendah di bawah rasio WCAG 4.5:1"
        ]
      }
    },
    "status": "published"
  },
  {
    "slug": "neo-brutalism-web",
    "style_category": "neo-brutalism",
    "website_types": [
      "portfolio",
      "landing-page",
      "ecommerce-lite"
    ],
    "color_mood": "vibrant",
    "complexity": "beginner",
    "is_featured": false,
    "sort_order": 4,
    "title_i18n": {
      "en": "Neo-Brutalism Studio",
      "id": "Neo-Brutalisme Studio"
    },
    "summary_i18n": {
      "en": "Thick black borders, hard offset shadows, and punchy saturated accents for unmistakable, high-energy indie brands.",
      "id": "Garis tepi hitam tebal, bayangan offset tegas, dan warna aksen cerah untuk brand indie yang langsung mencuri perhatian."
    },
    "description_i18n": {
      "en": "Neo-Brutalism rejects timid corporate minimalism in favor of playful tactile geometry: solid ink borders, zero-blur hard shadows, and unapologetic primary color blocks. When balanced with clean spacing and readable body fonts, it delivers memorable personality without sacrificing usability.",
      "id": "Neo-Brutalisme menolak minimalisme korporat yang kaku lewat geometri taktil yang berani: border hitam solid, shadow tanpa blur, dan blok warna cerah. Bila dipadukan dengan spasi rapi dan font isi yang nyaman dibaca, gaya ini menghasilkan karakter kuat tanpa mengorbankan kegunaan."
    },
    "design_tokens": {
      "palette": [
        {
          "name": "Warm Cream",
          "hex": "#FFFDF5",
          "role": "background"
        },
        {
          "name": "Crisp Card",
          "hex": "#FFFFFF",
          "role": "surface"
        },
        {
          "name": "Solid Ink",
          "hex": "#111111",
          "role": "text"
        },
        {
          "name": "Charcoal Copy",
          "hex": "#3F3F46",
          "role": "textMuted"
        },
        {
          "name": "Acid Yellow",
          "hex": "#FFE600",
          "role": "primary"
        },
        {
          "name": "Solid Ink",
          "hex": "#111111",
          "role": "primaryForeground"
        },
        {
          "name": "Punch Coral",
          "hex": "#FF5C8A",
          "role": "accent"
        },
        {
          "name": "Heavy Ink Border",
          "hex": "#111111",
          "role": "border"
        }
      ],
      "fonts": {
        "heading": "Space Grotesk",
        "body": "Plus Jakarta Sans",
        "mono": "Space Mono",
        "googleFontsUrl": "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&family=Space+Mono:wght@400;700&display=swap"
      },
      "radius": "0.375rem",
      "shadow": "4px 4px 0px #111111"
    },
    "prompt_pack": {
      "layoutPrompt": "Design a high-energy Neo-Brutalism Studio page for {{BRAND_NAME}} targeting {{TARGET_AUDIENCE}}. Set the canvas to #FFFDF5 with bold 2px solid #111111 borders and hard 4px 4px 0px #111111 shadows on cards and buttons. Feature a punchy split hero with oversized Space Grotesk typography, an Acid Yellow (#FFE600) primary button \"{{PRIMARY_CTA}}\" with tactile press-down hover state, a sticker-style marquee/badge row, and a bold 3-card showcase grid where only card headers or badges carry saturated accents.",
      "tokensPrompt": "Apply Neo-Brutalism design tokens in Tailwind CSS v4: background #FFFDF5, card surface #FFFFFF, ink #111111, muted #3F3F46, primary #FFE600 (ink foreground #111111), accent #FF5C8A, border #111111 (2px solid), radius 0.375rem, hard shadow \"4px 4px 0px #111111\". Use Space Grotesk Bold for headings and Plus Jakarta Sans for clean body readability.",
      "auditPrompt": "Inspect this Neo-Brutalist UI for balance and accessibility: verify every button and card uses exact 0px-blur shadows, confirm #111111 text on #FFE600 and #FF5C8A meets WCAG AA contrast, check that thick borders do not double-stack awkwardly between adjacent grid items, and ensure mobile layouts stay uncluttered.",
      "usageNotes_i18n": {
        "en": "Stands out instantly for creative portfolios, creator tools, community events, and micro-products.",
        "id": "Sangat menonjol untuk portofolio kreatif, alat kreator, situs acara komunitas, dan produk mikro."
      }
    },
    "dos_and_donts_i18n": {
      "en": {
        "dos": [
          "Use consistent 2px solid #111111 borders and hard 4px 4px 0px #111111 offset shadows",
          "Animate buttons on press by translating (+2px, +2px) and shrinking the hard shadow",
          "Keep body paragraphs on neutral cream/white surfaces for comfortable reading"
        ],
        "donts": [
          "Do not put long body copy on neon yellow or bright pink backgrounds",
          "Do not use blurry drop shadows—keep shadow blur strictly 0px"
        ]
      },
      "id": {
        "dos": [
          "Gunakan border solid 2px #111111 dan hard shadow 4px 4px 0px #111111 secara konsisten",
          "Berikan efek tekan tombol dengan menggeser (+2px, +2px) sambil mengecilkan shadow",
          "Letakkan paragraf panjang pada permukaan krem/putih netral agar tetap mudah dibaca"
        ],
        "donts": [
          "Jangan menaruh teks panjang di atas latar kuning terang atau pink mencolok",
          "Jangan memakai drop shadow buram—nilai blur shadow harus tepat 0px"
        ]
      }
    },
    "status": "published"
  },
  {
    "slug": "warm-minimalist-portfolio",
    "style_category": "minimalist-portfolio",
    "website_types": [
      "portfolio",
      "content-blog",
      "landing-page"
    ],
    "color_mood": "warm",
    "complexity": "beginner",
    "is_featured": true,
    "sort_order": 5,
    "title_i18n": {
      "en": "Warm Minimalist Portfolio",
      "id": "Portofolio Minimalis Hangat"
    },
    "summary_i18n": {
      "en": "Calm editorial warmth combining refined serif display titles, tactile stone neutrals, and distraction-free case study storytelling.",
      "id": "Ketenangan editorial hangat yang memadukan judul serif elegan, nuansa netral batu hangat, dan penceritaan studi kasus bebas distraksi."
    },
    "description_i18n": {
      "en": "Warm Minimalist Portfolio replaces sterile cold white with soft organic paper tones and humanist typography. It puts your writing, case studies, and shipped work front and center, creating an approachable yet executive impression for recruiters and design-conscious clients.",
      "id": "Portofolio Minimalis Hangat menggantikan putih dingin yang kaku dengan rona kertas organik lembut dan tipografi humanis. Gaya ini menempatkan karya, tulisan, dan studi kasus sebagai pusat perhatian untuk memberi kesan ramah namun berkelas bagi rekruter dan klien."
    },
    "design_tokens": {
      "palette": [
        {
          "name": "Alabaster Linen",
          "hex": "#FAF8F5",
          "role": "background"
        },
        {
          "name": "Warm Sand",
          "hex": "#F2EDE6",
          "role": "surface"
        },
        {
          "name": "Espresso Charcoal",
          "hex": "#1C1917",
          "role": "text"
        },
        {
          "name": "Warm Stone",
          "hex": "#57534E",
          "role": "textMuted"
        },
        {
          "name": "Terracotta Clay",
          "hex": "#9A3412",
          "role": "primary"
        },
        {
          "name": "Warm White",
          "hex": "#FFFBF7",
          "role": "primaryForeground"
        },
        {
          "name": "Amber Ochre",
          "hex": "#D97706",
          "role": "accent"
        },
        {
          "name": "Soft Pebble",
          "hex": "#E5DFD5",
          "role": "border"
        }
      ],
      "fonts": {
        "heading": "Fraunces",
        "body": "Plus Jakarta Sans",
        "mono": "JetBrains Mono",
        "googleFontsUrl": "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=JetBrains+Mono:wght@400&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
      },
      "radius": "0.75rem",
      "shadow": "0 4px 20px rgba(28, 25, 23, 0.05)"
    },
    "prompt_pack": {
      "layoutPrompt": "Design a Warm Minimalist Portfolio website for {{BRAND_NAME}} speaking to {{TARGET_AUDIENCE}}. Use a calm single-column container (max-w-5xl) on an Alabaster Linen (#FAF8F5) canvas. Include a minimal header (brand wordmark + 4 links), an editorial serif hero statement with a subtle Terracotta (#9A3412) CTA \"{{PRIMARY_CTA}}\", a 2-column selected works grid with clean 16:9 image frames and short outcome captions, an about/experience timeline separated by subtle #E5DFD5 dividers, and a serene contact footer.",
      "tokensPrompt": "Set up Warm Minimalist tokens in Tailwind CSS v4: background #FAF8F5, surface #F2EDE6, text #1C1917, muted #57534E, primary #9A3412 (foreground #FFFBF7), accent #D97706, border #E5DFD5, radius 0.75rem. Use Fraunces (500/600) for display titles and Plus Jakarta Sans for clean UI & body copy with generous 1.7 line-height.",
      "auditPrompt": "Review this Warm Minimalist layout for restraint and elegance: verify section rhythm has ample breathing room, ensure no harsh #000000 or pure cold #FFFFFF breaks the warm stone palette, check that serif headings scale gracefully down to 360px mobile screens without awkward word breaks, and confirm images maintain a crisp 16:9 ratio.",
      "usageNotes_i18n": {
        "en": "Top pick for personal flagship portfolios, consultant sites, digital gardens, and long-form essays.",
        "id": "Pilihan utama untuk portofolio flagship pribadi, situs konsultan, digital garden, dan tulisan esai."
      }
    },
    "dos_and_donts_i18n": {
      "en": {
        "dos": [
          "Pair an expressive serif display font (Instrument Serif / Fraunces) with a calm sans-serif body",
          "Keep line lengths to 60–70 characters (max-w-prose) for effortless reading",
          "Use generous vertical spacing (96px–128px between major sections)"
        ],
        "donts": [
          "Do not clutter the navigation bar with more than 4–5 links",
          "Do not use heavy box borders around every paragraph or list item"
        ]
      },
      "id": {
        "dos": [
          "Padukan font judul serif ekspresif (Instrument Serif / Fraunces) dengan font isi sans-serif yang tenang",
          "Batasi panjang baris teks pada 60–70 karakter (max-w-prose) agar nyaman dibaca",
          "Berikan jarak vertikal yang lega (96px–128px antar bagian utama)"
        ],
        "donts": [
          "Jangan menjejali navbar dengan lebih dari 4–5 tautan",
          "Jangan membungkus setiap paragraf atau daftar dengan border kotak yang berat"
        ]
      }
    },
    "status": "published"
  },
  {
    "slug": "glassmorphism-aurora",
    "style_category": "glassmorphism",
    "website_types": [
      "landing-page",
      "saas-app"
    ],
    "color_mood": "dark",
    "complexity": "advanced",
    "is_featured": false,
    "sort_order": 6,
    "title_i18n": {
      "en": "Glassmorphism Aurora",
      "id": "Glassmorphism Aurora"
    },
    "summary_i18n": {
      "en": "Frosted translucent glass layers floating over calibrated midnight aurora meshes with crisp specular edge highlights.",
      "id": "Lapisan kaca buram translusen yang melayang di atas mesh aurora tengah malam dengan tepi spekular tajam."
    },
    "description_i18n": {
      "en": "Glassmorphism Aurora creates spatial depth and futuristic polish for AI launches and flagship product reveals. The key to making it look refined rather than muddy is keeping frosted surfaces readable (at least 65% dark fill opacity under blur), using crisp 1px light-catching borders, and respecting prefers-reduced-motion.",
      "id": "Glassmorphism Aurora menghadirkan kedalaman spasial dan kesan futuristik untuk peluncuran produk AI maupun showcase flagship. Kuncinya agar tetap rapi dan tidak kusam adalah menjaga keterbacaan panel kaca (opasitas gelap memadai di balik blur), border spekular 1px yang tajam, serta mematuhi prefers-reduced-motion."
    },
    "design_tokens": {
      "palette": [
        {
          "name": "Midnight Cosmos",
          "hex": "#070B19",
          "role": "background"
        },
        {
          "name": "Frosted Indigo Glass Base",
          "hex": "#111936",
          "role": "surface"
        },
        {
          "name": "Ice White",
          "hex": "#F8FAFC",
          "role": "text"
        },
        {
          "name": "Mist Slate",
          "hex": "#94A3B8",
          "role": "textMuted"
        },
        {
          "name": "Aurora Cyan",
          "hex": "#38BDF8",
          "role": "primary"
        },
        {
          "name": "Midnight Ink",
          "hex": "#070B19",
          "role": "primaryForeground"
        },
        {
          "name": "Nebula Violet",
          "hex": "#A78BFA",
          "role": "accent"
        },
        {
          "name": "Specular Rim Base",
          "hex": "#263354",
          "role": "border"
        }
      ],
      "fonts": {
        "heading": "Plus Jakarta Sans",
        "body": "Inter",
        "mono": "JetBrains Mono",
        "googleFontsUrl": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
      },
      "radius": "1rem",
      "shadow": "0 16px 40px rgba(3, 7, 18, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12)"
    },
    "prompt_pack": {
      "layoutPrompt": "Create a refined Glassmorphism Aurora launch page for {{BRAND_NAME}} targeting {{TARGET_AUDIENCE}}. Anchor the background in deep #070B19 with two soft, static ambient radial gradients (#38BDF8 and #A78BFA at <= 18% opacity) positioned cleanly behind the hero and feature showcase. Render foreground containers as frosted glass cards (bg-[#111936]/75 backdrop-blur-md border border-white/15 rounded-2xl). Include a glass floating navbar, luminous hero with primary CTA \"{{PRIMARY_CTA}}\", a 3-card capability showcase, and an interactive spec highlight panel.",
      "tokensPrompt": "Configure Glassmorphism Aurora tokens in Tailwind CSS v4: background #070B19, glass base #111936 (use at 70-80% opacity with backdrop-blur-md), text #F8FAFC, muted #94A3B8, primary #38BDF8 (dark foreground #070B19), accent #A78BFA, border #263354 (or rgba(255,255,255,0.14)), radius 1rem. Keep animations subtle and honor prefers-reduced-motion.",
      "auditPrompt": "Audit this Glassmorphism Aurora page for performance and legibility: check that every text label over translucent glass achieves >= 4.5:1 contrast even where aurora blobs sit underneath, ensure no more than one nested backdrop-filter layer is active, verify smooth 60fps scrolling on mobile, and confirm buttons remain crisp without muddy blur halos.",
      "usageNotes_i18n": {
        "en": "Best for flagship AI product reveals, interactive tool showcases, and modern SaaS hero sections.",
        "id": "Terbaik untuk halaman peluncuran produk AI, showcase alat interaktif, dan bagian hero SaaS modern."
      }
    },
    "dos_and_donts_i18n": {
      "en": {
        "dos": [
          "Combine backdrop-blur-md with a tinted translucent dark surface (rgba(17,25,54,0.72)) so text contrast stays >= 4.5:1",
          "Add a subtle 1px border rgba(255,255,255,0.14) to define glass edges",
          "Provide a clean solid-surface fallback for low-power devices or prefers-reduced-transparency"
        ],
        "donts": [
          "Do not stack more than two blurred glass layers on top of each other (hurts GPU performance)",
          "Do not place bright white text directly over bright cyan aurora hotspots"
        ]
      },
      "id": {
        "dos": [
          "Padukan backdrop-blur-md dengan latar gelap translusen (rgba(17,25,54,0.72)) agar kontras teks tetap >= 4.5:1",
          "Tambahkan border tipis 1px rgba(255,255,255,0.14) untuk mempertegas tepi panel kaca",
          "Sediakan fallback permukaan solid untuk perangkat hemat daya"
        ],
        "donts": [
          "Jangan menumpuk lebih dari dua lapis backdrop-blur sekaligus (membebani GPU)",
          "Jangan menaruh teks putih langsung di atas area aurora cyan yang terlalu terang"
        ]
      }
    },
    "status": "published"
  }
]
$seed$::jsonb)
on conflict (slug) do nothing;

insert into public.design_trend_tracks (design_trend_id, track_id)
select item.id, track.id from public.design_trends item
cross join public.product_tracks track
where track.slug = 'website' and item.slug in ('swiss-editorial', 'bento-grid-pro', 'dark-linear-saas', 'neo-brutalism-web', 'warm-minimalist-portfolio', 'glassmorphism-aurora')
on conflict do nothing;

-- hosting_providers (8)
insert into public.hosting_providers (slug, name, category, pricing_tier, starting_price_usd, supports_ssr, supports_db, setup_difficulty, recommender_tags, docs_url, best_for_project_types, tagline_i18n, free_tier_limits_i18n, pros_i18n, cons_i18n, sort_order, status)
select slug, name, category, pricing_tier, starting_price_usd, supports_ssr, supports_db, setup_difficulty, recommender_tags, docs_url, best_for_project_types, tagline_i18n, free_tier_limits_i18n, pros_i18n, cons_i18n, sort_order, status
from jsonb_populate_recordset(null::public.hosting_providers, $seed$
[
  {
    "slug": "vercel",
    "name": "Vercel",
    "category": "frontend_hosting",
    "pricing_tier": "freemium",
    "starting_price_usd": 0,
    "supports_ssr": true,
    "supports_db": false,
    "setup_difficulty": 1,
    "recommender_tags": [
      "nextjs-optimal",
      "zero-config",
      "budget-zero",
      "preview-deploys"
    ],
    "docs_url": "https://vercel.com/docs",
    "best_for_project_types": [
      "nextjs-fullstack",
      "static-landing",
      "media-heavy-catalog"
    ],
    "tagline_i18n": {
      "en": "Zero-config deployment platform built by the creators of Next.js.",
      "id": "Platform deployment tanpa konfigurasi rumit buatan pembuat Next.js."
    },
    "free_tier_limits_i18n": {
      "en": "Hobby tier free for personal/non-commercial projects; 100GB bandwidth, automatic preview URLs, Serverless Functions.",
      "id": "Tier Hobby gratis untuk proyek personal/non-komersial; bandwidth 100GB, URL preview otomatis, Serverless Functions."
    },
    "pros_i18n": {
      "en": [
        "Native Next.js App Router, ISR & revalidateTag support",
        "Instant GitHub PR preview deployments",
        "1-minute setup with automatic HTTPS"
      ],
      "id": [
        "Dukungan native terbaik untuk Next.js App Router, ISR & revalidateTag",
        "URL preview otomatis untuk setiap PR GitHub",
        "Setup 1 menit dengan HTTPS otomatis"
      ]
    },
    "cons_i18n": {
      "en": [
        "Hobby tier is non-commercial only (commercial use requires Pro $20/mo)",
        "Usage overages can spike if images or APIs are uncached"
      ],
      "id": [
        "Tier Hobby hanya untuk non-komersial (komersial wajib Pro $20/bulan)",
        "Biaya overage dapat naik jika gambar atau API tidak di-cache dengan baik"
      ]
    },
    "sort_order": 1,
    "status": "published"
  },
  {
    "slug": "cloudflare-pages-workers",
    "name": "Cloudflare Pages / Workers",
    "category": "frontend_hosting",
    "pricing_tier": "free_generous",
    "starting_price_usd": 0,
    "supports_ssr": true,
    "supports_db": false,
    "setup_difficulty": 2,
    "recommender_tags": [
      "unlimited-bandwidth",
      "edge-global",
      "budget-zero",
      "static-optimal"
    ],
    "docs_url": "https://developers.cloudflare.com/workers/",
    "best_for_project_types": [
      "static-landing",
      "media-heavy-catalog",
      "nextjs-fullstack"
    ],
    "tagline_i18n": {
      "en": "Global edge network with unlimited static bandwidth and affordable Workers compute.",
      "id": "Jaringan edge global dengan bandwidth statis tak terbatas dan komputasi Workers yang sangat hemat."
    },
    "free_tier_limits_i18n": {
      "en": "Unlimited static requests & bandwidth on free tier; 100,000 Workers requests/day; commercial use allowed.",
      "id": "Request & bandwidth statis tak terbatas di tier gratis; 100.000 request Workers/hari; boleh untuk komersial."
    },
    "pros_i18n": {
      "en": [
        "Commercial projects allowed on the free tier",
        "Zero bandwidth surprise bills for static assets",
        "Tight native integration with R2, D1, and Cloudflare DNS"
      ],
      "id": [
        "Proyek komersial diizinkan pada tier gratis",
        "Bebas kejutan tagihan bandwidth untuk aset statis",
        "Integrasi native erat dengan R2, D1, dan Cloudflare DNS"
      ]
    },
    "cons_i18n": {
      "en": [
        "Next.js App Router requires OpenNext adapter configuration",
        "Node.js API compatibility edge cases on Workers runtime"
      ],
      "id": [
        "Next.js App Router memerlukan konfigurasi adapter OpenNext",
        "Beberapa API Node.js tertentu memiliki keterbatasan di runtime Workers"
      ]
    },
    "sort_order": 2,
    "status": "published"
  },
  {
    "slug": "netlify",
    "name": "Netlify",
    "category": "frontend_hosting",
    "pricing_tier": "freemium",
    "starting_price_usd": 0,
    "supports_ssr": true,
    "supports_db": false,
    "setup_difficulty": 1,
    "recommender_tags": [
      "static-optimal",
      "forms-builtin",
      "budget-zero",
      "preview-deploys"
    ],
    "docs_url": "https://docs.netlify.com/",
    "best_for_project_types": [
      "static-landing",
      "nextjs-fullstack"
    ],
    "tagline_i18n": {
      "en": "Developer-friendly static & Jamstack hosting with built-in forms and split testing.",
      "id": "Hosting statis & Jamstack ramah developer dengan fitur form dan deploy preview bawaan."
    },
    "free_tier_limits_i18n": {
      "en": "100GB bandwidth/month, 300 build minutes/month, 100 built-in form submissions/month.",
      "id": "Bandwidth 100GB/bulan, 300 menit build/bulan, 100 submisi form bawaan/bulan."
    },
    "pros_i18n": {
      "en": [
        "Built-in Netlify Forms for static contact pages without a backend",
        "Clean Git deploy previews and instant rollbacks",
        "Great support for Astro, Vite, and Hugo"
      ],
      "id": [
        "Fitur Netlify Forms bawaan untuk halaman kontak statis tanpa backend",
        "Deploy preview Git dan rollback instan yang rapi",
        "Dukungan sangat baik untuk Astro, Vite, dan Hugo"
      ]
    },
    "cons_i18n": {
      "en": [
        "Next.js bleeding-edge features generally land on Vercel first",
        "300 build minutes can run out on frequent solo deployments"
      ],
      "id": [
        "Fitur terbaru Next.js biasanya hadir lebih dulu di Vercel",
        "Kuota 300 menit build bisa cepat habis jika sering deploy"
      ]
    },
    "sort_order": 3,
    "status": "published"
  },
  {
    "slug": "supabase",
    "name": "Supabase",
    "category": "database_baas",
    "pricing_tier": "freemium",
    "starting_price_usd": 0,
    "supports_ssr": false,
    "supports_db": true,
    "setup_difficulty": 2,
    "recommender_tags": [
      "postgres-auth",
      "rls-builtin",
      "budget-zero",
      "realtime"
    ],
    "docs_url": "https://supabase.com/docs",
    "best_for_project_types": [
      "nextjs-fullstack",
      "media-heavy-catalog"
    ],
    "tagline_i18n": {
      "en": "Open-source Postgres platform with built-in Auth, Row-Level Security, and Realtime.",
      "id": "Platform PostgreSQL open-source dengan Auth, Row-Level Security, dan Realtime bawaan."
    },
    "free_tier_limits_i18n": {
      "en": "2 active projects, 500MB Postgres database, 50,000 MAU Auth, 1GB file storage (pauses after 7 days of inactivity).",
      "id": "2 proyek aktif, database Postgres 500MB, 50.000 MAU Auth, storage 1GB (otomatis pause jika 7 hari tanpa aktivitas)."
    },
    "pros_i18n": {
      "en": [
        "Full PostgreSQL + Auth + RLS in one dashboard",
        "TypeScript types auto-generated directly from DB schema",
        "Easy to migrate away because it is standard Postgres"
      ],
      "id": [
        "PostgreSQL penuh + Auth + RLS dalam satu dashboard",
        "Tipe TypeScript dapat di-generate otomatis dari skema database",
        "Mudah dipindahkan kapan saja karena memakai PostgreSQL standar"
      ]
    },
    "cons_i18n": {
      "en": [
        "Free projects pause after 7 days with zero traffic",
        "Storage egress quota on free tier is smaller than Cloudflare R2"
      ],
      "id": [
        "Proyek gratis otomatis jeda setelah 7 hari tanpa trafik",
        "Kuota egress storage di tier gratis jauh lebih kecil dibanding Cloudflare R2"
      ]
    },
    "sort_order": 4,
    "status": "published"
  },
  {
    "slug": "cloudflare-r2",
    "name": "Cloudflare R2",
    "category": "object_storage",
    "pricing_tier": "free_generous",
    "starting_price_usd": 0,
    "supports_ssr": false,
    "supports_db": false,
    "setup_difficulty": 2,
    "recommender_tags": [
      "zero-egress",
      "media-heavy",
      "s3-compatible",
      "budget-zero"
    ],
    "docs_url": "https://developers.cloudflare.com/r2/",
    "best_for_project_types": [
      "media-heavy-catalog",
      "nextjs-fullstack"
    ],
    "tagline_i18n": {
      "en": "S3-compatible object storage with zero egress fees for images and media.",
      "id": "Object storage kompatibel S3 dengan biaya egress nol untuk gambar dan media."
    },
    "free_tier_limits_i18n": {
      "en": "10GB storage/month, 1M Class A ops, 10M Class B ops, and $0 egress bandwidth every month.",
      "id": "Storage 10GB/bulan, 1 juta operasi Class A, 10 juta Class B, dan $0 biaya egress bandwidth setiap bulan."
    },
    "pros_i18n": {
      "en": [
        "Zero egress fees—safe for high-resolution UI screenshot catalogs",
        "Standard AWS S3v3 SDK & presigned PUT URLs work out of the box",
        "Custom domain CDN delivery via Cloudflare"
      ],
      "id": [
        "Tanpa biaya egress—aman untuk katalog penuh gambar UI resolusi tinggi",
        "Kompatibel langsung dengan AWS S3v3 SDK & presigned PUT URL",
        "Pengiriman CDN dengan domain kustom melalui Cloudflare"
      ]
    },
    "cons_i18n": {
      "en": [
        "Requires a credit card on file to activate R2 even on the free tier",
        "CORS policy must be configured explicitly for browser PUT uploads"
      ],
      "id": [
        "Membutuhkan kartu pembayaran untuk aktivasi R2 meski tetap gratis di bawah kuota",
        "Kebijakan CORS wajib diatur manual untuk upload PUT langsung dari browser"
      ]
    },
    "sort_order": 5,
    "status": "published"
  },
  {
    "slug": "neon",
    "name": "Neon",
    "category": "database_baas",
    "pricing_tier": "freemium",
    "starting_price_usd": 0,
    "supports_ssr": false,
    "supports_db": true,
    "setup_difficulty": 2,
    "recommender_tags": [
      "postgres-only",
      "serverless-branching",
      "budget-zero"
    ],
    "docs_url": "https://neon.tech/docs",
    "best_for_project_types": [
      "nextjs-fullstack",
      "long-running-backend"
    ],
    "tagline_i18n": {
      "en": "Serverless PostgreSQL with instant database branching and scale-to-zero.",
      "id": "PostgreSQL serverless dengan fitur database branching instan dan scale-to-zero."
    },
    "free_tier_limits_i18n": {
      "en": "0.5GB storage, 190 compute hours/month, and instant database branches for PR previews.",
      "id": "Storage 0,5GB, 190 jam komputasi/bulan, dan branch database instan untuk preview PR."
    },
    "pros_i18n": {
      "en": [
        "Branch your Postgres database like Git for preview environments",
        "Scales to zero automatically without manual pause/unpause clicks",
        "Works seamlessly with Drizzle ORM and Prisma"
      ],
      "id": [
        "Bisa membuat branch database layaknya Git untuk environment preview",
        "Scale-to-zero otomatis tanpa perlu menyalakan ulang manual",
        "Sangat cocok dipadukan dengan Drizzle ORM dan Prisma"
      ]
    },
    "cons_i18n": {
      "en": [
        "Database only—you must pair it with a separate Auth provider",
        "Brief cold start (~300–500ms) when waking from idle"
      ],
      "id": [
        "Hanya database—perlu dipasangkan dengan layanan Auth terpisah",
        "Ada sedikit cold start (~300–500ms) saat bangun dari kondisi idle"
      ]
    },
    "sort_order": 6,
    "status": "published"
  },
  {
    "slug": "coolify-vps",
    "name": "Coolify on VPS (Hetzner/DO)",
    "category": "self_hosted_vps",
    "pricing_tier": "paid",
    "starting_price_usd": 5,
    "supports_ssr": true,
    "supports_db": true,
    "setup_difficulty": 4,
    "recommender_tags": [
      "self-host",
      "predictable-cost",
      "long-running",
      "all-in-one"
    ],
    "docs_url": "https://coolify.io/docs",
    "best_for_project_types": [
      "long-running-backend",
      "nextjs-fullstack",
      "media-heavy-catalog"
    ],
    "tagline_i18n": {
      "en": "Open-source self-hosted PaaS (Vercel/Heroku alternative) running on your own affordable VPS.",
      "id": "PaaS self-hosted open-source (alternatif Vercel/Heroku) di atas VPS pribadi dengan biaya tetap."
    },
    "free_tier_limits_i18n": {
      "en": "Coolify software is 100% free & open-source; you only pay for the VPS (~$5/mo on Hetzner/DO).",
      "id": "Software Coolify 100% gratis & open-source; kamu hanya membayar sewa VPS (~$5/bulan di Hetzner/DO)."
    },
    "pros_i18n": {
      "en": [
        "Flat predictable monthly bill—host multiple apps & Postgres DBs on one server",
        "Supports long-running workers, cron jobs, and Docker Compose",
        "No vendor lock-in or surprise serverless overages"
      ],
      "id": [
        "Tagihan bulanan tetap & terprediksi—bisa host banyak aplikasi & Postgres dalam 1 server",
        "Mendukung background worker, cron job, dan Docker Compose tanpa timeout",
        "Bebas vendor lock-in dan lonjakan biaya serverless"
      ]
    },
    "cons_i18n": {
      "en": [
        "You own OS updates, backups, and uptime monitoring",
        "No built-in global edge CDN unless fronted by Cloudflare"
      ],
      "id": [
        "Pembaruan OS, backup database, dan monitoring uptime menjadi tanggung jawab sendiri",
        "Belum memiliki edge CDN global bawaan kecuali dipadukan dengan Cloudflare"
      ]
    },
    "sort_order": 7,
    "status": "published"
  },
  {
    "slug": "railway",
    "name": "Railway",
    "category": "fullstack_paas",
    "pricing_tier": "paid",
    "starting_price_usd": 5,
    "supports_ssr": true,
    "supports_db": true,
    "setup_difficulty": 2,
    "recommender_tags": [
      "long-running",
      "docker-friendly",
      "all-in-one",
      "low-cost-scalable"
    ],
    "docs_url": "https://docs.railway.com/",
    "best_for_project_types": [
      "long-running-backend",
      "nextjs-fullstack"
    ],
    "tagline_i18n": {
      "en": "Effortless container & full-stack PaaS with usage-based pricing and 1-click Postgres/Redis.",
      "id": "PaaS kontainer & full-stack super praktis dengan harga berbasis pemakaian dan Postgres/Redis 1 klik."
    },
    "free_tier_limits_i18n": {
      "en": "$5 trial credit to start; Hobby plan starts at $5/mo including $5 of usage credit.",
      "id": "Kredit uji coba $5 di awal; paket Hobby mulai $5/bulan sudah termasuk kredit pemakaian $5."
    },
    "pros_i18n": {
      "en": [
        "Deploys Next.js, Node workers, Python APIs, and Postgres on one canvas",
        "Zero serverless execution timeouts for long-running jobs",
        "Clean environment variable sharing across services"
      ],
      "id": [
        "Deploy Next.js, Node worker, API Python, dan Postgres dalam satu kanvas",
        "Tanpa batas timeout serverless untuk proses backend yang lama",
        "Berbagi environment variables antar layanan sangat mudah"
      ]
    },
    "cons_i18n": {
      "en": [
        "Not permanently $0/mo once trial credits expire",
        "Single-region deployment per service on entry plans"
      ],
      "id": [
        "Tidak permanen $0/bulan setelah kredit uji coba habis",
        "Deployment masih single-region per layanan pada paket dasar"
      ]
    },
    "sort_order": 8,
    "status": "published"
  }
]
$seed$::jsonb)
on conflict (slug) do nothing;

insert into public.hosting_provider_tracks (hosting_provider_id, track_id)
select item.id, track.id from public.hosting_providers item
cross join public.product_tracks track
where track.slug = 'website' and item.slug in ('vercel', 'cloudflare-pages-workers', 'netlify', 'supabase', 'cloudflare-r2', 'neon', 'coolify-vps', 'railway')
on conflict do nothing;

-- deploy_playbooks (5)
insert into public.deploy_playbooks (stage_key, slug, sort_order, title_i18n, summary_i18n, steps_i18n, checklist_items_i18n, status, track_id)
select stage_key, slug, sort_order, title_i18n, summary_i18n, steps_i18n, checklist_items_i18n, status, (select id from public.product_tracks where slug = 'website')
from jsonb_populate_recordset(null::public.deploy_playbooks, $seed$
[
  {
    "stage_key": "github_setup",
    "slug": "github-setup",
    "sort_order": 1,
    "title_i18n": {
      "en": "1. GitHub & Repository Hygiene",
      "id": "1. GitHub & Kebersihan Repositori"
    },
    "summary_i18n": {
      "en": "Lock down secrets, establish clean branches, and verify local production builds before connecting a host.",
      "id": "Amankan secret, rapikan branch, dan pastikan production build lulus di lokal sebelum menghubungkan hosting."
    },
    "steps_i18n": [
      {
        "order": 1,
        "title": {
          "en": "Step 1",
          "id": "Langkah 1"
        },
        "body": {
          "en": "Verify `.gitignore` excludes `.env*`, `.next`, `node_modules`.",
          "id": "Pastikan `.gitignore` mencakup `.env*`, `.next`, dan `node_modules`."
        }
      },
      {
        "order": 2,
        "title": {
          "en": "Step 2",
          "id": "Langkah 2"
        },
        "body": {
          "en": "Commit `.env.example` with placeholder keys only.",
          "id": "Commit `.env.example` hanya dengan placeholder."
        }
      },
      {
        "order": 3,
        "title": {
          "en": "Step 3",
          "id": "Langkah 3"
        },
        "body": {
          "en": "Run `npm run lint && npx tsc --noEmit && npm run build` locally.",
          "id": "Jalankan `npm run lint && npx tsc --noEmit && npm run build` secara lokal."
        }
      },
      {
        "order": 4,
        "title": {
          "en": "Step 4",
          "id": "Langkah 4"
        },
        "body": {
          "en": "Push `main` branch to GitHub.",
          "id": "Push branch `main` ke GitHub."
        }
      }
    ],
    "checklist_items_i18n": [
      {
        "key": "gh_gitignore_env",
        "label": {
          "en": "Verify .env.local and secrets are ignored in .gitignore and never committed",
          "id": "Pastikan .env.local dan file secret masuk .gitignore serta tidak pernah ter-commit"
        },
        "isCritical": true
      },
      {
        "key": "gh_env_example",
        "label": {
          "en": "Maintain an up-to-date .env.example listing all required variables",
          "id": "Sediakan file .env.example terbaru yang mencatat seluruh variabel yang dibutuhkan"
        },
        "isCritical": false
      },
      {
        "key": "gh_local_build",
        "label": {
          "en": "Local typecheck (tsc --noEmit), lint, and production build pass with 0 errors",
          "id": "Typecheck lokal (tsc --noEmit), lint, dan production build lulus dengan 0 error"
        },
        "isCritical": true
      }
    ],
    "status": "published"
  },
  {
    "stage_key": "env_vars",
    "slug": "env-vars",
    "sort_order": 2,
    "title_i18n": {
      "en": "2. Environment Variables & Secrets",
      "id": "2. Environment Variables & Secrets"
    },
    "summary_i18n": {
      "en": "Separate public NEXT_PUBLIC_* variables from server-only keys across Preview and Production scopes.",
      "id": "Pisahkan variabel publik NEXT_PUBLIC_* dari kunci khusus server pada lingkungan Preview dan Production."
    },
    "steps_i18n": [
      {
        "order": 1,
        "title": {
          "en": "Step 1",
          "id": "Langkah 1"
        },
        "body": {
          "en": "Audit every `NEXT_PUBLIC_` key—never expose `SERVICE_ROLE` or R2 secret keys to the client.",
          "id": "Periksa semua variabel `NEXT_PUBLIC_`. Jangan paparkan service role atau kunci rahasia R2."
        }
      },
      {
        "order": 2,
        "title": {
          "en": "Step 2",
          "id": "Langkah 2"
        },
        "body": {
          "en": "Populate Vercel Environment Variables separately for Preview vs Production.",
          "id": "Pisahkan variabel lingkungan Preview dan Production di Vercel."
        }
      },
      {
        "order": 3,
        "title": {
          "en": "Step 3",
          "id": "Langkah 3"
        },
        "body": {
          "en": "Configure Cloudflare R2 CORS to allow your production domain & `*.vercel.app`.",
          "id": "Atur CORS Cloudflare R2 untuk domain produksi dan domain preview yang diizinkan."
        }
      }
    ],
    "checklist_items_i18n": [
      {
        "key": "env_no_secret_public",
        "label": {
          "en": "Confirm no private API key or service role key uses the NEXT_PUBLIC_ prefix",
          "id": "Pastikan tidak ada API key privat atau service role key memakai awalan NEXT_PUBLIC_"
        },
        "isCritical": true
      },
      {
        "key": "env_vercel_set",
        "label": {
          "en": "All Supabase, Cloudflare R2, and NEXT_PUBLIC_SITE_URL variables are set in Vercel",
          "id": "Seluruh variabel Supabase, Cloudflare R2, dan NEXT_PUBLIC_SITE_URL sudah diisi di Vercel"
        },
        "isCritical": true
      },
      {
        "key": "env_r2_cors",
        "label": {
          "en": "Cloudflare R2 bucket CORS allows PUT uploads from the production domain",
          "id": "CORS bucket Cloudflare R2 mengizinkan upload PUT dari domain production"
        },
        "isCritical": true
      }
    ],
    "status": "published"
  },
  {
    "stage_key": "deployment",
    "slug": "deployment",
    "sort_order": 3,
    "title_i18n": {
      "en": "3. Production Build & Deploy",
      "id": "3. Production Build & Deploy"
    },
    "summary_i18n": {
      "en": "Connect GitHub to Vercel, validate Preview URLs, and smoke-test SSR/ISR routes plus admin protection.",
      "id": "Hubungkan GitHub ke Vercel, verifikasi URL Preview, serta lakukan smoke test pada rute SSR/ISR dan proteksi admin."
    },
    "steps_i18n": [
      {
        "order": 1,
        "title": {
          "en": "Step 1",
          "id": "Langkah 1"
        },
        "body": {
          "en": "Import repository on Vercel and select Node.js 20+.",
          "id": "Impor repositori ke Vercel dan pilih Node.js 20+."
        }
      },
      {
        "order": 2,
        "title": {
          "en": "Step 2",
          "id": "Langkah 2"
        },
        "body": {
          "en": "Deploy Preview first and verify `/en`, `/id`, `/admin/login`, and image loading.",
          "id": "Deploy Preview dan periksa `/en`, `/id`, `/admin/login` serta gambar."
        }
      },
      {
        "order": 3,
        "title": {
          "en": "Step 3",
          "id": "Langkah 3"
        },
        "body": {
          "en": "Promote to Production and verify zero 500s in Runtime Logs.",
          "id": "Promosikan ke Production dan periksa Runtime Logs untuk memastikan tidak ada respons 500."
        }
      }
    ],
    "checklist_items_i18n": [
      {
        "key": "dep_preview_smoke",
        "label": {
          "en": "Smoke-test both /en and /id routes on the Vercel Preview deployment",
          "id": "Lakukan smoke test pada rute /en dan /id di Vercel Preview deployment"
        },
        "isCritical": true
      },
      {
        "key": "dep_admin_guard",
        "label": {
          "en": "Verify unauthenticated visits to /admin redirect cleanly to /admin/login",
          "id": "Pastikan akses tanpa login ke /admin otomatis redirect ke /admin/login"
        },
        "isCritical": true
      },
      {
        "key": "dep_r2_upload_live",
        "label": {
          "en": "Test uploading a 16:9 image via /admin and confirm public CDN rendering",
          "id": "Uji unggah gambar 16:9 lewat /admin dan pastikan tampil lancar via CDN publik"
        },
        "isCritical": true
      }
    ],
    "status": "published"
  },
  {
    "stage_key": "domain_dns",
    "slug": "domain-dns",
    "sort_order": 4,
    "title_i18n": {
      "en": "4. Custom Domain, SSL & DNS",
      "id": "4. Domain Kustom, SSL & DNS"
    },
    "summary_i18n": {
      "en": "Attach your root domain, media subdomain for R2, enforce HTTPS, and lock in canonical www/apex redirects.",
      "id": "Hubungkan domain utama, subdomain media untuk R2, aktifkan HTTPS penuh, dan tetapkan redirect kanonik www/apex."
    },
    "steps_i18n": [
      {
        "order": 1,
        "title": {
          "en": "Step 1",
          "id": "Langkah 1"
        },
        "body": {
          "en": "Point apex `A` record (`76.76.21.21`) and `www` `CNAME` (`cname.vercel-dns.com`) in Cloudflare/registrar DNS.",
          "id": "Arahkan record `A` domain utama (`76.76.21.21`) dan `CNAME` untuk `www` (`cname.vercel-dns.com`) di DNS."
        }
      },
      {
        "order": 2,
        "title": {
          "en": "Step 2",
          "id": "Langkah 2"
        },
        "body": {
          "en": "Attach `media.<yourdomain>` custom domain to your Cloudflare R2 bucket.",
          "id": "Hubungkan `media.<yourdomain>` dengan bucket R2."
        }
      },
      {
        "order": 3,
        "title": {
          "en": "Step 3",
          "id": "Langkah 3"
        },
        "body": {
          "en": "Update `NEXT_PUBLIC_SITE_URL` and Supabase Auth Redirect URLs to the production HTTPS domain.",
          "id": "Perbarui `NEXT_PUBLIC_SITE_URL` dan URL redirect Supabase Auth ke domain HTTPS produksi."
        }
      }
    ],
    "checklist_items_i18n": [
      {
        "key": "dns_apex_www",
        "label": {
          "en": "Root domain and www subdomain resolve with valid HTTPS SSL certificates",
          "id": "Domain utama dan subdomain www aktif dengan sertifikat SSL HTTPS valid"
        },
        "isCritical": true
      },
      {
        "key": "dns_r2_custom",
        "label": {
          "en": "Custom media subdomain is connected to Cloudflare R2 and matches NEXT_PUBLIC_R2_PUBLIC_URL",
          "id": "Subdomain media kustom terhubung ke Cloudflare R2 dan cocok dengan NEXT_PUBLIC_R2_PUBLIC_URL"
        },
        "isCritical": true
      },
      {
        "key": "dns_auth_urls",
        "label": {
          "en": "Supabase Auth Site URL and Redirect URLs updated to production domain",
          "id": "Site URL dan Redirect URLs di Supabase Auth sudah diperbarui ke domain production"
        },
        "isCritical": true
      }
    ],
    "status": "published"
  },
  {
    "stage_key": "production_seo",
    "slug": "production-seo",
    "sort_order": 5,
    "title_i18n": {
      "en": "5. Production SEO & Launch Checklist",
      "id": "5. SEO Produksi & Checklist Peluncuran"
    },
    "summary_i18n": {
      "en": "Ensure search engines index both EN & ID pages cleanly, block /admin, and validate Open Graph previews & Core Web Vitals.",
      "id": "Pastikan mesin pencari mengindeks halaman EN & ID secara bersih, memblokir /admin, serta memvalidasi Open Graph & Core Web Vitals."
    },
    "steps_i18n": [
      {
        "order": 1,
        "title": {
          "en": "/robots.txt is live, links sitemap.xml, and disallows /admin/ and /api/",
          "id": "/robots.txt aktif, mencantumkan sitemap.xml, dan memblokir /admin/ serta /api/"
        },
        "body": {
          "en": "Ensure search engines index both EN & ID pages cleanly, block /admin, and validate Open Graph previews & Core Web Vitals.",
          "id": "Pastikan mesin pencari mengindeks halaman EN & ID secara bersih, memblokir /admin, serta memvalidasi Open Graph & Core Web Vitals."
        },
        "codeSnippet": {
          "language": "typescript",
          "fileName": "src/app/robots.ts",
          "code": "import type { MetadataRoute } from 'next';\n\nexport default function robots(): MetadataRoute.Robots {\n  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vibeplaybook.dev';\n  return {\n    rules: [\n      { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },\n    ],\n    sitemap: `${baseUrl}/sitemap.xml`,\n  };\n}"
        }
      },
      {
        "order": 2,
        "title": {
          "en": "/sitemap.xml lists all public EN & ID routes plus published design trend slugs",
          "id": "/sitemap.xml memuat seluruh rute publik EN & ID beserta slug design trend yang terbit"
        },
        "body": {
          "en": "Include /en/*, /id/* and published design_trends slugs with alternates.languages.",
          "id": "Sertakan /en/*, /id/* dan slug design_trends yang terbit dengan alternates.languages."
        }
      },
      {
        "order": 3,
        "title": {
          "en": "Canonical URL and hreflang (en, id, x-default) tags render cleanly on public pages",
          "id": "Tag canonical URL dan hreflang (en, id, x-default) tampil valid di halaman publik"
        },
        "body": {
          "en": "Ensure search engines index both EN & ID pages cleanly, block /admin, and validate Open Graph previews & Core Web Vitals.",
          "id": "Pastikan mesin pencari mengindeks halaman EN & ID secara bersih, memblokir /admin, serta memvalidasi Open Graph & Core Web Vitals."
        }
      },
      {
        "order": 4,
        "title": {
          "en": "Open Graph title, description, and 1200x630 image verified via social card debugger",
          "id": "Judul, deskripsi, dan gambar Open Graph 1200x630 terverifikasi di social card debugger"
        },
        "body": {
          "en": "Ensure search engines index both EN & ID pages cleanly, block /admin, and validate Open Graph previews & Core Web Vitals.",
          "id": "Pastikan mesin pencari mengindeks halaman EN & ID secara bersih, memblokir /admin, serta memvalidasi Open Graph & Core Web Vitals."
        }
      },
      {
        "order": 5,
        "title": {
          "en": "Lighthouse audit scores Performance >= 90, Accessibility >= 95, SEO = 100",
          "id": "Audit Lighthouse mencapai Performance >= 90, Accessibility >= 95, dan SEO = 100"
        },
        "body": {
          "en": "Ensure search engines index both EN & ID pages cleanly, block /admin, and validate Open Graph previews & Core Web Vitals.",
          "id": "Pastikan mesin pencari mengindeks halaman EN & ID secara bersih, memblokir /admin, serta memvalidasi Open Graph & Core Web Vitals."
        }
      }
    ],
    "checklist_items_i18n": [
      {
        "key": "seo_robots_txt",
        "label": {
          "en": "/robots.txt is live, links sitemap.xml, and disallows /admin/ and /api/",
          "id": "/robots.txt aktif, mencantumkan sitemap.xml, dan memblokir /admin/ serta /api/"
        },
        "isCritical": true
      },
      {
        "key": "seo_sitemap_xml",
        "label": {
          "en": "/sitemap.xml lists all public EN & ID routes plus published design trend slugs",
          "id": "/sitemap.xml memuat seluruh rute publik EN & ID beserta slug design trend yang terbit"
        },
        "isCritical": true
      },
      {
        "key": "seo_hreflang_canonical",
        "label": {
          "en": "Canonical URL and hreflang (en, id, x-default) tags render cleanly on public pages",
          "id": "Tag canonical URL dan hreflang (en, id, x-default) tampil valid di halaman publik"
        },
        "isCritical": true
      },
      {
        "key": "seo_og_preview",
        "label": {
          "en": "Open Graph title, description, and 1200x630 image verified via social card debugger",
          "id": "Judul, deskripsi, dan gambar Open Graph 1200x630 terverifikasi di social card debugger"
        },
        "isCritical": true
      },
      {
        "key": "seo_lighthouse_cwv",
        "label": {
          "en": "Lighthouse audit scores Performance >= 90, Accessibility >= 95, SEO = 100",
          "id": "Audit Lighthouse mencapai Performance >= 90, Accessibility >= 95, dan SEO = 100"
        },
        "isCritical": true
      }
    ],
    "status": "published"
  }
]
$seed$::jsonb)
on conflict (slug) do nothing;

-- prompt_snippets (6)
insert into public.prompt_snippets (slug, category, file_name, target_tools, tags, sort_order, title_i18n, description_i18n, content, status)
select slug, category, file_name, target_tools, tags, sort_order, title_i18n, description_i18n, content, status
from jsonb_populate_recordset(null::public.prompt_snippets, $seed$
[
  {
    "slug": "agents-md-nextjs-supabase",
    "category": "agent_rules",
    "file_name": "AGENTS.md",
    "target_tools": [
      "Antigravity",
      "Codex",
      "Cursor",
      "Claude Code"
    ],
    "tags": [
      "nextjs",
      "supabase",
      "guardrails",
      "typescript"
    ],
    "sort_order": 1,
    "title_i18n": {
      "en": "Production AGENTS.md (Next.js + Supabase + Tailwind)",
      "id": "Template AGENTS.md Produksi (Next.js + Supabase + Tailwind)"
    },
    "description_i18n": {
      "en": "Drop-in repository rulebook that keeps AI coding agents aligned with your PRD, strict TypeScript, RLS security, and responsive QA.",
      "id": "Aturan repositori siap pakai agar AI coding agent tetap disiplin terhadap PRD, TypeScript ketat, keamanan RLS, dan QA responsif."
    },
    "content": "# AGENTS.md — Project Engineering Guardrails\n\n## Source of Truth\n- Always read `docs/PRD.md` and `docs/architecture.md` before implementing new features.\n- Never invent features listed under Non-Goals or Phase 2 without explicit approval.\n\n## Code & Architecture Rules\n- TypeScript `strict: true` is mandatory. Never use `any`; validate all external inputs with Zod.\n- Use Next.js App Router Server Components by default; add `'use client'` only for interactive leaf components.\n- Public read queries must use the cookie-less Supabase client + `unstable_cache` with explicit `CACHE_TAGS`.\n- All admin routes and Server Actions must verify `supabase.auth.getUser()` AND `admin_profiles` role before mutating data.\n\n## Database & Security Rules\n- Every new PostgreSQL table MUST enable Row-Level Security (default-deny) and index all foreign key columns.\n- Never expose server-only environment variables with `NEXT_PUBLIC_`.\n\n## Definition of Done (Before Reporting Completion)\n1. Run `npx tsc --noEmit`, `npm run lint`, and unit tests (`npm test`).\n2. Verify responsive layout at 360px, 768px, and 1280px with zero horizontal overflow.\n3. Confirm zero console/hydration errors and valid `EN`/`ID` rendering.",
    "status": "published"
  },
  {
    "slug": "responsive-mobile-qa-audit",
    "category": "qa_responsive",
    "file_name": null,
    "target_tools": [
      "Antigravity",
      "Codex",
      "Claude Code",
      "Cursor"
    ],
    "tags": [
      "qa",
      "responsive",
      "mobile",
      "playwright"
    ],
    "sort_order": 2,
    "title_i18n": {
      "en": "Responsive Mobile & Tablet QA Audit Prompt",
      "id": "Prompt Audit QA Responsif Mobile & Tablet"
    },
    "description_i18n": {
      "en": "Structured prompt instructing an AI agent to inspect overflow, tap targets, typography wrapping, and navigation across 360px–1440px.",
      "id": "Prompt terstruktur agar AI agent memeriksa overflow, ukuran tombol sentuh, pemotongan teks, dan navigasi di 360px–1440px."
    },
    "content": "Perform a strict responsive QA audit on the rendered pages of this app across 4 viewports: 360x800 (small mobile), 390x844 (iPhone), 768x1024 (tablet), and 1440x900 (desktop).\n\nFor every page, inspect and fix:\n1. Horizontal overflow (`document.documentElement.scrollWidth > window.innerWidth`).\n2. Sticky header crowding, wrapped nav items, or inaccessible mobile drawer controls.\n3. Interactive touch targets smaller than 40x40px on mobile.\n4. Tables, code blocks, and long URLs/hex tokens breaking container widths (must use clean horizontal scroll wrappers).\n5. Image aspect ratio shifts (ensure explicit width/height or `aspect-video` to keep CLS <= 0.05).\n\nReport every issue found with file path + exact fix applied, then re-verify with zero console errors.",
    "status": "published"
  },
  {
    "slug": "production-seo-metadata-audit",
    "category": "seo_audit",
    "file_name": null,
    "target_tools": [
      "Antigravity",
      "Codex",
      "Claude Code",
      "Cursor"
    ],
    "tags": [
      "seo",
      "hreflang",
      "metadata",
      "nextjs"
    ],
    "sort_order": 3,
    "title_i18n": {
      "en": "Next.js Bilingual SEO & Metadata Audit Prompt",
      "id": "Prompt Audit SEO Bilingual & Metadata Next.js"
    },
    "description_i18n": {
      "en": "Audits dynamic metadata, Open Graph cards, robots.txt, sitemap.xml, canonical URLs, and EN/ID hreflang tags before launch.",
      "id": "Memeriksa metadata dinamis, kartu Open Graph, robots.txt, sitemap.xml, URL kanonik, dan tag hreflang EN/ID sebelum peluncuran."
    },
    "content": "Audit this Next.js App Router project for production SEO readiness (target Lighthouse SEO = 100):\n1. Verify every public route under `src/app/[locale]/` exports `generateMetadata` with unique localized `title`, `description`, `alternates.canonical`, and `alternates.languages` (`en`, `id`, `x-default`).\n2. Verify Open Graph (`og:title`, `og:description`, `og:image` 1200x630) and Twitter summary_large_image tags.\n3. Check `src/app/robots.ts` blocks `/admin/` and `/api/` and references `${NEXT_PUBLIC_SITE_URL}/sitemap.xml`.\n4. Check `src/app/sitemap.ts` includes static locale routes and dynamically fetched published slugs.\n5. Verify all `/admin/*` pages set `robots: { index: false, follow: false }` and `X-Robots-Tag: noindex, nofollow`.\n6. Ensure single `<h1>` per page, semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), and descriptive `alt` text on all images.",
    "status": "published"
  },
  {
    "slug": "anti-generic-ui-polish",
    "category": "ui_refinement",
    "file_name": null,
    "target_tools": [
      "Antigravity",
      "Cursor",
      "Claude Code",
      "v0"
    ],
    "tags": [
      "ui-polish",
      "design-system",
      "typography"
    ],
    "sort_order": 4,
    "title_i18n": {
      "en": "Anti-Generic AI UI Critique & Craft Polish",
      "id": "Prompt Kritik & Pemolesan UI Anti-Generik"
    },
    "description_i18n": {
      "en": "Eliminates cliché AI landing page tropes (generic gradients, weak hierarchy, inconsistent spacing) and elevates visual craft.",
      "id": "Menghilangkan klise halaman AI generik (gradien acak, hierarki lemah, spasi tidak konsisten) dan menaikkan kualitas visual."
    },
    "content": "Review the current UI components as a principal product designer and remove generic AI-template artifacts:\n- Replace generic purple-on-white SaaS gradients and decorative floating blur orbs with disciplined surfaces, crisp 1px borders, and intentional accent restraint (<= 10% accent area).\n- Tighten display heading tracking (`-0.02em` to `-0.03em`) and establish clear 3-level typographic hierarchy (Display, Section Title, Muted Metadata).\n- Standardize spacing onto a strict 4px/8px scale; align card padding and grid gaps consistently.\n- Ensure every interactive state (hover, focus-visible, active, disabled, loading skeleton, empty state) is thoughtfully designed and keyboard accessible.\n- Preserve all functional behavior and data bindings while upgrading visual precision.",
    "status": "published"
  },
  {
    "slug": "supabase-rls-security-review",
    "category": "agent_rules",
    "file_name": null,
    "target_tools": [
      "Antigravity",
      "Codex",
      "Claude Code"
    ],
    "tags": [
      "supabase",
      "postgres",
      "rls",
      "security"
    ],
    "sort_order": 5,
    "title_i18n": {
      "en": "Supabase Migration & RLS Security Review Prompt",
      "id": "Prompt Review Migrasi Supabase & Keamanan RLS"
    },
    "description_i18n": {
      "en": "Verifies Postgres migrations against Supabase best practices: RLS enabled on 100% of tables, initPlan caching, and FK indexes.",
      "id": "Memverifikasi migrasi Postgres terhadap best practice Supabase: RLS aktif di 100% tabel, caching initPlan, dan index FK."
    },
    "content": "Audit all SQL files in `supabase/migrations/` against Supabase PostgreSQL security and performance best practices:\n1. Confirm `ENABLE ROW LEVEL SECURITY` is set on 100% of tables in the `public` schema.\n2. Check that every RLS policy wraps `auth.uid()` and helper functions in `(select ...)` for per-statement caching.\n3. Ensure any `SECURITY DEFINER` helper sets `SET search_path = ''`, lives in a non-exposed `private` schema, and revokes `PUBLIC` execution.\n4. Verify explicit B-Tree indexes exist on every foreign key column (including the trailing column of junction table composite primary keys).\n5. List any potential policy bypasses where `anon` could read `draft` rows or non-admin `authenticated` users could write protected tables.",
    "status": "published"
  },
  {
    "slug": "mcp-workflow-starter-setup",
    "category": "mcp_setup",
    "file_name": "mcp-workflow-notes.md",
    "target_tools": [
      "Antigravity",
      "Claude Code",
      "Cursor",
      "Codex"
    ],
    "tags": [
      "mcp",
      "workflow",
      "figcraft",
      "supabase"
    ],
    "sort_order": 6,
    "title_i18n": {
      "en": "Vibe Coder Multi-Tool & MCP Workflow Blueprint",
      "id": "Blueprint Alur Kerja Multi-Tool & MCP Vibe Coder"
    },
    "description_i18n": {
      "en": "Practical phase-by-phase handoff protocol connecting PRD authoring, FigCraft design gates, coding agents, and live browser QA.",
      "id": "Protokol handoff bertahap yang menghubungkan penyusunan PRD, gerbang desain FigCraft, coding agent, dan QA browser."
    },
    "content": "# Vibe Coder Multi-Tool & MCP Workflow Blueprint\n\n1. **Spec Phase (PRD & Architecture):**\n   - Lock `docs/PRD.md`, `docs/architecture.md`, and `docs/seed-content.md` before writing app code.\n2. **Repo Guardrails (`AGENTS.md`):**\n   - Place `AGENTS.md` at repo root referencing your PRD, TypeScript strictness, and RLS checks.\n3. **Design Gate (FigCraft / Figma MCP):**\n   - Gate 4A: Approve low-fidelity wireframes for layout & information hierarchy.\n   - Gate 4B: Approve high-fidelity screens, color/type tokens, and original 16:9 mockup assets.\n4. **Implementation (Coding Agent + Supabase/Docs MCP):**\n   - Execute Milestone by Milestone (M0 Foundation -> M1 DB/CMS -> M2 Public Modules).\n   - Run `tsc --noEmit`, `lint`, and unit tests at the end of every milestone.\n5. **Browser QA & Launch:**\n   - Audit 360px/768px/1440px responsiveness, console errors, bilingual switching, SEO tags, and live R2 uploads.",
    "status": "published"
  }
]
$seed$::jsonb)
on conflict (slug) do nothing;

insert into public.prompt_snippet_tracks (prompt_snippet_id, track_id)
select item.id, track.id from public.prompt_snippets item
cross join public.product_tracks track
where track.slug = 'website' and item.slug in ('agents-md-nextjs-supabase', 'responsive-mobile-qa-audit', 'production-seo-metadata-audit', 'anti-generic-ui-polish', 'supabase-rls-security-review', 'mcp-workflow-starter-setup')
on conflict do nothing;

commit;

-- Owner bootstrap (run separately after creating the user in Supabase Auth).
-- Replace the placeholder with the Auth user UUID before uncommenting.
-- insert into public.admin_profiles (user_id, role, display_name)
-- values ('<OWNER_USER_UUID>'::uuid, 'owner', 'Owner')
-- on conflict (user_id) do update set role = excluded.role, display_name = excluded.display_name;
