# 04 — Struktur folder

## Gambaran lengkap

```text
.
├─ apps/
│  └─ web/
│     ├─ public/
│     │  ├─ assets/
│     │  │  ├─ roadmap/            ikon tahap tiap roadmap
│     │  │  ├─ icon-belajar.svg
│     │  │  ├─ icon-kolaborasi.svg
│     │  │  ├─ icon-berkembang.svg
│     │  │  ├─ roadmap-uiux.png
│     │  │  ├─ roadmap-web.png
│     │  │  ├─ roadmap-android.png
│     │  │  ├─ roadmap-android-learn.png
│     │  │  └─ roadmap-learn.png
│     │  ├─ favicon.svg
│     │  └─ _redirects
│     ├─ src/
│     │  ├─ assets/                gambar yang dipakai CSS
│     │  │  ├─ hero-bg.png
│     │  │  └─ about-art.png
│     │  ├─ components/
│     │  │  ├─ home/               bagian-bagian landing page
│     │  │  │  ├─ About.tsx
│     │  │  │  ├─ Blog.tsx
│     │  │  │  ├─ Contact.tsx
│     │  │  │  ├─ Discover.tsx
│     │  │  │  ├─ DiscoverCard.tsx
│     │  │  │  ├─ Hero.tsx
│     │  │  │  └─ Services.tsx
│     │  │  ├─ layout/
│     │  │  │  ├─ SiteFooter.tsx
│     │  │  │  └─ SiteHeader.tsx
│     │  │  └─ ScrollManager.tsx
│     │  ├─ hooks/
│     │  │  ├─ useActiveSection.ts
│     │  │  ├─ useCarousel.ts
│     │  │  └─ usePageMeta.ts
│     │  ├─ lib/
│     │  │  └─ asset.ts
│     │  ├─ pages/
│     │  │  ├─ HomePage.tsx
│     │  │  ├─ NotFoundPage.tsx
│     │  │  └─ RoadmapPage.tsx
│     │  ├─ styles/
│     │  │  ├─ header.css
│     │  │  ├─ home.css
│     │  │  ├─ roadmap.css
│     │  │  └─ tokens.css
│     │  ├─ App.tsx
│     │  └─ main.tsx
│     ├─ index.html
│     ├─ package.json
│     ├─ tsconfig.json
│     └─ vite.config.ts
├─ packages/
│  ├─ content/
│  │  ├─ src/
│  │  │  ├─ index.ts
│  │  │  ├─ roadmaps.ts
│  │  │  ├─ site.ts
│  │  │  └─ types.ts
│  │  ├─ package.json
│  │  └─ tsconfig.json
│  └─ ui/
│     ├─ src/
│     │  ├─ ArrowIcon.tsx
│     │  ├─ Eyebrow.tsx
│     │  ├─ IconSlot.tsx
│     │  ├─ LineBreaks.tsx
│     │  ├─ SectionTitle.tsx
│     │  ├─ cx.ts
│     │  └─ index.ts
│     ├─ package.json
│     └─ tsconfig.json
├─ docs/
├─ assets/
│  └─ arsip/
├─ package.json
├─ tsconfig.base.json
├─ .editorconfig
├─ .gitignore
└─ README.md
```

## Tanggung jawab file utama

