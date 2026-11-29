# 12 — Rencana belajar

Rencana ini dibuat untuk anggota komunitas yang ingin belajar lewat project nyata. Perkirakan 3–4 jam per minggu. Setiap minggu ada tujuan, tugas, dan hasil yang bisa ditunjukkan.

Aturan main:

- Kerjakan di branch sendiri.
- Jangan takut salah; yang penting bisa dijelaskan.
- Setiap akhir minggu, minta satu orang membaca perubahanmu.
- Tulis catatan singkat: apa yang sulit, apa yang akhirnya dipahami.

## Minggu 1 — Menjalankan dan membaca project

**Tujuan:** bisa menjalankan aplikasi dan tahu ke mana harus melihat.

Tugas:

1. Jalankan `npm install` dan `npm run dev`.
2. Buka semua rute: `/`, `/roadmap/uiux`, `/roadmap/web-development`, `/roadmap/android-development`, dan satu URL salah.
3. Ubah satu teks di `packages/content/src/site.ts`.
4. Ubah satu warna token di `apps/web/src/styles/tokens.css`, lalu kembalikan.
5. Jalankan `npm run typecheck` dan `npm run build`.

Hasil:

- Aplikasi berjalan di mesin sendiri.
- Satu perubahan teks dan satu perubahan warna berhasil.
- Bisa menjelaskan perbedaan `packages/content` dan `apps/web`.

Pertanyaan untuk diri sendiri:

- File apa yang pertama kali dimuat browser?
- Di mana teks hero disimpan?
- Kenapa mengubah satu token memengaruhi banyak bagian?

## Minggu 2 — Komponen dan state

**Tujuan:** paham props, state, dan daftar.

Tugas:

1. Baca `Contact.tsx`. Jelaskan bagaimana tombol topik berubah.
2. Baca `Discover.tsx` dan `DiscoverCard.tsx`. Gambarkan aliran data dari `site.ts` ke kartu.
3. Tambahkan satu kartu carousel baru di `site.ts` dengan `preview.kind: "statement"`.
4. Tambahkan satu postingan blog baru di `site.ts`.
5. Pastikan jumlah indikator carousel menyesuaikan otomatis.

Hasil:

- Satu kartu dan satu postingan baru tampil.
- Bisa menjelaskan kenapa `key` harus unik.
- Bisa menjelaskan kapan state dibutuhkan dan kapan tidak.

Latihan tambahan:

- Ubah urutan kartu. Apa yang terjadi pada indikator?
- Hapus satu field dari data. Baca error TypeScript yang muncul.

## Minggu 3 — Tampilan dan aksesibilitas

**Tujuan:** bisa mengubah tampilan tanpa merusak area lain.

Tugas:

1. Baca `docs/06-desain-dan-css.md`.
2. Buka halaman di lebar 1440px, 1024px, dan 390px.
3. Perbaiki satu masalah tampilan kecil di mobile, misalnya jarak atau teks yang terlalu rapat.
4. Cek navigasi keyboard: Tab melalui menu, tombol carousel, dan indikator.
5. Pastikan fokus terlihat dan tidak ada tombol tanpa label.

Hasil:

- Satu perbaikan tampilan yang bisa dijelaskan alasannya.
- Screenshot sebelum dan sesudah.
- Tidak ada perubahan di area yang tidak diminta.

Pertanyaan untuk diri sendiri:

- Breakpoint mana yang mengatur perubahan ini?
- Token mana yang dipakai?
- Apakah perubahan ini memengaruhi halaman roadmap?

## Minggu 4 — Data, routing, dan pull request

**Tujuan:** menambah konten terstruktur dan mengirim perubahan lewat alur tim.

Tugas:

1. Tambahkan satu tahap baru ke roadmap yang sudah ada.
2. Siapkan ikon SVG untuk tahap tersebut.
3. Pastikan halaman roadmap menampilkan tahap baru tanpa mengubah komponen.
4. Jalankan `npm run check`.
5. Buat branch, commit, push, dan pull request.
6. Minta review dan tanggapi masukannya.

Hasil:

- Satu pull request yang lolos pemeriksaan.
- Deskripsi pull request berisi cara menguji.
- Bisa menjelaskan mengapa tidak perlu mengubah `RoadmapPage.tsx`.

Tantangan lanjutan:

- Tambahkan roadmap baru dengan slug sendiri.
- Pastikan navigasi antar roadmap menandai halaman aktif.
- Cek tampilan di mobile.

## Kebiasaan yang dibangun

| Kebiasaan | Cara latihan |
| --- | --- |
| Membaca sebelum menulis | Cari file terkait dulu, jangan langsung menambah file baru |
| Perubahan kecil | Satu pull request satu tujuan |
| Menjelaskan keputusan | Tulis alasan di deskripsi pull request |
| Memeriksa sendiri | Jalankan `npm run check` sebelum minta review |
| Menerima masukan | Tanya “kenapa” kalau belum paham, jangan setuju diam-diam |
| Mendokumentasikan | Perbarui docs saat perilaku berubah |

## Ide latihan berikutnya

- Menambahkan halaman detail artikel blog.
- Menambahkan filter kategori pada roadmap.
- Menambahkan mode gelap berbasis token.
- Menambahkan test untuk hook carousel.
- Menambahkan ESLint dan Prettier sebagai pekerjaan tim.
- Memecah `home.css` menjadi file per bagian kalau sudah terlalu besar.
- Menambahkan gambar responsif dengan `srcset`.
- Menambahkan halaman kontributor.

## Cara meminta review

Tulis pesan singkat:

```text
Halo, aku sudah menambahkan satu tahap ke roadmap web.
Yang berubah: packages/content/src/roadmaps.ts dan satu ikon baru.
Cara cek: buka /roadmap/web-development, lihat tahap terakhir.
Yang masih ragu: ukuran ikon di mobile.
```

Reviewer jadi tahu harus melihat apa, dan kamu belajar menjelaskan pekerjaan sendiri.
