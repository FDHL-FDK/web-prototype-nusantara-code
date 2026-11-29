# 12: Rencana Belajar Komunitas (4 Minggu)

Panduan latihan ini disusun untuk anggota komunitas yang ingin belajar React, CSS modular, dan alur Git tim lewat proyek nyata. Perkiraan waktunya sekitar 3–4 jam per minggu.

Aturan main latihan:

- Selalu kerjakan di **branch baru** milikmu, jangan langsung di `main`.
- Kalau ada bagian yang membingungkan, tanyakan di PR atau diskusi tim.
- Di akhir minggu, minta satu rekan mereview perubahanmu sebelum di-merge.

## Minggu 1: Menjalankan dan membaca alur repo

**Target:** bisa menjalankan website secara lokal dan paham letak file pentingnya.

Latihan:

1. Jalankan `npm install` lalu `npm run dev` dari root repo.
2. Coba semua rute: `/`, `/roadmap/web-development`, `/blog/mulai-dari-proyek-kecil`, dan satu URL acak untuk melihat halaman 404.
3. Ubah satu judul di `packages/content/src/site.ts`, lalu amati perubahannya di browser.
4. Jalankan `npm run typecheck` dan `npm run check`.

## Minggu 2: Komponen, state, dan data terstruktur

**Target:** paham cara kerja props, state, dan pemisahan data di `@ncode/content`.

Latihan:

1. Baca `Contact.tsx` dan `Blog.tsx`. Pahami bagaimana pilihan topik mengubah state tombol salin dan bagaimana artikel dikirim ke `/blog/:slug`.
2. Tambahkan satu catatan komunitas baru di `packages/content/src/articles.ts`.
3. Cek apakah kartu baru tampil di landing page dan bisa dibuka di `/blog/<slug-baru>`.

## Minggu 3: CSS modular, responsif, dan aksesibilitas

**Target:** bisa merapikan tampilan di satu section tanpa merusak section lain.

Latihan:

1. Baca `docs/06-desain-dan-css.md` dan buka salah satu file CSS section di `apps/web/src/styles/`.
2. Uji website di 4 ukuran layar: `1440px`, `1366×730` (laptop), `1024px` (tablet), dan `390px` (mobile).
3. Uji navigasi hanya dengan keyboard (`Tab`, `Enter`, `Space`, dan panah kiri/kanan pada carousel).
4. Pastikan tidak ada elemen terpotong atau overflow horizontal.

## Minggu 4: Menambah roadmap & alur Pull Request penuh

**Target:** menyelesaikan satu kontribusi kecil lewat alur branch -> PR -> review -> merge.

Latihan:

1. Buat branch baru dari `main` (misalnya `feat/tambah-tahap-web`).
2. Tambahkan satu tahap belajar di `packages/content/src/roadmaps.ts` beserta ikon SVG-nya di `apps/web/public/assets/roadmap/`.
3. Jalankan `npm run check` dan ambil screenshot desktop + mobile.
4. Push branch ke GitHub, buka Pull Request ke `main`, lengkapi template PR, dan minta review dari anggota tim.

## Ide pengembangan lanjutan untuk proyek tim

- Mengisi `site.contact.channelUrl` dengan link komunitas aktif atau menghubungkan form kontak ke Worker API.
- Menambahkan backend CMS sederhana di Cloudflare Workers (D1 + R2) agar catatan blog dan roadmap bisa dikelola dinamis.
- Menambahkan unit test untuk hook `useCarousel` dan helper pencarian data.
- Menambahkan gambar responsif (`srcset`) atau format WebP untuk aset ilustrasi berukuran besar.
