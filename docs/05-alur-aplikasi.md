# 05: Alur Aplikasi

## Dari HTML ke React

Saat pengunjung membuka website:

1. Browser memuat `apps/web/index.html` yang punya elemen `<div id="root"></div>`.
2. `/src/main.tsx` memuat semua file CSS berurutan (`tokens.css`, `header.css`, CSS tiap section landing page, `roadmap.css`, dan `blog-detail.css`), lalu me-mount `<App />`.
3. `App.tsx` menjalankan `BrowserRouter`, memasang `ScrollManager`, lalu memilih halaman lewat `<Routes>`.

## Peta rute

| URL | Komponen halaman | Fungsi |
| --- | --- | --- |
| `/` | `HomePage` | Landing page lengkap |
| `/roadmap/:slug` | `RoadmapPage` | Detail roadmap (`uiux`, `web-development`, `android-development`) |
| `/blog/:slug` | `BlogPage` | Detail catatan/artikel komunitas |
| `/proyek` | `ProjectsPage` | Daftar proyek berjalan dan papan ide komunitas |
| `/proyek/:slug` | `ProjectDetailPage` | Detail proyek, kontributor, stack, repo, dan demo |
| `*` | `NotFoundPage` | Halaman 404 saat rute atau slug tidak ditemukan |

Karena memakai `BrowserRouter`, server hosting wajib mengarahkan path rute SPA ke `index.html`. Di Cloudflare Workers, perilaku ini sudah ditangani oleh `"not_found_handling": "single-page-application"` di `wrangler.jsonc`.

## Susunan komponen di `HomePage`

```text
HomePage
├─ Hero (membungkus SiteHeader)
├─ Discover (carousel 3 kartu + kontrol + dots)
├─ About
├─ Services (kartu pendekatan + daftar 3 roadmap)
├─ Blog (3 kartu catatan yang mengarah ke /blog/:slug)
├─ Contact (pemilih topik + tombol aksi salin / buka tautan komunitas)
└─ SiteFooter
```

## Navigasi antar section dan halaman

Menu utama memakai anchor ke section landing page (`#home`, `#about`, `#roadmap`, `#contact`), ditambah satu tautan rute ke `/proyek`:

- Saat sedang di `/`, klik menu akan langsung menggulir ke section terkait, sedangkan menu `Proyek` berpindah ke halaman `/proyek`.
- Saat berada di `/roadmap/:slug`, `/blog/:slug`, atau `/proyek`, `SiteHeader` mengarah ke `/#section` untuk menu anchor, lalu `ScrollManager` menunggu render selesai sebelum menggulir ke elemen target.
- `useActiveSection` memakai `IntersectionObserver` untuk menandai menu yang sedang terlihat di layar landing page. Menu `Proyek` memakai `aria-current="page"` saat rute proyek aktif.

## Papan ide dan daftar proyek (`/proyek`)

- Data proyek berada di `packages/content/src/projects.ts` dan ide di `packages/content/src/ideas.ts`.
- `ProjectsPage` menampilkan dua bagian: filter proyek berdasarkan status dan teknologi, lalu papan ide yang masih berstatus `usulan` atau `cari-tim`.
- Filter disimpan sebagai state lokal, punya empty state dengan tombol reset, dan hasilnya diumumkan lewat `role="status"`.
- `ProjectDetailPage` merender deskripsi, kontributor, stack, serta tautan repository/demo. Tautan hanya ditampilkan setelah lolos validasi `https://`; bila demo belum ada, halaman menampilkan keterangan jujur, bukan tautan `#`.
- Pengajuan ide dan pembaruan proyek memakai formulir GitHub Issue di `.github/ISSUE_TEMPLATE/`.

## Cara kerja Blog dan Contact

### Blog (`Blog.tsx` dan `BlogPage.tsx`)

- Data 3 catatan komunitas berada di `packages/content/src/articles.ts`.
- Kartu pertama memakai variasi `post--featured` untuk menandai panduan awal yang paling relevan.
- Klik tautan kartu akan berpindah ke `/blog/:slug` tanpa reload, lengkap dengan navigasi antar artikel di bagian bawah.

### Contact (`Contact.tsx`)

Bagian kontak dirancang supaya fungsional walaupun tautan komunitas eksternal (seperti Discord, WhatsApp, atau Google Form) belum dimasukkan:

1. Pengunjung memilih salah satu topik (`Website`, `UI/UX Design`, `Aplikasi Android`, `Kontribusi Repo`).
2. Jika `site.contact.channelUrl` di `packages/content/src/site.ts` **masih kosong**, tombol utama menyalin draf pesan berisi topik pilihan ke clipboard (dengan validasi kalau topik belum dipilih, serta fallback teks manual kalau clipboard browser dibatasi).
3. Begitu `site.contact.channelUrl` diisi URL aktif nanti, tombol utama otomatis berubah menjadi tautan menuju kanal tersebut.

## State yang dipakai aplikasi

| State | Lokasi | Tujuannya |
| --- | --- | --- |
| Indeks & fade carousel | `useCarousel` | Sinkronisasi tombol prev/next, dots, keyboard arrow, dan fade tepi |
| Section aktif header | `useActiveSection` | Garis bawah menu saat scroll di landing page |
| Filter status & teknologi proyek | `ProjectsPage.tsx` | Menyaring kartu proyek dan memicu empty state |
| Topik & status salin kontak | `Contact.tsx` | Menjaga pilihan topik dan menampilkan status validasi/salin |

Aplikasi sengaja belum memakai state manager global (Redux/Zustand) karena semua state masih bersifat lokal per fitur.
