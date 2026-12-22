# Aktivasi M1

## Supabase

1. Pilih proyek Supabase yang dituju. Untuk instalasi baru, buka SQL Editor dan jalankan isi `migrations/202612220001_initial_schema.sql` sekali. Migrasi mengandalkan schema `auth` dan role bawaan Supabase. Jika tabel sudah ada, periksa riwayat migrasi sebelum menjalankannya.
2. Jalankan `seed.sql` setelah migrasi. Seed aman diulang untuk slug yang sama. Data hasil suntingan CMS tetap dipertahankan. Jangan mengubah slug seed lalu menjalankan seed lagi jika tidak ingin slug awal muncul kembali.
3. Di Authentication, aktifkan email/password, matikan pendaftaran publik, lalu buat akun owner dan pastikan email terkonfirmasi. Salin UUID akun tersebut.
4. Salin hanya blok SQL owner yang dikomentari di akhir `seed.sql`. Lepaskan tanda komentar dari perintah SQL, ganti `<OWNER_USER_UUID>`, lalu jalankan sebagai administrator database. Jangan berikan akses tulis ke `admin_profiles` melalui aplikasi.
5. Salin `.env.example` ke `.env.local` di root. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dengan URL proyek dan publishable key atau legacy anon key. Biarkan service role kosong untuk runtime aplikasi.
6. Verifikasi schema dan jumlah data melalui SQL Editor.

```sql
select relname, relrowsecurity from pg_class
where relnamespace = 'public'::regnamespace and relkind = 'r'
order by relname;

select
  (select count(*) from public.product_tracks) as tracks,
  (select count(*) from public.design_trends) as trends,
  (select count(*) from public.hosting_providers) as providers,
  (select count(*) from public.deploy_playbooks) as stages,
  (select count(*) from public.prompt_snippets) as snippets;
```

Sepuluh tabel M1 harus memiliki RLS aktif. Pada basis data baru, hasil hitungan berturut-turut adalah 5, 6, 8, 5, 6. Preview awal tetap kosong sampai aset orisinal FigCraft 4B tersedia.

## Cloudflare R2

1. Buat bucket dan akses S3 dengan hak baca/tulis objek terbatas pada bucket itu. Isi `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, dan `R2_BUCKET_NAME` di `.env.local`. Gunakan origin HTTPS media publik tanpa path untuk `NEXT_PUBLIC_R2_PUBLIC_URL`.
2. Di pengaturan CORS bucket, izinkan origin aktual aplikasi. Contoh untuk lokal berikut dapat ditambah dengan origin HTTPS yang sudah diverifikasi untuk preview atau produksi.

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000"],
    "AllowedMethods": ["PUT", "HEAD"],
    "AllowedHeaders": ["Content-Type", "Content-Length"],
    "MaxAgeSeconds": 3600
  }
]
```

3. Jalankan ulang `npm run dev` setelah mengubah environment. Untuk produksi lakukan build ulang. Buka `http://localhost:3000/admin/login`. Gunakan berkas uji 16:9 (PNG, JPEG, WebP atau AVIF) berukuran maksimal 5 MB. Setelah unggah, simpan item untuk memasang preview. Periksa kolom `preview_media_id`, objek R2 dan baris `media_assets`.
4. Opsi **Detach only** menyimpan objek dan metadata. **Delete from R2** langsung menghapus objek dan metadata. Jika PUT berhasil namun pencatatan metadata gagal, periksa objek yatim di prefix `trends/` sebelum mencoba ulang. Jangan menghapus aset yang masih digunakan.
5. Uji login owner, akun tanpa role, logout, edit EN/ID, filter, publish, archive dan delete. Gunakan data uji terpisah. Validasi publikasi ≤5 detik saat pembaca katalog publik tersedia setelah Design Gate. Pembatasan login dan upload di aplikasi berlaku per proses. Untuk beberapa instance, terapkan juga pembatasan bersama pada platform hosting.

## Verifikasi lokal tanpa layanan eksternal

Jalankan `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, lalu `npm run test:e2e`. Vitest menggunakan PostgreSQL sementara dengan simulasi schema Auth dan role Supabase. Playwright memakai Chrome lokal di Windows jika terdeteksi, atau Chromium Playwright. Tes guard tidak memerlukan kredensial.
