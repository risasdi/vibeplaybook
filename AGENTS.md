# VibePlaybook — aturan coding dan QA

## Sumber kebenaran dan batas kerja

- Sebelum mengubah kode, baca `docs/PRD.md` v1.1 Approved, `docs/architecture.md` dan `docs/seed-content.md`. Ikuti PRD untuk lingkup dan acceptance criteria, arsitektur untuk struktur, skema, kontrak dan cache, serta seed untuk konten. Jaga paket handoff tetap utuh.
- Kerjakan hanya milestone yang disetujui owner. Phase 1 hanya mengaktifkan track Website. Dilarang menambah Non-Goals PRD §2.4, fitur pascapeluncuran atau Phase 2 tanpa izin eksplisit. Termasuk feed, sandbox, LLM runtime, pembayaran, fitur sosial, akun publik, cloud sync dan track aktif tambahan.
- M0 hanya fondasi dan shell minimal. M1 mencakup migrasi, seed struktural, auth, R2 dan CRUD admin untuk design_trends, hosting_providers dan prompt_snippets. Kelola product_tracks dan deploy_playbooks melalui SQL di MVP.
- **Design Gate FigCraft wajib setelah M1.** Dapatkan persetujuan owner untuk 4A Wireframe (hierarki dan tata letak) lalu 4B High-Fidelity (layar, token dan mockup 16:9 orisinal). Dilarang membangun UI halaman publik M2 sebelum kedua persetujuan dan aset siap. Ikuti PRD §5.2 untuk M2, M3 dan M4.

## Visual Direction Lock — Precision Dev-Tool / Technical Bento

- Pakai next-themes dengan `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}`, toggle Light/Dark persisten dan `suppressHydrationWarning` hanya pada `<html>`. Jaga markup awal konsisten antara server dan browser.
- Pakai token semantik Tailwind CSS v4 di `src/app/globals.css`. Kunci palet berikut.

| Mode | Canvas | Surface | Border 1px | Text | Muted | Primary accent | Hover |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Dark | #09090B | #111114 | #27272A | #FAFAFA | #A1A1AA | Crisp Cyan #06B6D4 | #22D3EE |
| Light | #FAFAFA | #FFFFFF | #E4E4E7 | #09090B | #52525B | Deep Cyan #0891B2 | #0E7490 |

- Wajib hairline 1px, tipografi sans tajam, angka monospace tabular, fokus keyboard terlihat dan label aksesibel sesuai bahasa aktif. Dilarang keras memakai gradien ungu AI generik.
- Target WCAG AA untuk teks minimal 4.5:1 termasuk hover. Di mode terang gunakan #0891B2 untuk aksen nonteks dan #0E7490 untuk teks cyan pada canvas atau surface. Uji setiap pasangan warna aktual.

## Arsitektur, i18n dan cache

- TypeScript `strict: true` tanpa `any`. Validasi input eksternal dengan skema Zod bersama di client dan server, termasuk setiap Server Action dan Route Handler. Gunakan tipe database hasil generate setelah migrasi. Simpan kontrak aplikasi di `src/types/domain.ts`.
- App Router memakai Server Components secara default. Batasi client pada interaksi. Verifikasi API sesuai versi melalui Context7. Pada Next.js 16 gunakan `src/proxy.ts`, await `params`, `searchParams`, `cookies()` dan `headers()` saat digunakan di server.
- Routing publik next-intl selalu berprefiks en/id. Root mendahulukan cookie lalu Accept-Language dengan fallback en. Pertahankan path dan query saat pindah bahasa. Gunakan `src/i18n/navigation.ts`, pesan berpasangan di `messages/{en,id}.json`, dan `tField` / `tList` untuk fallback CMS ke en. Jaga halaman publik statis bila memungkinkan.
- Query publik ISR/cached hanya melalui `src/lib/supabase/public.ts` dengan anon key tanpa cookie atau sesi. Pakai `unstable_cache` dan `CACHE_TAGS` persis sesuai arsitektur §4.1. Tracks dan playbooks memakai TTL 3600 detik. Jangan cache data admin dalam cache publik.
- Setelah mutasi berhasil, invalidasi tag domain yang tepat. Untuk tren sertakan slug baru, slug lama bila berubah dan `revalidatePath('/sitemap.xml')`. Gunakan `revalidateTag(tag, { expire: 0 })` untuk kedaluwarsa langsung, uji publikasi dalam ≤5 detik. Profil `'max'` hanya bila data lama boleh disajikan selama refresh. Dilarang memakai signature satu argumen.

## Keamanan

- Lewati i18n untuk API, aset statis dan /admin. UI admin English-only dengan editor EN/ID. Wajib `X-Robots-Tag: noindex, nofollow` di /admin dan turunannya. Saat M1, refresh cookie di proxy dan lindungi rute di server.
- Gunakan `src/lib/supabase/server.ts` yang membaca cookie per request untuk admin. Setiap rute dan action admin serta /api/admin wajib memanggil `requireAdmin()` sebelum akses terlindungi. Verifikasi `supabase.auth.getUser()` lalu cocokkan user_id di `admin_profiles` dengan role owner/admin. Jangan percaya getSession, UI atau proxy saja. Login terbuka hanya untuk autentikasi. Tanpa sesi, arahkan halaman ke /admin/login dan balas API 401. Tolak non-admin dengan 403.
- Wajib RLS default-deny pada 100% tabel termasuk junction, index semua FK, dan policy eksplisit sesuai arsitektur §2. Pakai `(select private.is_admin())` untuk otorisasi tulis katalog. Uji anon tidak bisa membaca draft dan non-admin tidak bisa menulis.
- Service role hanya untuk migrasi/seed di server. Rahasia R2 dan Supabase tidak boleh masuk NEXT_PUBLIC_*, log atau Git. Batasi client browser ke penggunaan minimal. Ikuti validasi upload di arsitektur §4.3 dan rate limit login serta upload.

## Gerbang QA

- **Playwright headless dilarang mengklik atau memicu unduhan file**, termasuk Download PRD.md dan Download AGENTS.md. Verifikasi ekspor hanya melalui unit test atau inspeksi state dan DOM.
- Uji kedua bahasa, kedua tema, navigasi keyboard, persistensi, konsol dan hidrasi. Periksa overflow pada 360, 768, 1280 dan 1440 px. Sertakan pengujian negatif auth dan RLS sejak M1.
- Di akhir **setiap** milestone jalankan `npx tsc --noEmit`, `npm run lint`, `npm test` dan `npm run build`. Uji alur browser terkait. Laporkan perubahan, hasil aktual setiap pemeriksaan, kegagalan dan bagian yang belum diuji. **Berhenti dan tunggu review serta persetujuan owner sebelum lanjut.**
