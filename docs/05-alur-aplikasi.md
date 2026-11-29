# 05 — Alur aplikasi

## Dari HTML ke React

Urutan saat aplikasi dibuka:

```text
index.html
  -> memuat /src/main.tsx
    -> memuat CSS global
    -> memasang <App /> ke elemen #root
      -> App menyiapkan BrowserRouter
        -> Routes memilih halaman sesuai URL
```

`apps/web/index.html` hanya berisi satu elemen:

```html
<div id="root"></div>
```

Sisanya dibangun oleh React.

## Peta route

| URL | Komponen halaman | Isi |
| --- | --- | --- |
| `/` | `HomePage` | Landing page lengkap |
| `/roadmap/:slug` | `RoadmapPage` | Roadmap sesuai `slug` |
| `*` | `NotFoundPage` | Halaman 404 |

`slug` yang valid berasal dari data:

```text
uiux
web-development
android-development
```

Kalau slug tidak ditemukan, `RoadmapPage` menampilkan `NotFoundPage`. Jadi URL salah tidak menghasilkan layar kosong.

## Pohon komponen landing page

```text
HomePage
├─ Hero
│  ├─ SiteHeader
│  └─ CTA
├─ Discover
│  ├─ DiscoverCard
│  ├─ DiscoverCard
│  └─ DiscoverCard
├─ About
├─ Services
├─ Blog
├─ Contact
└─ SiteFooter
```

Setiap bagian mengambil datanya sendiri dari `@ncode/content`. `HomePage` tidak mengoper data besar ke anak-anaknya karena datanya memang global untuk halaman ini.

## Pohon komponen roadmap

```text
RoadmapPage
├─ rm-hero
│  └─ SiteHeader
├─ rm-body
│  ├─ daftar tahap
│  └─ kartu samping
├─ navigasi antar roadmap
└─ SiteFooter
```

`RoadmapPage` mencari data berdasarkan `slug`:

```ts
const { slug } = useParams();
const roadmap = findRoadmap(slug);
```

Kalau hasilnya `undefined`, halaman 404 ditampilkan.

## Navigasi dan perilaku scroll

Landing page memakai anchor ke bagian:

```text
#home
#about
#roadmap
#contact
```

Di React Router, tautan ditulis sebagai:

```tsx
<Link to={isRoadmap ? `/#${item.id}` : `#${item.id}`}>
```

- Saat berada di landing page, `#about` hanya mengubah hash dan menggulir ke bagian tersebut.
- Saat berada di halaman roadmap, `/#about` berpindah ke landing page lalu menggulir ke bagian `about`.

Yang mengatur scroll adalah `ScrollManager`. Komponen ini memantau `pathname` dan `hash`:

1. Kalau tidak ada hash, halaman kembali ke atas.
2. Kalau ada hash, elemen dengan `id` tersebut dicari setelah render, lalu digulir dengan halus.

## Menu aktif saat digulir

`useActiveSection` memasang `IntersectionObserver` pada bagian-bagian utama. Ketika sebuah bagian melewati area tengah layar, hook mengembalikan `id` bagian itu, lalu `SiteHeader` memberi garis bawah pada menu yang sesuai.

Di halaman roadmap, menu “Roadmap” diberi `aria-current="page"` karena halaman itu memang bagian dari roadmap.

## State yang dipakai

| State | Lokasi | Kenapa di situ |
| --- | --- | --- |
| Indeks kartu carousel | `useCarousel` | Hanya dibutuhkan oleh carousel |
| Fade kiri dan kanan | `useCarousel` | Diturunkan dari posisi scroll |
| Bagian yang aktif | `useActiveSection` | Hanya dibutuhkan header |
| Topik kontak yang dipilih | `Contact` | Hanya dipakai satu komponen |
| Tidak ada state global | — | Belum ada kebutuhan |

Project ini belum memakai Redux, Zustand, atau Context. Menambahkan state global sekarang hanya akan menambah kerumitan tanpa manfaat.

## Cara kerja carousel

`useCarousel` menyimpan referensi ke elemen track dan menghitung posisi tengah setiap kartu:

```text
posisi kartu = offset kartu + setengah lebar kartu - setengah lebar track
```

Nilai itu dijepit antara `0` dan batas scroll maksimum. Hasilnya, kartu selalu berhenti di tengah tanpa melewati tepi.

Fitur yang ditangani hook:

- tombol sebelumnya dan berikutnya, termasuk kembali ke awal setelah kartu terakhir,
- klik titik indikator,
- panah kiri dan kanan saat track mendapat fokus,
- sinkronisasi indikator setelah pengguna menggeser manual,
- fade hanya di sisi yang masih punya kartu terpotong,
- perhitungan ulang saat jendela diubah ukurannya.

## Meta halaman

`usePageMeta` mengubah `document.title` dan meta description. Landing page memakai data dari `site`. Halaman roadmap memakai judul roadmap. Halaman 404 memakai judul khusus.

Ini penting untuk tab browser, riwayat, dan saat tautan dibagikan.

## Menambah halaman baru

1. Buat komponen di `apps/web/src/pages`, misalnya `CommunityPage.tsx`.
2. Tambahkan route di `App.tsx`.
3. Tambahkan teksnya ke paket konten kalau isinya konten, bukan markup.
4. Tambahkan CSS di file yang sesuai, bukan di dalam komponen.
5. Tambahkan tautan navigasi kalau halaman itu perlu ditemukan pengunjung.

## Kesalahan umum di React

| Kesalahan | Akibat | Perbaikan |
| --- | --- | --- |
| Memanggil hook di dalam `if` | Urutan hook berubah dan React error | Panggil hook selalu di level atas komponen |
| Memakai indeks array sebagai `key` untuk daftar yang berubah | State kartu bisa tertukar | Pakai `id` atau nilai unik yang stabil |
| Menyimpan data turunan di state | Data bisa tidak sinkron | Hitung langsung saat render |
| Menaruh teks di dalam komponen | Sulit diubah dan diduplikasi | Pindahkan ke `packages/content` |
| Mengubah DOM langsung | React dan DOM tidak sinkron | Pakai state, ref hanya untuk kebutuhan khusus |

## Ringkasan

- Satu aplikasi, empat route.
- Konten mengalir dari `packages/content` ke komponen.
- Navigasi memakai hash untuk bagian landing page.
- Scroll, menu aktif, carousel, dan meta halaman ditangani hook kecil.
- Tidak ada state global karena belum dibutuhkan.
