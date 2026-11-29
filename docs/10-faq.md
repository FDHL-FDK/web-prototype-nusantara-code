# 10 — FAQ

### Kenapa tidak ada komentar di kode?

Karena komentar cepat basi. Kode berubah, komentar tertinggal, lalu menyesatkan. Di project ini penjelasan dipindahkan ke:

- nama variabel dan fungsi yang jelas,
- dokumentasi di `docs/`,
- deskripsi pull request.

Kalau kamu merasa butuh komentar untuk menjelaskan satu blok, itu tanda blok tersebut perlu dipecah atau diberi nama yang lebih baik.

### Di mana saya mengubah teks website?

Semua teks landing page ada di `packages/content/src/site.ts`. Teks roadmap ada di `packages/content/src/roadmaps.ts`.

Jangan mencari teks di komponen. Komponen hanya merender data.

### Kenapa ada dua folder paket, bukan satu?

Karena keduanya punya tanggung jawab berbeda:

- `packages/content` menyimpan data dan tipe, tanpa React,
- `packages/ui` menyimpan komponen kecil tanpa data.

Pemisahan ini membuat aturan dependensi jelas dan mencegah komponen UI mengambil data sendiri.

### Apakah boleh memakai JavaScript biasa tanpa TypeScript?

Boleh secara teknis, tetapi repo ini sengaja memakai TypeScript. Alasannya:

- bentuk data roadmap bisa diperiksa otomatis,
- kesalahan nama field ketahuan sebelum dibuka di browser,
- anggota baru bisa membaca tipe sebagai dokumentasi.

### Kenapa memakai `BrowserRouter`, bukan `HashRouter`?

`BrowserRouter` menghasilkan URL yang bersih seperti `/roadmap/uiux`. Konsekuensinya, hosting harus mendukung SPA fallback. Kalau hosting tidak bisa, `HashRouter` bisa menjadi pilihan, tetapi URL menjadi `/#/roadmap/uiux`.

### Kenapa gambar ada di dua tempat?

- `src/assets` untuk gambar yang dirujuk CSS. Vite memprosesnya dan menambahkan hash.
- `public/assets` untuk gambar yang dirujuk komponen lewat `asset()`. Namanya tetap dan mudah diganti.

### Kenapa memakai `asset()`?

Karena path `/assets/...` tidak selalu benar. Kalau situs dipasang di subfolder, path absolut akan menunjuk ke tempat yang salah. `asset()` memakai `BASE_URL` dari Vite.

### Kenapa tidak ada ESLint dan Prettier?

Supaya anggota baru tidak berhenti di konfigurasi sebelum menulis kode. Standar saat ini dijaga lewat:

- `tsc` dengan mode strict,
- review pull request,
- kebiasaan mengikuti gaya file di sekitarnya.

Kalau tim sudah siap, ESLint dan Prettier bisa ditambahkan sebagai pekerjaan terpisah.

### Kenapa `npm run build` gagal padahal `npm run dev` jalan?

Vite dev server tidak melakukan typecheck penuh. `npm run build` menjalankan `tsc --noEmit` lebih dulu. Jalankan:

```bash
npm run typecheck
```

Baca error pertama, perbaiki, lalu ulangi. Error berikutnya sering hilang setelah error pertama diperbaiki.

### Kenapa halaman roadmap 404 saat refresh?

Server statis mencoba mencari file `/roadmap/uiux` yang memang tidak ada. Solusinya SPA fallback ke `index.html`. Lihat [09 — Deployment](09-deployment.md).

### Bagaimana menambah dependensi?

Untuk aplikasi:

```bash
npm install nama-paket -w @ncode/web
```

Untuk paket konten:

```bash
npm install nama-paket -w @ncode/content
```

Jangan menjalankan `npm install` di dalam folder workspace tanpa `-w`, karena bisa membuat lockfile terpisah.

### Apakah boleh memakai library komponen seperti shadcn atau MUI?

Boleh, tetapi harus ada alasan kuat. Website ini punya bahasa visual sendiri dan CSS-nya sudah kecil. Menambahkan library besar bisa membuat gaya bertabrakan. Diskusikan dulu di issue.

### Bagaimana kalau gambar terlalu besar?

Kompres dulu sebelum commit. Untuk gambar latar, format WebP atau AVIF lebih ringan. Jangan menaruh file beberapa megabyte hanya untuk satu kartu kecil.

### Kenapa React 19?

Karena React 19 adalah versi stabil saat migrasi dilakukan, dan ekosistem Vite serta React Router sudah mendukungnya. Selama tidak ada kebutuhan mendesak, jangan mengganti versi utama tanpa diskusi.

### Saya pemula, mulai dari mana?

1. Jalankan project.
2. Ubah satu teks di `site.ts`.
3. Ubah satu warna di `tokens.css`.
4. Baca [12 — Rencana belajar](12-rencana-belajar.md).
5. Ambil satu tugas kecil dan minta review.

### Bagaimana cara bertanya yang baik?

Sertakan:

- yang kamu coba lakukan,
- perintah yang dijalankan,
- pesan error lengkap,
- langkah yang sudah dicoba.

Screenshot membantu untuk masalah tampilan. Untuk masalah kode, tempel teks error, bukan foto layar.
