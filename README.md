# Nusantara Code

Website komunitas **Nusantara Code** — tempat orang bertemu ide, belajar teknologi, membangun proyek kecil, lalu membagikannya. Repo ini sekarang berbentuk **monorepo React** supaya materi belajar, komponen, dan halaman bisa tumbuh bersama tanpa saling mengganggu.

Project ini juga dipakai sebagai bahan belajar komunitas: struktur foldernya sengaja dibuat mirip project tim, lengkap dengan paket bersama, alur kontribusi, dan dokumentasi.

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Build tool | Vite 6 |
| UI | React 19 + TypeScript |
| Routing | React Router 7 |
| Workspace | npm workspaces |
| Styling | CSS modular per area, design token di `tokens.css` |
| Data konten | Paket `@ncode/content` |

## Mulai cepat

Prasyarat: **Node.js 20+** dan **npm 10+**.

```bash
git clone <url-repo>
cd "nusantara-code(ncode)"
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Perintah penting

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan aplikasi di mode development |
| `npm run build` | Typecheck lalu membuat build produksi di `apps/web/dist` |
| `npm run preview` | Melihat hasil build secara lokal |
| `npm run typecheck` | Memeriksa TypeScript tanpa membuat build |
| `npm run check` | Typecheck + build, dipakai sebelum membuat pull request |

## Struktur singkat

```text
.
├─ apps/
│  └─ web/                 Aplikasi React yang dilihat pengunjung
├─ packages/
│  ├─ content/             Semua teks, data roadmap, dan tipe konten
│  └─ ui/                  Komponen kecil yang dipakai ulang
├─ docs/                   Dokumentasi project
├─ assets/arsip/           Aset desain lama yang tidak dipakai aplikasi
├─ package.json            Daftar workspace dan perintah utama
└─ tsconfig.base.json      Konfigurasi TypeScript bersama
```

Penjelasan lengkap ada di [docs/04-struktur-folder.md](docs/04-struktur-folder.md).

## Halaman dan rute

| Rute | Halaman |
| --- | --- |
| `/` | Landing page: hero, carousel, tentang, roadmap, blog, kontak |
| `/roadmap/uiux` | Roadmap UI/UX Design |
| `/roadmap/web-development` | Roadmap Web Development |
| `/roadmap/android-development` | Roadmap Android Development |
| `*` | Halaman 404 |

## Dokumentasi

Mulai dari [docs/README.md](docs/README.md). Isinya:

| Dokumen | Untuk siapa |
| --- | --- |
| [01 — Pengenalan](docs/01-pengenalan.md) | Semua anggota baru |
| [02 — Arsitektur monorepo](docs/02-arsitektur-monorepo.md) | Yang ingin paham kenapa strukturnya begini |
| [03 — Memulai](docs/03-memulai.md) | Yang baru pertama kali menjalankan project |
| [04 — Struktur folder](docs/04-struktur-folder.md) | Yang mau menambah file |
| [05 — Alur aplikasi](docs/05-alur-aplikasi.md) | Yang mau memahami React dan routing |
| [06 — Desain dan CSS](docs/06-desain-dan-css.md) | Yang mengerjakan tampilan |
| [07 — Data roadmap](docs/07-data-roadmap.md) | Yang menambah materi atau roadmap |
| [08 — Kontribusi](docs/08-kontribusi.md) | Semua kontributor |
| [09 — Deployment](docs/09-deployment.md) | Yang merilis website |
| [10 — FAQ](docs/10-faq.md) | Yang menemukan masalah |
| [11 — Glosarium](docs/11-glosarium.md) | Yang baru belajar istilah teknis |
| [12 — Rencana belajar](docs/12-rencana-belajar.md) | Anggota komunitas yang ingin latihan terarah |

## Aturan kerja singkat

1. **Semua teks konten ada di `packages/content`.** Jangan menempel teks panjang langsung di komponen.
2. **Komponen kecil yang bisa dipakai ulang ada di `packages/ui`.**
3. **Halaman, hook, dan styling ada di `apps/web`.**
4. **Tidak menulis komentar di kode.** Penjelasan masuk ke `docs/` atau ke nama variabel yang jelas.
5. **Selalu jalankan `npm run check` sebelum membuat pull request.**

Alur kontribusi lengkap ada di [docs/08-kontribusi.md](docs/08-kontribusi.md).

## Aset

- Aset yang dipakai aplikasi ada di `apps/web/src/assets` dan `apps/web/public/assets`.
- Aset desain lama yang tidak lagi dipakai ada di `assets/arsip`.
- Catatan sumber desain ada di [docs/design/sumber-desain.md](docs/design/sumber-desain.md).

## Riwayat migrasi

Versi sebelumnya berupa HTML, CSS, dan JavaScript statis. Kode lamanya tetap tersimpan di riwayat Git (commit terakhir sebelum migrasi: `e5e991d`). Versi React ini menjadi sumber utama pengembangan berikutnya.
