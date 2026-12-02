# 05: Alur Aplikasi

## Dari HTML ke React

Saat pengunjung membuka website:

1. Browser memuat `apps/web/index.html` yang punya elemen `<div id="root"></div>`.
2. `/src/main.tsx` memuat semua file CSS berurutan (`tokens.css`, `header.css`, CSS tiap section landing page, `roadmap.css`, `blog-detail.css`, `projects.css`, dan `playground.css`), lalu me-mount `<App />`.
3. `App.tsx` menjalankan `BrowserRouter`, memasang `ScrollManager`, lalu memilih halaman lewat `<Routes>`.

## Peta rute

| URL | Komponen halaman | Fungsi |
| --- | --- | --- |
| `/` | `HomePage` | Landing page lengkap |
| `/roadmap/:slug` | `RoadmapPage` | Detail roadmap (`uiux`, `web-development`, `android-development`) |
| `/blog/:slug` | `BlogPage` | Detail catatan/artikel komunitas |
| `/proyek` | `ProjectsPage` | Daftar proyek berjalan dan papan ide komunitas |
| `/proyek/:slug` | `ProjectDetailPage` | Detail proyek, kontributor, stack, progres, repo, dan demo |
| `/playground` | `PlaygroundPage` | Editor HTML/CSS/JS versi awal dengan preview dan console |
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

Menu utama memakai anchor ke section landing page (`#home`, `#about`, `#roadmap`, `#contact`), ditambah tautan rute ke `/proyek` dan `/playground`:

- Saat sedang di `/`, klik menu akan langsung menggulir ke section terkait, sedangkan menu `Proyek` dan `Playground` berpindah ke halaman rutenya.
- Saat berada di halaman rute, `SiteHeader` mengarah ke `/#section` untuk menu anchor, lalu `ScrollManager` menunggu render selesai sebelum menggulir ke elemen target.
- `useActiveSection` memakai `IntersectionObserver` untuk menandai menu yang sedang terlihat di layar landing page. Menu rute memakai `aria-current="page"` saat rutenya aktif.

## Papan ide dan daftar proyek (`/proyek`)

- Data proyek berada di `packages/content/src/projects.ts` dan ide di `packages/content/src/ideas.ts`.
- `ProjectsPage` menampilkan dua bagian: filter proyek berdasarkan status dan teknologi, lalu papan ide yang masih berstatus `usulan`, `cari-tim`, atau `dibangun`. Ide berstage `naik-proyek` tidak lagi ditampilkan di papan karena sudah pindah menjadi proyek.
- Stage ide yang dipakai: `usulan` (baru masuk), `cari-tim` (butuh partner), `dibangun` (sudah punya versi awal), dan `naik-proyek` (sudah menjadi proyek). Field `progress` dan `previewUrl` bersifat opsional dan hanya ditampilkan bila datanya ada.
- Ide yang sudah punya versi awal memakai stage `dibangun`, menampilkan progres pembuatan, dan menyediakan tautan langsung ke Playground.
- Filter disimpan sebagai state lokal, punya empty state dengan tombol reset, dan hasilnya diumumkan lewat `role="status"`.
- `ProjectDetailPage` merender deskripsi, kontributor, stack, progres, daftar fitur yang belum tersedia, serta tautan repository/demo. Tautan hanya ditampilkan setelah lolos validasi `https://`; bila demo belum ada, halaman menampilkan keterangan jujur, bukan tautan `#`.
- Proyek yang punya `playgroundUrl` menampilkan bagian **Coba versi awalnya** yang mengarah ke Playground.
- Stack ditampilkan sebagai ikon lewat `StackIcon`/`StackList`; nama teknologi tetap tersedia untuk pembaca layar dan tooltip. Cloudflare Workers, D1, dan R2 memakai ikon brand oranye agar mudah dibedakan dari React/TypeScript/Vite.
- Progres proyek dan ide memakai `role="progressbar"` dengan `aria-valuenow`, sementara fitur yang belum selesai ditulis sebagai daftar agar tidak ada klaim berlebihan.
- Pengajuan ide dan pembaruan proyek memakai formulir GitHub Issue di `.github/ISSUE_TEMPLATE/`.

## Playground versi awal (`/playground`)

- Template starter berada di `packages/content/src/playgrounds.ts` (HTML, CSS, JavaScript).
- Editor memakai `<textarea>` sederhana, bukan Monaco/CodeMirror, agar bundle tetap ringan. Ini sengaja belum 100%: belum ada autocomplete, IntelliSense, atau dukungan TypeScript/React.
- Pengguna bisa berpindah template, memilih tab HTML/CSS/JavaScript, menyalakan/mematikan **Otomatis**, lalu memakai tombol **Jalankan** dan **Reset** ke starter.
- Draf disimpan otomatis ke `localStorage` dengan kunci `ncode-playground:<slug>` setelah jeda singkat (500 ms), sehingga draf per template tidak saling menimpa.
- Saat **Otomatis** aktif, preview dijalankan ulang dengan jeda 400 ms setelah kode berubah. Tombol **Jalankan** memaksa render ulang tanpa menunggu.
- Preview memakai `<iframe sandbox="allow-scripts allow-forms">` tanpa `allow-same-origin`, supaya contoh dengan form tetap bisa dicoba tetapi kode pengguna tidak bisa mengakses sesi aplikasi. Pesan console hanya diterima bila `event.source` cocok dengan iframe preview, lalu dirender sebagai teks React biasa.
- Panel console menampilkan `log`, `warn`, `error`, error runtime, dan promise yang ditolak. Setiap pesan dipotong maksimal 500 karakter dan daftar disimpan maksimal 40 entri terakhir agar tab tidak membebani browser.
- Penyimpanan snippet ke server dan tautan berbagi `/playground/:id` masih masuk daftar fitur yang belum tersedia, bersama autocomplete dan integrasi Cloudflare R2.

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
| Tab, panel, dan fade carousel | `Discover.tsx` | Sinkronisasi tombol tab, dots, keyboard arrow, dan animasi panel |
| Section aktif header | `useActiveSection` | Garis bawah menu saat scroll di landing page |
| Tema terang/gelap | `useTheme` | Menyimpan pilihan di `localStorage` dan menulis `data-theme` |
| Filter status & teknologi proyek | `ProjectsPage.tsx` | Menyaring kartu proyek dan memicu empty state |
| Template, file, auto-run, dan log Playground | `PlaygroundPage.tsx` | Menjaga isi editor, pilihan template, status preview, dan console |
| Draf Playground | `localStorage` (`ncode-playground:<slug>`) | Menyimpan pekerjaan per template agar tidak hilang saat refresh |
| Topik & status salin kontak | `Contact.tsx` | Menjaga pilihan topik dan menampilkan status validasi/salin |

Aplikasi sengaja belum memakai state manager global (Redux/Zustand) karena semua state masih bersifat lokal per fitur.
