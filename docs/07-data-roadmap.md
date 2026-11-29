# 07: Data Konten, Blog, Kontak, dan Roadmap

## Di mana semua data disimpan?

Semua konten dan teks disimpan di `packages/content/src`:

| File | Isinya |
| --- | --- |
| `site.ts` | Teks landing page: hero, carousel, tentang, layanan, header blog, kontak, footer |
| `articles.ts` | Daftar catatan/artikel komunitas untuk kartu blog dan rute `/blog/:slug` |
| `roadmaps.ts` | Data tiga roadmap belajar beserta tahapan dan kartu samping |
| `types.ts` | Tipe TypeScript agar bentuk data selalu konsisten |
| `index.ts` | Daftar ekspor paket `@ncode/content` |

Paket ini bebas dari React dan murni menyimpan data serta tipe.

## Mengisi tautan kontak komunitas (penting untuk admin/pengelola)

Bagian **Kontak** di landing page memakai field `channelUrl` di `packages/content/src/site.ts`:

```ts
contact: {
  eyebrow: "TERHUBUNG / KONTAK",
  title: ["Punya ide atau pertanyaan", "untuk komunitas?"],
  description: [
    "Pilih topik yang paling dekat dengan minatmu,",
    "lalu siapkan pesan singkat untuk diskusi bareng.",
  ],
  question: "Topik apa yang ingin kamu bahas?",
  topics: ["Website", "UI/UX Design", "Aplikasi Android", "Kontribusi Repo"],
  channelUrl: "",
  channelLabel: "Buka kanal komunitas",
  copyButtonLabel: "Salin ringkasan topik",
  pendingLabel: "Tautan kanal langsung komunitas segera ditambahkan.",
  note: "Klik salah satu topik di atas, lalu salin draf pesan untuk dikirim saat menghubungi pengurus komunitas.",
}
```

- **Saat `channelUrl` masih kosong (`""`):** pengunjung bisa memilih topik lalu menyalin draf pesan yang siap ditempel ke admin/pengurus, dan di layar tampil keterangan jujur bahwa tautan langsung segera ditambahkan.
- **Kalau tautan Discord, grup WhatsApp, GitHub Discussions, atau Google Form sudah siap:** cukup isi `channelUrl` di `packages/content/src/site.ts` (contoh: `channelUrl: "https://discord.gg/kode-undangan"`). Tombol kontak di `Contact.tsx` otomatis berubah menjadi tautan menuju kanal tersebut tanpa perlu menyentuh komponen React.
- Jika nantinya kanal kontak diganti form backend lewat CMS/Cloudflare Workers, komponen `Contact.tsx` bisa langsung mengirim request ke endpoint Worker di repo yang sama.

## Menambah atau mengedit catatan blog

Buka `packages/content/src/articles.ts`. Setiap artikel mengikuti tipe `BlogPost`:

```ts
interface BlogPost {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
  readTime: string;
  featured?: boolean;
  sections: {
    heading: string;
    body: string[];
  }[];
}
```

Cukup tambahkan item baru ke array `articles` dengan `slug` unik (huruf kecil + tanda hubung). Halaman `/blog/:slug` dan navigasi antar artikel akan langsung terbarui otomatis.

## Skema roadmap

Setiap roadmap di `packages/content/src/roadmaps.ts` memakai bentuk berikut:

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

| Field | Kegunaan |
| --- | --- |
| `slug` | Potongan URL, misalnya `web-development` |
| `label` | Label tombol pindah roadmap di bagian bawah halaman |
| `title` | Judul utama di hero halaman roadmap |
| `subtitle` | Kalimat pengantar di bawah judul |
| `steps` | Daftar tahap belajar |
| `cards` | Dua kartu penjelas di sidebar |

## Menambah tahap atau roadmap baru

1. Tambahkan objek tahap di `steps` pada `packages/content/src/roadmaps.ts`, atau buat objek roadmap baru di array `roadmaps`.
2. Letakkan ikon tahap di `apps/web/public/assets/roadmap/` dengan penamaan huruf kecil dan tanda hubung (`step-nama-01.svg`).
3. Jalankan `npm run check` lalu buka `/roadmap/<slug>` di `npm run dev` untuk memeriksa tampilan desktop maupun mobile.

## Aturan penulisan konten

- Simpan semua teks di `packages/content`, jangan menaruh JSX di paket konten.
- Untuk teks beberapa baris, simpan sebagai array string agar komponen `LineBreaks` yang memisahkannya dengan `<br />`.
- Pastikan `slug` dan `id` selalu unik karena dipakai sebagai URL dan React `key`.
- Hindari pemakaian `as any` supaya TypeScript tetap bisa menangkap field yang kurang.
