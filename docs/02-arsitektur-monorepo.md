# 02 — Arsitektur monorepo

## Monorepo itu apa

Monorepo berarti beberapa paket yang saling berhubungan disimpan dalam satu repository. Di sini ada tiga paket:

| Paket | Lokasi | Peran |
| --- | --- | --- |
| `@ncode/web` | `apps/web` | Aplikasi React yang di-build dan di-deploy |
| `@ncode/content` | `packages/content` | Data dan tipe konten, tanpa React |
| `@ncode/ui` | `packages/ui` | Komponen presentasional kecil, tanpa data |

Ketiganya dikelola oleh **npm workspaces** lewat konfigurasi di `package.json` root:

```json
{
  "workspaces": ["apps/*", "packages/*"]
}
```

Saat `npm install` dijalankan dari root, npm memasang dependensi semua workspace dan membuat tautan lokal di `node_modules`. Karena itu `apps/web` bisa mengimpor `@ncode/content` seolah-olah paket itu berasal dari registry.

## Kenapa dipisah

### `packages/content`

Semua teks dan data roadmap ada di sini. Alasannya:

- konten bisa diubah tanpa menyentuh komponen,
- tipe data menjaga bentuk konten tetap konsisten,
- nanti bisa dipakai ulang oleh aplikasi lain, misalnya halaman dokumentasi atau generator konten.

Paket ini tidak mengimpor React sama sekali.

### `packages/ui`

Berisi komponen kecil yang tidak tahu urusan konten:

- `ArrowIcon` menggambar panah dengan `currentColor`,
- `IconSlot` membungkus ikon dan mengatur rotasi,
- `Eyebrow` menampilkan label kecil,
- `SectionTitle` menampilkan judul bagian,
- `LineBreaks` merender beberapa baris teks.

Komponen di sini menerima props dan tidak mengambil data sendiri.

### `apps/web`

Tempat semuanya dirakit:

- halaman dan routing,
- hook untuk carousel, scroll, dan meta halaman,
- CSS per area,
- aset gambar yang dipakai aplikasi.

## Aturan dependensi

Arah impor harus satu arah:

```text
apps/web  ->  packages/ui
apps/web  ->  packages/content
packages/ui  ->  react
packages/content  ->  tidak mengimpor paket internal lain
```

Artinya:

- `packages/content` tidak boleh mengimpor `@ncode/ui`.
- `packages/ui` tidak boleh mengimpor `@ncode/content`.
- Hanya `apps/web` yang boleh mengimpor keduanya.

Kalau suatu saat butuh komponen yang membaca data, taruh komponen itu di `apps/web`, bukan di `packages/ui`.

## Cara TypeScript dan Vite membaca paket

Kedua paket internal mengekspor file TypeScript langsung:

```json
{
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": { ".": "./src/index.ts" }
}
```

Tidak ada langkah build terpisah untuk paket. Vite mengompilasi file TypeScript dari workspace saat aplikasi dijalankan. Ini membuat alur belajar lebih sederhana: ubah file di `packages/content`, simpan, browser langsung berubah.

Konsekuensinya, paket internal ini **private** dan belum disiapkan untuk dipublikasikan ke npm.

## Konfigurasi bersama

`tsconfig.base.json` di root menyimpan aturan TypeScript yang dipakai semua paket:

- `strict: true` supaya kesalahan tipe cepat ketahuan,
- `verbatimModuleSyntax: true` supaya impor tipe harus memakai `import type`,
- `noUnusedLocals` dan `noUnusedParameters` supaya tidak ada variabel menganggur,
- `moduleResolution: "bundler"` karena kode dijalankan lewat Vite.

Setiap paket punya `tsconfig.json` sendiri yang mengextend file tersebut.

## Menambah paket baru

Misalnya ingin membuat `packages/utils`:

1. Buat folder `packages/utils`.
2. Tambahkan `package.json` dengan nama `@ncode/utils`, `"private": true`, dan `exports` ke `./src/index.ts`.
3. Tambahkan `tsconfig.json` yang mengextend `../../tsconfig.base.json`.
4. Tambahkan `@ncode/utils` ke dependensi paket yang membutuhkannya.
5. Jalankan `npm install` dari root agar tautan workspace diperbarui.

Jangan menambahkan dependensi aplikasi ke `package.json` root. Root hanya untuk alat yang dipakai seluruh repo.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Perbaikan |
| --- | --- | --- |
| `Cannot find module '@ncode/content'` | Belum `npm install` setelah menambah workspace | Jalankan `npm install` dari root |
| TypeScript tidak menemukan tipe | `exports` paket tidak mengarah ke file `.ts` | Periksa `main`, `types`, dan `exports` |
| Dua versi React | React dipasang di paket internal | React cukup di `apps/web`; paket UI memakai `peerDependencies` |
| Perubahan paket tidak muncul | Dev server dijalankan dari folder yang salah | Hentikan, jalankan `npm run dev` dari root |

## Ringkasan

- Satu repo, tiga paket, satu arah dependensi.
- Konten tidak tahu React; komponen UI tidak tahu konten.
- Aplikasi web menjadi tempat merakit semuanya.
- Paket internal memakai sumber TypeScript langsung supaya alur belajar tetap pendek.
