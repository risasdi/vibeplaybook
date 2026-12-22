# VibePlaybook · Design Gate 4B

[Dokumen FigCraft](VibePlaybook-4B.figcraft) · [Arsip 4A](../../wireframes/4a/VibePlaybook-4A.figcraft) · [Token JSON](tokens.json)

Buka page 03 untuk meninjau Landing Hub dalam mode default. Page 01 menyimpan 11 wireframe asli. Page 02 berisi empat papan sistem desain dan enam ilustrasi katalog yang masih dapat diedit. Page 03 dan 04 masing-masing memuat 11 dan 3 layar.

## Indeks PNG

### 02 · Sistem desain

| Preview | Ukuran (px) |
| --- | --- |
| [DS01 Color Tokens](system/DS01-Color-Tokens.png) | 1440 × 1603 |
| [DS02 Type and Layout](system/DS02-Type-and-Layout.png) | 1440 × 1380 |
| [DS03 Component States](system/DS03-Component-States.png) | 1440 × 1665 |
| [DS04 Workspace Patterns](system/DS04-Workspace-Patterns.png) | 1440 × 1448 |

### 03 · Dark

| Preview | Ukuran (px) |
| --- | --- |
| [01 Landing Hub](dark/01-Landing-Hub.png) | 1440 × 1295 |
| [02 Workflow Roadmap](dark/02-Workflow-Roadmap.png) | 1440 × 1268 |
| [03 PRD Builder](dark/03-PRD-Builder.png) | 1440 × 1556 |
| [04 Design Trends Catalog](dark/04-Design-Trends-Catalog.png) | 1440 × 1419 |
| [05 Design Trend Detail](dark/05-Design-Trend-Detail.png) | 1440 × 1946 |
| [06 Deploy Hub](dark/06-Deploy-Hub.png) | 1440 × 2587 |
| [07 Prompt Vault](dark/07-Prompt-Vault.png) | 1440 × 1595 |
| [M01 Landing Hub](dark/M01-Landing-Hub.png) | 390 × 2422 |
| [M02 PRD Builder](dark/M02-PRD-Builder.png) | 390 × 2482 |
| [M03 Design Trend Detail](dark/M03-Design-Trend-Detail.png) | 390 × 3054 |
| [M04 Deploy Hub](dark/M04-Deploy-Hub.png) | 390 × 4102 |

### 04 · Light

| Preview | Ukuran (px) |
| --- | --- |
| [01 Landing Hub](light/01-Landing-Hub.png) | 1440 × 1295 |
| [04 Design Trends Catalog](light/04-Design-Trends-Catalog.png) | 1440 × 1419 |
| [M01 Landing Hub](light/M01-Landing-Hub.png) | 390 × 2422 |

### 02 · Aset katalog 16∶9

| Preview | Ukuran (px) |
| --- | --- |
| [swiss editorial](assets/swiss-editorial.png) | 1920 × 1080 |
| [bento grid pro](assets/bento-grid-pro.png) | 1920 × 1080 |
| [dark linear saas](assets/dark-linear-saas.png) | 1920 × 1080 |
| [neo brutalism web](assets/neo-brutalism-web.png) | 1920 × 1080 |
| [warm minimalist portfolio](assets/warm-minimalist-portfolio.png) | 1920 × 1080 |
| [glassmorphism aurora](assets/glassmorphism-aurora.png) | 1920 × 1080 |

## Warna dan pemetaan Tailwind v4

Koleksi FigCraft `VibePlaybook` memiliki mode Dark dan Light. Pada M2, pertahankan variabel semantik di `:root, .dark`, lalu ganti nilainya di `.light`. Ikuti `@theme inline` yang sudah ada di `src/app/globals.css`. Kolom kedua menunjukkan nama token Tailwind. Misalnya, `--color-foreground` mengacu pada `var(--text)`, sehingga kelasnya `text-foreground`. Gunakan `--primary-hover` dan `--accent-text` sebagai nama CSS untuk `hover` dan `link` agar konsisten dengan M0.

| FigCraft | Tailwind v4 | Dark | Light | Fungsi |
| --- | --- | --- | --- | --- |
| `canvas` | `--color-canvas` | `#09090B` | `#FAFAFA` | Latar halaman |
| `surface` | `--color-surface` | `#111114` | `#FFFFFF` | Kartu dan panel |
| `raised` | `--color-raised` | `#1B1B20` | `#F4F4F5` | Elemen terangkat, tab |
| `border` | `--color-border` | `#27272A` | `#E4E4E7` | Garis pemisah dan bingkai kartu |
| `text` | `--color-foreground` | `#FAFAFA` | `#09090B` | Teks utama |
| `muted` | `--color-muted` | `#A1A1AA` | `#52525B` | Teks sekunder dan metadata |
| `primary` | `--color-primary` | `#06B6D4` | `#0891B2` | Aksen grafis dan ring fokus |
| `hover` | `--color-primary-hover` | `#22D3EE` | `#0E7490` | Aksen hover |
| `link` | `--color-accent-text` | `#22D3EE` | `#0E7490` | Tautan dan label aktif |
| `action` | `--color-action` | `#06B6D4` | `#0E7490` | Latar CTA utama |
| `ink` | `--color-action-foreground` | `#09090B` | `#FFFFFF` | Teks dan ikon CTA |
| `pressed` | `--color-pressed` | `#0891B2` | `#155E75` | CTA ditekan |
| `tint` | `--color-tint` | `#0B282F` | `#ECFEFF` | Latar terpilih |
| `success` | `--color-success` | `#6EE7B7` | `#047857` | Berhasil |
| `warning` | `--color-warning` | `#FCD34D` | `#92400E` | Peringatan |
| `danger` | `--color-danger` | `#FDA4AF` | `#BE123C` | Kesalahan |
| `info` | `--color-info` | `#93C5FD` | `#1D4ED8` | Informasi |
| `control` | `--color-control` | `#71717A` | `#71717A` | Batas input dan checkbox |
| `destructive` | `--color-destructive` | `#BE123C` | `#BE123C` | Aksi berbahaya, teks putih |
| `action-hover` | `--color-action-hover` | `#22D3EE` | `#155E75` | Latar CTA saat hover |

