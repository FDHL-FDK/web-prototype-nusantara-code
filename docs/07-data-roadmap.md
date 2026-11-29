# 07 — Data roadmap

## Di mana data disimpan

Semua konten berada di `packages/content/src`:

| File | Isi |
| --- | --- |
| `site.ts` | Teks landing page: hero, carousel, tentang, layanan, blog, kontak, footer |
| `roadmaps.ts` | Tiga roadmap beserta tahap dan kartu samping |
| `types.ts` | Bentuk data yang harus diikuti |
| `index.ts` | Daftar ekspor paket |

Paket ini tidak mengenal React. Isinya murni objek dan tipe.

## Skema roadmap

Setiap roadmap mengikuti bentuk berikut:

```ts
interface Roadmap {
  slug: string;
  label: string;
  title: string;
  subtitle: string;
  steps: RoadmapStep[];
  cards: [RoadmapCard, RoadmapCard];
}
```

| Field | Arti |
| --- | --- |
| `slug` | Bagian URL, misalnya `web-development` |
| `label` | Nama pendek untuk navigasi antar roadmap |
| `title` | Judul besar di hero |
| `subtitle` | Kalimat pendukung di bawah judul |
| `steps` | Daftar tahap belajar |
| `cards` | Dua kartu di sidebar |

Satu tahap:

```ts
interface RoadmapStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}
```

`number` ditulis lengkap, misalnya `"TAHAP 01"`, karena tampilan memakainya apa adanya. `icon` adalah path relatif terhadap folder `public/assets`, misalnya `"roadmap/step-web-01.svg"`.

Satu kartu samping:

```ts
interface RoadmapCard {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  tone: "light" | "blue";
}
```

`tone` menentukan gaya kartu. `light` memakai latar putih, `blue` memakai latar biru.

## Menambah satu tahap

Buka `packages/content/src/roadmaps.ts`, cari roadmap yang dituju, lalu tambahkan objek baru di akhir array `steps`:

```ts
{
  number: "TAHAP 07",
  title: "Deployment",
  description: "Mempelajari cara mengunggah website dan mengatur domain.",
  icon: "roadmap/step-web-07.svg",
}
```

Langkah berikutnya:

1. Siapkan ikon SVG di `apps/web/public/assets/roadmap/step-web-07.svg`.
2. Simpan file.
3. Pastikan halaman roadmap masih tampil dan ikon muncul.
4. Jalankan `npm run check`.

Tidak perlu mengubah komponen. Halaman roadmap merender semua isi array `steps`.

## Menambah roadmap baru

Misalnya ingin menambah “Data Science”.

### 1. Tambahkan data

Di `packages/content/src/roadmaps.ts`:

```ts
{
  slug: "data-science",
  label: "Data Science",
  title: "Data Science",
  subtitle: "Belajar mengolah data menjadi keputusan yang berguna.",
  steps: [
    {
      number: "TAHAP 01",
      title: "Dasar Python",
      description: "Mempelajari sintaks Python, struktur data, dan penulisan fungsi.",
      icon: "roadmap/step-data-01.svg",
    },
  ],
  cards: [
    {
      title: "Apa itu Roadmap Data Science?",
      text: "Panduan bertahap untuk memahami alur kerja data.",
      image: "roadmap-data.png",
      imageAlt: "Ilustrasi roadmap data science",
      tone: "light",
    },
    {
      title: "Latihan dengan Data Nyata",
      text: "Gunakan dataset kecil agar konsep cepat melekat.",
      image: "roadmap-learn.png",
      imageAlt: "Ilustrasi belajar data science",
      tone: "blue",
    },
  ],
}
```

### 2. Tambahkan aset

- Ikon tahap: `apps/web/public/assets/roadmap/step-data-01.svg`
- Gambar kartu: `apps/web/public/assets/roadmap-data.png`

Gunakan nama file kebab-case dan huruf kecil.

### 3. Periksa rute

Rute `/roadmap/:slug` otomatis menangani slug baru. Tidak ada route tambahan yang perlu ditulis.

### 4. Periksa navigasi

Navigasi antar roadmap di bagian bawah halaman dibuat dari array `roadmaps`, jadi roadmap baru langsung muncul.

### 5. Perbarui dokumentasi

Kalau roadmap baru mengubah cerita komunitas, tambahkan juga kartu atau tautan di landing page melalui `site.ts`.

### 6. Jalankan pemeriksaan

```bash
npm run check
```

Buka `/roadmap/data-science` dan cek:

- judul dan subjudul benar,
- semua tahap muncul,
- ikon tampil,
- dua kartu samping tampil,
- navigasi antar roadmap menandai halaman aktif,
- tampilan aman di layar kecil.

## Menambah konten landing page

Semua teks landing page ada di `site.ts`. Beberapa aturan penting:

### Baris baru memakai array

Judul dan deskripsi yang di desain terdiri dari beberapa baris disimpan sebagai array:

```ts
title: ["Ruang belajar", "teknologi untuk Indonesia."]
```

Komponen `LineBreaks` yang mengubahnya menjadi `<br />`.

### Deskripsi kartu juga array

```ts
description: [
  "From your first line to your next big idea.",
  "Explore, experiment, and grow together.",
]
```

### Jangan menulis JSX di paket konten

Paket konten tidak boleh berisi `<strong>`, `<a>`, atau komponen React. Simpan teks biasa. Kalau butuh penekanan khusus, buat field baru dan render di komponen.

### Jaga bentuk data

TypeScript akan menolak data yang kehilangan field wajib. Manfaatkan itu: jangan memakai `as any` untuk memaksa data masuk.

## Menambah kartu carousel

Kartu carousel memakai diskriminator `preview.kind`:

| `kind` | Tampilan |
| --- | --- |
| `snippet` | Kotak kode berisi langkah bernomor |
| `board` | Papan proyek dengan tiga milestone |
| `statement` | Kartu biru dengan kalimat besar |

Contoh kartu tipe `statement`:

```ts
{
  id: "community",
  eyebrow: "03 / COMMUNITY",
  title: "Find your people.",
  description: ["Connect with curious minds.", "Learn, share, and build as a community."],
  linkLabel: "Read the community note",
  href: "/roadmap/android-development",
  preview: {
    kind: "statement",
    label: "GOOD IDEAS GET BETTER",
    title: ["Better,", "together."],
  },
}
```

`id` harus unik karena dipakai sebagai `key` React.

## Konvensi penulisan konten

- Gunakan bahasa yang konsisten dengan halaman lain: judul pendek, deskripsi satu sampai dua kalimat.
- Hindari singkatan yang hanya dipahami internal.
- Tulis nama teknologi dengan ejaan resmi: JavaScript, GitHub, Figma, Kotlin.
- Untuk teks Indonesia, pakai huruf kapital di awal kalimat dan tanda baca yang benar.
- Jangan menambahkan emoji kecuali desain memang memintanya.

## Checklist perubahan konten

- [ ] Data berada di `packages/content`, bukan di komponen.
- [ ] `slug` unik dan memakai huruf kecil dengan tanda hubung.
- [ ] Semua field wajib terisi.
- [ ] Path aset benar dan file benar-benar ada.
- [ ] Teks sudah dibaca ulang, tidak ada salah ketik.
- [ ] `npm run check` lolos.
- [ ] Halaman dicek di desktop dan mobile.