| File | Tanggung jawab |
| --- | --- |
| `apps/web/src/main.tsx` | Titik masuk React, memasang aplikasi ke `#root`, memuat CSS global |
| `apps/web/src/App.tsx` | Daftar route dan pengelola scroll |
| `apps/web/src/pages/HomePage.tsx` | Merangkai seluruh bagian landing page |
| `apps/web/src/pages/RoadmapPage.tsx` | Menampilkan satu roadmap berdasarkan parameter URL |
| `apps/web/src/pages/NotFoundPage.tsx` | Halaman 404 |
| `apps/web/src/components/layout/SiteHeader.tsx` | Navigasi utama dan penanda bagian aktif |
| `apps/web/src/components/layout/SiteFooter.tsx` | Footer untuk landing page dan roadmap |
| `apps/web/src/components/home/Discover.tsx` | Kontrol carousel dan daftar kartu |
| `apps/web/src/components/home/DiscoverCard.tsx` | Tampilan satu kartu carousel |
| `apps/web/src/hooks/useCarousel.ts` | Logika geser, fokus kartu, dan fade tepi |
| `apps/web/src/hooks/useActiveSection.ts` | Menentukan menu yang aktif saat halaman digulir |
| `apps/web/src/hooks/usePageMeta.ts` | Mengubah judul tab dan meta description |
| `apps/web/src/lib/asset.ts` | Menyusun path aset publik yang aman terhadap `base` Vite |
| `packages/content/src/site.ts` | Seluruh teks landing page |
| `packages/content/src/roadmaps.ts` | Data tiga roadmap |
| `packages/content/src/types.ts` | Bentuk data yang harus diikuti konten |
| `packages/ui/src/index.ts` | Daftar komponen yang diekspor paket UI |

## Mau menambah sesuatu? Taruh di sini

| Kebutuhan | Tempat yang benar |
| --- | --- |
| Mengubah teks landing page | `packages/content/src/site.ts` |
| Menambah tahap roadmap | `packages/content/src/roadmaps.ts` |
| Menambah roadmap baru | `packages/content/src/roadmaps.ts`, ikon di `public/assets/roadmap`, lalu pastikan slug unik |
| Menambah komponen khusus satu halaman | `apps/web/src/components/home` |
| Menambah komponen yang dipakai banyak tempat | `packages/ui/src`, lalu ekspor di `index.ts` |
| Menambah hook | `apps/web/src/hooks` |
| Mengubah warna, font, radius | `apps/web/src/styles/tokens.css` |
| Mengubah tampilan landing page | `apps/web/src/styles/home.css` |
| Mengubah tampilan roadmap | `apps/web/src/styles/roadmap.css` |
| Mengubah header | `apps/web/src/styles/header.css` |
| Menambah gambar latar yang diatur CSS | `apps/web/src/assets`, lalu rujuk dari CSS |
| Menambah ikon atau gambar yang dipakai `<img>` | `apps/web/public/assets`, lalu pakai `asset()` |
| Menyimpan aset desain yang tidak dipakai | `assets/arsip` |
| Menulis panduan | `docs` |

## Konvensi penamaan

| Jenis | Gaya | Contoh |
| --- | --- | --- |
| Komponen React | PascalCase | `DiscoverCard.tsx` |
| Hook | camelCase diawali `use` | `useCarousel.ts` |
| Fungsi bantu | camelCase | `asset.ts`, `cx.ts` |
| File CSS | kebab-case | `home.css` |
| Kelas CSS | BEM sederhana | `.card__title`, `.rm-step__icon` |
| Data konstanta | camelCase | `site`, `roadmaps` |
| Tipe dan interface | PascalCase | `Roadmap`, `SiteContent` |

## Kenapa tidak ada folder `utils` besar

Folder `utils` sering menjadi tempat sampah. Di project ini, fungsi bantu diletakkan dekat pemakainya:

- `cx` ada di paket UI karena hanya dipakai komponen UI,
- `asset` ada di `apps/web/src/lib` karena bergantung pada lingkungan Vite,
- logika carousel ada di hook karena punya state dan efek.

Kalau nanti ada fungsi murni yang dipakai banyak tempat, baru buat paket atau folder baru dengan alasan yang jelas.

## Menjaga struktur tetap sehat

- Jangan mengimpor file dari dalam paket lain lewat path relatif seperti `../../packages/content/src/site`.
- Jangan menaruh teks panjang di komponen.
- Jangan menaruh logika data di paket UI.
- Jangan membuat file baru di root kalau tempatnya sudah jelas.
- Kalau ragu, cek dokumen ini atau tanya di diskusi tim sebelum menambah folder baru.