Di Light, gunakan Deep Cyan #0891B2 untuk penanda nonteks. Label putih pada warna itu hanya mencapai 3,68∶1. CTA memakai #0E7490 dengan teks putih (5,36∶1), lalu #155E75 saat hover. Di Dark, CTA memakai #06B6D4 dengan teks #09090B (8,19∶1). Teks tautan Dark memakai #22D3EE. Warna semantik selalu disertai label atau ikon. Tombol destruktif menggunakan #BE123C, #9F1239 saat hover dan #881337 saat ditekan dengan teks putih.

## Tipografi

Inter untuk antarmuka dan Geist Mono untuk kode serta angka tabular. Geist Mono dimuat ke sesi FigCraft dari berkas font lokal Next.js. Pada komputer atau sesi lain, sediakan Geist Mono sebelum mengedit atau mengekspor ulang agar pemenggalan baris sama. PNG dapat ditinjau tanpa font lokal. Tipografi di dalam ilustrasi katalog mengikuti karakter setiap contoh.

| Gaya FigCraft | Font | Ukuran / tinggi baris (px) | Bobot |
| --- | --- | --- | --- |
| Display | Inter | 60 / 73 | 700 |
| H1 | Inter | 42 / 51 | 600 |
| H2 | Inter | 26 / 32 | 600 |
| H3 | Inter | 21 / 30 | 600 |
| H4 | Inter | 16 / 23 | 600 |
| Body | Inter | 16 / 23 | 400 |
| Small | Inter | 14 / 20 | 400 |
| Mono label | Geist Mono | 12 / 17 | 400 |
| Code | Geist Mono | 14 / 24 | 400 |

- Display mobile 37/45, judul halaman mobile 32/39, kode mobile 13/22. Tracking Display desktop −2,9 px dan mobile −1,7 px.
- Gunakan `--font-sans` dan `--font-mono`. Petakan setiap tingkat ke `--text-*` beserta `--text-*--line-height` dan `--text-*--font-weight`.

## Geometri dan perilaku

| Viewport | Kolom | Margin | Gutter | Lebar isi |
| --- | --- | --- | --- | --- |
| Desktop 1440 px | 12 | 64 px | 24 px | 1312 px |
| Mobile 390 px | 4 | 16 px | 12 px | 358 px |

- Jarak utama 4, 8, 12, 16, 20, 24, 32, 44 dan 64 px. Padding kartu umumnya 24 px di desktop dan 18–20 px di mobile.
- Radius `--radius-swatch` 4 px, `--radius-badge` 6 px, `--radius-control` 8 px, `--radius-card` 12 px. Border dalam 1 px. Hindari bayangan tebal. Ring fokus keyboard 2 px dengan jarak 2 px.
- DS03 menampilkan 17 kelompok dalam lima keadaan. DS04 menunjukkan contoh navigasi, sidebar, hasil salin, pencarian kosong dan notifikasi. Sidebar adalah pola pustaka untuk ruang kerja padat.
- PRD Builder menampilkan form dan preview berdampingan di desktop, bertumpuk dengan navigasi bagian di mobile. Deploy Hub memperlihatkan isi ketiga tab secara berurutan agar semua kondisi bisa ditinjau. Tabel menjadi kartu di mobile.
- Kode dan prompt panjang dibungkus secara visual di mobile. Pertahankan teks sumber saat menyalin. Preview Vault adalah cuplikan yang ditandai elipsis.
- Keenam PNG aset menggunakan slug seed dan siap diunggah melalui CMS setelah persetujuan. Warna di dalam gambar adalah milik contoh tren. Token aplikasi tetap mengikuti tabel di atas.

## Cakupan pemeriksaan

Pemeriksaan geometri dilakukan pada layer FigCraft di 18 papan UI dan sistem desain, dengan pengecualian komposisi ilustrasi yang memang berlapis. Pemeriksaan mencakup batas parent, persilangan elemen sejajar, posisi frame dan ukuran ekspor. Pemeriksaan visual mencakup semua PNG serta enam aset terpisah.

Sebanyak 1.339 teks UI diperiksa menggunakan warna teks dan latar terdekat dari kanvas. Rasio terendah 6,69∶1 pada layar Dark, 5,13∶1 pada layar Light dan 5,36∶1 pada papan sistem desain. Angka tersebut tidak mencakup teks di dalam ilustrasi. Pengujian perilaku browser untuk layar publik menunggu implementasi M2.

Sumber konten berasal dari [PRD](../../PRD.md), [arsitektur](../../architecture.md), [panduan seed](../../seed-content.md), [seed SQL](../../../supabase/seed.sql), [EN](../../../messages/en.json), [ID](../../../messages/id.json) dan label 4A. Contoh proyek lokal tetap Studio Atlas. Harga dan kuota mengikuti snapshot seed.
