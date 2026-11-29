# 03 — Memulai

## Prasyarat

- **Node.js 20 atau lebih baru**
- **npm 10 atau lebih baru**
- Git

Cek versi yang terpasang:

```bash
node -v
npm -v
```

Kalau Node masih di bawah 20, pasang versi LTS terbaru. Project ini memakai React 19, Vite 6, dan TypeScript 5.

## Instalasi

Dari root repository:

```bash
npm install
```

Perintah ini memasang dependensi untuk semua workspace dan membuat tautan lokal untuk `@ncode/content` dan `@ncode/ui`.

Kalau prosesnya lama, itu normal pada pemasangan pertama. Jangan menekan Ctrl+C di tengah jalan karena lockfile bisa tertinggal setengah jadi.

## Menjalankan aplikasi

```bash
npm run dev
```

Vite akan menampilkan alamat lokal, biasanya:

```text
http://localhost:5173
```

Buka alamat itu di browser. Setiap perubahan file di `apps/web`, `packages/content`, atau `packages/ui` akan langsung terlihat tanpa reload manual.

Untuk berhenti, tekan `Ctrl+C` di terminal.

## Perintah yang tersedia

| Perintah | Yang terjadi |
| --- | --- |
| `npm run dev` | Menjalankan dev server Vite |
| `npm run build` | Typecheck seluruh aplikasi lalu membuat build produksi |
| `npm run preview` | Menyajikan hasil build dari `apps/web/dist` |
| `npm run typecheck` | Memeriksa tipe tanpa membuat build |
| `npm run check` | Typecheck lalu build; dipakai sebelum pull request |

Semua perintah dijalankan **dari root repo**, bukan dari dalam `apps/web`.

## Mencoba build produksi

```bash
npm run build
npm run preview
```

Build akan gagal kalau ada kesalahan TypeScript. Ini disengaja supaya kesalahan tipe tidak lolos ke produksi.

Hasil build ada di:

```text
apps/web/dist
```

Folder itu tidak di-commit karena sudah masuk `.gitignore`.

## Perubahan pertama yang aman

Coba ubah satu teks di `packages/content/src/site.ts`, misalnya `site.hero.cta.label`. Simpan, lalu lihat browser. Kalau teks berubah, artinya alur konten ke tampilan sudah kamu pahami.

Setelah itu coba ubah warna utama di `apps/web/src/styles/tokens.css` pada variabel `--blue`. Hampir seluruh halaman akan mengikuti karena semua area memakai token yang sama.

## Masalah umum

### `npm install` berhenti atau timeout

- Pastikan koneksi stabil.
- Hapus `node_modules` dan `package-lock.json` hanya jika pemasangan benar-benar rusak.
- Jalankan ulang `npm install`.
- Kalau memakai proxy kantor atau kampus, atur registry npm terlebih dahulu.

### Port 5173 sudah dipakai

Vite otomatis memilih port berikutnya. Kalau ingin port tertentu:

```bash
npm run dev -- --port 3000
```

### Halaman putih tanpa error di terminal

1. Buka console browser.
2. Pastikan kamu membuka alamat dari Vite, bukan file `index.html` langsung.
3. Jalankan `npm run typecheck` untuk melihat kesalahan tipe.
4. Pastikan `npm install` selesai tanpa error.

### Refresh di `/roadmap/uiux` menghasilkan 404

Itu perilaku server statis yang belum dikonfigurasi untuk SPA. Saat development Vite sudah menangani ini. Untuk produksi, lihat [09 — Deployment](09-deployment.md).

### Gambar tidak muncul

- Gambar yang dipakai di CSS berada di `apps/web/src/assets` dan diimpor lewat path relatif CSS.
- Gambar yang dipakai lewat `<img>` berada di `apps/web/public/assets` dan diakses dengan helper `asset()`.
- Jangan menulis `/assets/...` langsung di komponen karena akan bermasalah saat aplikasi dipasang di subfolder.

### Font terlihat berbeda

Google Fonts dimuat dari `apps/web/index.html`. Kalau jaringan memblokir `fonts.googleapis.com`, browser akan memakai font cadangan. Tampilan tetap bisa dipakai, tetapi ukuran teks bisa bergeser.

### TypeScript mengeluh soal impor tipe

Project memakai `verbatimModuleSyntax`. Kalau hanya mengimpor tipe, tulis:

```ts
import type { Roadmap } from "@ncode/content";
```

Bukan:

```ts
import { Roadmap } from "@ncode/content";
```

## Editor yang nyaman dipakai

Visual Studio Code dengan ekstensi TypeScript bawaan sudah cukup. Yang membantu:

- **ESLint** kalau nanti aturan lint ditambahkan,
- **Prettier** kalau tim sepakat memakai formatter,
- **Error Lens** untuk melihat kesalahan tipe langsung di baris kode.

Saat ini repo belum mengunci formatter agar anggota baru tidak terbebani konfigurasi tambahan. Ikuti gaya file di sekitarnya: dua spasi, tanda kutip ganda, dan tanpa komentar.

## Langkah berikutnya

- Pahami isi folder: [04 — Struktur folder](04-struktur-folder.md)
- Pahami alur React: [05 — Alur aplikasi](05-alur-aplikasi.md)
- Mulai berkontribusi: [08 — Kontribusi](08-kontribusi.md)
