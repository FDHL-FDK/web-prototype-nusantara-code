# 09 — Deployment

## Yang di-deploy

Yang di-deploy hanya hasil build aplikasi web:

```text
apps/web/dist
```

Paket `@ncode/content` dan `@ncode/ui` tidak di-deploy terpisah. Keduanya sudah ikut dibundel ke dalam build.

## Membuat build

Dari root repo:

```bash
npm install
npm run check
```

`npm run check` menjalankan typecheck lalu build. Kalau berhasil, folder `apps/web/dist` berisi:

- `index.html`,
- file JavaScript dan CSS dengan hash,
- folder `assets` berisi gambar dan ikon,
- `favicon.svg`,
- `_redirects`.

## Kebutuhan server

Karena memakai `BrowserRouter`, server harus mengarahkan semua URL yang tidak menemukan file ke `index.html`. Tanpa aturan ini, membuka `/roadmap/uiux` secara langsung atau me-refresh halaman akan menghasilkan 404.

Aturan umum:

```text
/roadmap/uiux  ->  index.html
/roadmap/web-development  ->  index.html
/file-yang-ada.js  ->  file asli
```

## Netlify

Pengaturan:

| Pengaturan | Nilai |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `apps/web/dist` |
| Node version | 20 |

File `apps/web/public/_redirects` sudah berisi:

```text
/* /index.html 200
```

File itu ikut tersalin ke `dist` saat build, jadi Netlify otomatis menangani refresh halaman.

## Vercel

Pengaturan:

| Pengaturan | Nilai |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `apps/web/dist` |
| Install command | `npm install` |

Tambahkan rewrite agar rute React tidak 404:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Letakkan konfigurasi itu di `vercel.json` pada root repo kalau memakai Vercel.

## Cloudflare Pages

| Pengaturan | Nilai |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `apps/web/dist` |
| Node version | 20 |

Cloudflare Pages membaca `_redirects` yang sudah ada di folder publik. Pastikan file itu ikut ter-build.

## GitHub Pages

GitHub Pages menyajikan situs dari subfolder, misalnya:

```text
https://nama-akun.github.io/nusantara-code/
```

Karena itu `base` Vite harus disesuaikan. Ubah `apps/web/vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/nusantara-code/",
  plugins: [react()],
});
```

Lalu build dan unggah isi `apps/web/dist` ke branch `gh-pages`.

Untuk refresh rute, GitHub Pages tidak punya aturan rewrite. Solusi yang umum:

1. Salin `index.html` menjadi `404.html` di folder hasil build.
2. Atau gunakan layanan yang mendukung SPA fallback.

Kalau memakai GitHub Actions, langkah penyalinan bisa dilakukan setelah build:

```bash
cp apps/web/dist/index.html apps/web/dist/404.html
```

Di Windows PowerShell:

```powershell
Copy-Item apps/web/dist/index.html apps/web/dist/404.html
```

## Base path dan aset

Helper `asset()` memakai `import.meta.env.BASE_URL`. Jadi kalau `base` diubah, path ikon dan gambar di `public` otomatis mengikuti.

Gambar yang dirujuk dari CSS juga diproses Vite dan mengikuti `base`.

Yang tidak otomatis mengikuti:

- tautan manual yang diawali `/`,
- favicon yang ditulis absolut di `index.html`,
- URL kanonis atau metadata lain yang ditulis tangan.

Periksa semuanya kalau memasang aplikasi di subfolder.

## Checklist rilis

- [ ] `npm run check` lolos di branch yang akan dirilis.
- [ ] Semua rute utama dibuka langsung, bukan hanya lewat navigasi.
- [ ] Refresh di `/roadmap/uiux` tidak 404.
- [ ] Gambar dan ikon tampil.
- [ ] Font termuat atau fallback tetap rapi.
- [ ] Tampilan dicek di desktop dan mobile.
- [ ] Judul tab dan meta description benar.
- [ ] Tidak ada tautan yang mengarah ke halaman kosong.
- [ ] `_redirects` ikut ter-deploy.
- [ ] Base path sesuai lokasi hosting.

## Setelah rilis

- Buka situs dari perangkat berbeda.
- Coba bagikan satu tautan roadmap ke orang lain.
- Catat masalah yang ditemukan ke issue, jangan langsung menambal di produksi tanpa review.
- Simpan catatan rilis singkat: tanggal, perubahan utama, dan siapa yang merilis.
