# Rencana Fitur: Papan Ide & Proyek Komunitas

Dokumen ini merancang fitur baru untuk menampung **ide proyek**, **proyek yang sedang berjalan**, lengkap dengan tautan **demo**, **repository**, daftar **anggota yang mengerjakan**, dan **tech stack** yang dipakai.

## Latar belakang & tujuan

Selama ini website Nusantara Code baru menampilkan jalur belajar (`Roadmap`) dan catatan panduan (`Blog`). Pengunjung belum bisa melihat apa yang sedang dikerjakan anggota, ide apa yang terbuka untuk dikerjakan bareng, atau di mana melihat hasil jadi serta kode sumbernya.

Fitur ini menjawab empat hal sekaligus:

1. **Papan Ide:** tempat anggota menitipkan masalah atau gagasan proyek yang belum dikerjakan atau masih mencari partner.
2. **Daftar Proyek Berjalan:** etalase proyek nyata yang sedang dibangun maupun yang sudah selesai oleh komunitas.
3. **Transparansi Tim & Stack:** setiap entri menampilkan siapa saja yang terlibat dan teknologi apa yang dipakai, supaya pemula tahu harus mulai belajar apa kalau ingin bergabung.
4. **Akses Demo & Repo:** pengunjung bisa langsung mencoba demo (bila sudah online) dan membuka repository kodenya untuk belajar atau berkontribusi.

---

## Model data yang diusulkan

Mengikuti pola repo di `packages/content/src/types.ts`, seluruh data disimpan terstruktur di `@ncode/content` terlebih dahulu sebelum dipindahkan ke database nanti.

### 1. Entitas Ide (`IdeaItem`)

Dipakai untuk gagasan yang masih dalam tahap diskusi atau mencari tim awal.

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `slug` | `string` | Identifier unik untuk URL/key (huruf kecil + tanda hubung) |
| `title` | `string` | Judul singkat ide proyek |
| `problem` | `string` | Masalah nyata yang ingin diselesaikan |
| `proposedSolution` | `string` | Gambaran solusi atau fitur versi pertama |
| `stage` | `"usulan" \| "cari-tim" \| "naik-proyek"` | Status ide saat ini |
| `neededRoles` | `string[]` | Peran yang dicari, mis. `["UI/UX", "Frontend", "Backend"]` |
| `suggestedStack` | `string[]` | Usulan teknologi awal (opsional, belum mengikat) |
| `proposer` | `{ name: string; github?: string }` | Pengusul ide |
| `discussionUrl` | `string` | Tautan issue/diskusi GitHub (opsional bila belum ada) |

### 2. Entitas Proyek (`ProjectItem`)

Dipakai untuk ide yang sudah mulai dikerjakan atau sudah punya hasil rilis.

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `slug` | `string` | Identifier unik untuk rute `/proyek/:slug` |
| `title` | `string` | Nama proyek |
| `summary` | `string` | Penjelasan singkat 1-2 kalimat tentang apa yang dibuat |
| `description` | `string[]` | Penjelasan lebih lengkap untuk halaman detail proyek |
| `status` | `"berjalan" \| "uji-coba" \| "selesai"` | Status pengerjaan proyek |
| `stack` | `string[]` | Teknologi yang dipakai, mis. `["React", "TypeScript", "Vite", "Cloudflare Workers"]` |
| `contributors` | `ProjectContributor[]` | Daftar orang yang mengerjakan beserta perannya |
| `repoUrl` | `string` | Tautan repository GitHub (wajib untuk proyek aktif) |
| `demoUrl` | `string` | Tautan demo online (boleh kosong jika belum deploy) |
| `originIdeaSlug` | `string` | Referensi ke `IdeaItem.slug` asal (opsional) |
| `updatedAt` | `string` | Tanggal pembaruan terakhir (`YYYY-MM-DD`) |

Struktur `ProjectContributor`:

```ts
export interface ProjectContributor {
  name: string;
  role: string;
  github?: string;
}
```

---

## Rancangan halaman & alur UI

### 1. Halaman Utama Papan Ide & Proyek (`/proyek`)

Tambahkan rute baru di `apps/web/src/App.tsx`:

- `/proyek`: halaman indeks yang berisi dua tab atau dua bagian jelas:
  - **Proyek Berjalan:** menampilkan proyek berstatus `berjalan`, `uji-coba`, dan `selesai`, lengkap dengan filter berdasarkan **status** dan **stack / bidang**.
  - **Papan Ide:** menampilkan ide berstatus `usulan` dan `cari-tim`, beserta peran yang dibutuhkan dan tombol arah untuk ikut diskusi atau gabung ke tim.
- `/proyek/:slug`: halaman detail satu proyek (mirip pola `BlogPage.tsx` di `/blog/:slug`) yang memuat deskripsi lengkap, daftar kontributor + peran, stack, tautan **Buka Repository**, dan **Buka Demo** (atau keterangan jujur `"Demo belum tersedia"` bila `demoUrl` masih kosong).

### 2. Ringkasan di Landing Page (`/`)

Agar pengunjung baru langsung tahu ada ide dan proyek nyata tanpa membuat halaman beranda penuh sesak:

- **Navigasi (`SiteHeader.tsx` & `packages/content/src/site.ts`):** tambahkan item menu `Proyek` ke rute `/proyek` hanya setelah halaman `/proyek` selesai dibuat (tidak memasang tautan menu ke halaman yang belum ada).
- **Section `Discover` / `Tentang`:** bisa menambahkan tautan langsung menuju `/proyek` atau menyambungkan bagian `Contact` (`Kontribusi Repo` / `Ajukan Ide`) dengan topik pengajuan ide baru.
- **Aturan tampilan kartu:** tampilkan data yang benar-benar ada. Hindari angka statistik palsu, avatar/nama fiktif, atau tombol demo palsu jika proyeknya memang belum di-deploy.

### 3. State UI yang wajib disiapkan

1. **Empty state:** saat filter stack/status tidak menemukan hasil, atau papan ide belum memiliki entri, tampilkan alasan dan ajakan langsung (mis. `"Belum ada proyek dengan filter ini. Reset filter atau ajukan ide lewat repo."`).
2. **Loading state (untuk Fase 2 API):** siapkan indikator muat dengan teks jelas saat data nanti diambil dari API.
3. **Error / Fallback state:** bila `demoUrl` kosong, tombol demo dinonaktifkan atau diganti keterangan status jujur, bukan link `#`.

---

## Arsitektur teknis & pentahapan implementasi

Mengacu pada struktur monorepo di `docs/04-struktur-folder.md` dan konfigurasi hosting di `docs/09-deployment.md`, fitur ini dibagi menjadi dua fase agar langsung bisa dipakai tanpa menunggu infrastruktur rumit.

### Fase 1: Data di `@ncode/content` + Alur Pull Request (Direkomendasikan untuk mulai)

Semua data ide dan proyek disimpan di file TypeScript (`packages/content/src/projects.ts` [baru] dan `packages/content/src/ideas.ts` [baru]), lalu diekspor melalui `packages/content/src/index.ts`.

**Alasan memilih pendekatan ini dulu:**

- Nol biaya server tambahan dan tetap berjalan 100% di Cloudflare Workers Static Assets (`wrangler.jsonc`).
- Mendukung tujuan komunitas Nusantara Code: anggota yang ingin mendaftarkan ide atau update status proyeknya sekalian berlatih membuat branch baru, mengedit data terstruktur, menjalankan `npm run check`, dan membuka Pull Request.
- TypeScript di `@ncode/content` otomatis memvalidasi field wajib (`title`, `status`, `stack`, `contributors`, `repoUrl`).

**Langkah kerja Fase 1:**

1. Tambah tipe `IdeaItem`, `ProjectItem`, dan `ProjectContributor` di `packages/content/src/types.ts`, lalu ekspor dari `packages/content/src/index.ts`.
2. Buat `packages/content/src/ideas.ts` dan `packages/content/src/projects.ts` [baru], isi entri awal yang nyata (minimal proyek website `nusantara-code` itu sendiri sebagai entri pertama yang terverifikasi lengkap dengan repo, kontributor asli, dan stack `React`, `TypeScript`, `Vite`, `Cloudflare Workers`).
3. Tambah halaman `apps/web/src/pages/ProjectsPage.tsx` dan `apps/web/src/pages/ProjectDetailPage.tsx` [baru] beserta CSS modular `apps/web/src/styles/projects.css` [baru] (diimpor di `apps/web/src/main.tsx` memakai token warna dari `tokens.css`).
4. Tambah filter status dan filter stack yang interaktif (dengan akses keyboard dan target sentuh minimal `44x44px`).
5. Daftarkan rute `/proyek` dan `/proyek/:slug` di `apps/web/src/App.tsx`, lalu tambahkan item navigasi `Proyek` di `packages/content/src/site.ts` dan `SiteHeader.tsx`.
6. Siapkan template Pull Request atau GitHub Issue (di `.github/`) khusus untuk:
   - Mengajukan ide baru (`idea-proposal`)
   - Mendaftarkan atau memperbarui proyek aktif (`project-update`)

### Fase 2: Rencana CMS Komunitas di Cloudflare Workers (D1 + R2)

Jika tim sudah siap mengelola ide, proyek berjalan, catatan blog, dan pengaturan situs langsung dari antarmuka web (tanpa harus membuka editor dan membuat Pull Request setiap kali memperbarui konten), sistem dikembangkan menjadi **CMS ringan di atas Cloudflare Workers** yang menyatu dengan konfigurasi `wrangler.jsonc` saat ini (lihat `docs/09-deployment.md`).

#### Mengapa Custom Mini CMS (Cloudflare Workers + D1 + R2)

- **Satu layanan & nol server terpisah:** frontend Vite (`apps/web/dist`) dan API CMS berjalan di Worker yang sama memakai `"run_worker_first": ["/api/*"]` di `wrangler.jsonc`.
- **Jadi bahan belajar backend tim:** anggota bisa ikut belajar membuat REST API, migrasi SQLite (D1), validasi input, dan upload media (R2) di dalam monorepo yang sama (mis. paket `apps/api` [baru]).
- **Alternatif sementara sebelum Fase 2 penuh:** bila butuh edit cepat tanpa membangun panel admin kustom dulu, tim juga bisa memakai CMS berbasis Git (seperti Pages CMS / Sveltia CMS) yang langsung menulis PR/commit ke file di `@ncode/content`.

#### Ruang lingkup data yang dikelola CMS

1. **Papan Ide & Proyek Berjalan:** pengajuan ide baru dari anggota, moderasi status (`pending` -> `approved` / `rejected`), pembaruan progres (`berjalan`, `uji-coba`, `selesai`), link demo, repo, stack, dan kontributor.
2. **Catatan Komunitas (Blog):** menggantikan atau melengkapi `packages/content/src/articles.ts` agar pengurus bisa menerbitkan catatan baru tanpa rebuild manual.
3. **Pengaturan Situs (`site_settings`):** mengelola tautan kanal komunitas (`contact.channelUrl`) dan pengumuman aktif tanpa mengubah kode.
4. **Roadmap (opsional tahap akhir):** tahap belajar tetap boleh dipertahankan di `@ncode/content` bila jarang berubah, atau dimigrasikan ke D1 jika pengurus sering menambah jalur baru.

#### Skema database Cloudflare D1 (SQLite)

| Tabel | Kolom utama | Kegunaan |
| --- | --- | --- |
| `ideas` | `id`, `slug`, `title`, `problem`, `proposed_solution`, `stage`, `needed_roles_json`, `suggested_stack_json`, `proposer_name`, `proposer_github`, `discussion_url`, `moderation_status`, `created_at`, `updated_at` | Menyimpan ide masuk beserta status moderasi dan peran yang dicari |
| `projects` | `id`, `slug`, `title`, `summary`, `description_json`, `status`, `stack_json`, `repo_url`, `demo_url`, `cover_image_key`, `origin_idea_slug`, `published`, `updated_at` | Menyimpan proyek aktif/selesai, stack, tautan repo & demo |
| `project_contributors` | `id`, `project_id`, `name`, `role`, `github_handle` | Menyimpan daftar anggota yang mengerjakan proyek (`FOREIGN KEY project_id`) |
| `articles` | `id`, `slug`, `eyebrow`, `title`, `description`, `read_time`, `featured`, `sections_json`, `published`, `updated_at` | Menyimpan artikel/catatan komunitas |
| `site_settings` | `key`, `value_json`, `updated_at` | Menyimpan konfigurasi dinamis seperti `contact_channel_url` |

#### Media & unggah aset (`Cloudflare R2`)

- Screenshot demo proyek atau gambar sampul catatan blog disimpan ke bucket **Cloudflare R2** (binding `MEDIA_BUCKET`), bukan disimpan sebagai file biner besar di Git.
- Endpoint upload hanya menerima MIME `image/png`, `image/jpeg`, `image/webp` dengan batas ukuran jelas (mis. maks `2 MB`), lalu menyajikan aset melalui `/api/media/:key` dengan header cache yang tepat.

#### Autentikasi & pembagian peran (`GitHub OAuth`)

Karena anggota Nusantara Code sudah memakai GitHub untuk kolaborasi repo, autentikasi memakai **GitHub OAuth** (disimpan dalam cookie `HttpOnly; Secure; SameSite=Lax` yang ditandatangani Worker, atau ditambah Cloudflare Access khusus jalur `/admin`):

1. **Pengunjung publik:** membaca proyek terbit, ide yang sudah disetujui, blog, dan roadmap.
2. **Anggota terautentikasi (login GitHub):** mengirim usulan ide baru (`POST /api/ideas`) dengan handle GitHub terverifikasi otomatis, serta mengajukan pembaruan proyek tempat ia terdaftar sebagai kontributor.
3. **Admin / Pengurus (daftar username GitHub di environment/tabel `maintainers`):** memoderasi ide masuk (`approved` / `rejected`), menaikkan ide menjadi proyek berjalan, mengelola proyek/blog, mengunggah gambar, dan mengubah `site_settings`.

#### Rancangan endpoint API Worker (`/api/*`)

| Method & Path | Akses | Fungsi |
| --- | --- | --- |
| `GET /api/projects` | Publik | Daftar proyek terbit (mendukung filter `?status=` dan `?stack=`) |
| `GET /api/projects/:slug` | Publik | Detail proyek beserta daftar kontributor |
| `GET /api/ideas` | Publik | Daftar ide yang disetujui (`moderation_status = 'approved'`) |
| `GET /api/articles` & `/api/articles/:slug` | Publik | Daftar dan detail catatan komunitas |
| `GET /api/auth/login` & `/api/auth/callback` | Publik | Alur login GitHub OAuth dan verifikasi sesi |
| `POST /api/ideas` | Anggota login | Mengirim usulan ide baru (otomatis berstatus `pending`) |
| `GET /api/admin/overview` | Admin | Antrean ide `pending`, draf proyek, dan draf artikel |
| `PATCH /api/admin/ideas/:id` | Admin | Setujui/tolak ide atau konversi langsung menjadi entri di `projects` |
| `POST / PATCH / DELETE /api/admin/projects` | Admin | Tambah, ubah, publikasikan, atau arsipkan proyek & kontributor |
| `POST / PATCH /api/admin/articles` | Admin | Kelola catatan blog komunitas |
| `PATCH /api/admin/settings` | Admin | Ubah `contact_channel_url` dan pengaturan umum |
| `POST /api/admin/upload` | Admin | Unggah screenshot/gambar ke R2 |

#### Rancangan panel admin (`/admin`) di frontend

- Tambahkan rute `/admin` di `apps/web/src/App.tsx` menggunakan `React.lazy` (code splitting) agar pengunjung biasa tidak ikut mengunduh kode halaman admin.
- Komponen inti panel admin:
  - **Antrean Moderasi Ide:** daftar ide baru dengan tombol setujui, tolak (dengan alasan opsional), atau tombol **Jadikan Proyek Aktif** yang otomatis menyalin judul, deskripsi awal, dan pengusul ke form proyek.
  - **Editor Proyek:** form judul, ringkasan, pilihan status (`berjalan`, `uji-coba`, `selesai`), input tag `stack`, pengelola baris `contributors` (nama, peran, GitHub), URL `repoUrl`, URL `demoUrl`, dan unggah screenshot ke R2.
  - **Editor Blog & Pengaturan Kontak:** form artikel terstruktur dan input `channelUrl` kontak.
- Setiap tampilan di `/admin` wajib memiliki loading state yang jelas, empty state saat antrean kosong, dialog konfirmasi sebelum hapus/tolak (dapat ditutup dengan `Escape`), dan feedback error bila API gagal.

#### Strategi migrasi aman tanpa memutus fitur berjalan

1. **Seed awal dari `@ncode/content`:** buat skrip migrasi/seed SQL yang membaca data awal dari `packages/content/src/` (`projects.ts`, `ideas.ts`, `articles.ts`, `site.ts`) ke database D1 agar data Fase 1 langsung tersedia di Fase 2.
2. **Progressive fallback:** selama masa transisi, jika API sedang gagal atau belum diaktifkan di environment lokal (`npm run dev` tanpa Worker), frontend tetap bisa membaca data statis dari `@ncode/content` atau menampilkan pesan error yang jujur.
3. **Cache publik di edge:** endpoint `GET` publik di-cache memakai Cloudflare Cache API / KV dan otomatis di-invalidate setiap admin menyimpan perubahan di `/api/admin/*`.

---

## Rencana Playground / Mini IDE (Ala VS Code)

Selain Papan Ide, Proyek Berjalan, dan CMS, platform dapat dilengkapi rute `/playground` (dan `/playground/:slug`) berupa **editor kode multi-file di browser** ala VS Code untuk mencoba materi Web Development (`HTML`, `CSS`, `JavaScript`, dan opsional `TypeScript/React`) langsung tanpa setup lokal.

### Kenapa fitur ini relevan untuk Nusantara Code

- Pemula yang membuka `/roadmap/web-development` bisa langsung mencoba latihan HTML/CSS/JS lewat tombol **Coba di Playground** tanpa terhambat instalasi awal.
- Anggota yang mendiskusikan masalah kode atau prototipe ringan di **Papan Ide & Proyek** bisa membagikan tautan snippet (`/playground/:id`) agar mudah direview teman komunitas.

### Tata letak & fitur antarmuka (Desktop vs Mobile)

#### Desktop (`> 900px`): 3 panel kerja yang bisa disesuaikan

1. **Sidebar File Explorer (kiri):**
   - Pohon file virtual (`index.html`, `styles.css`, `main.js`) dengan aksi buat file baru, ganti nama, dan hapus file (minimal 1 file harus tersisa).
   - Pemilih template starter (`HTML/CSS/JS Dasar`, `Latihan DOM`, atau starter dari tahap roadmap).
2. **Area Editor Kode (tengah):**
   - Tab file terbuka di bagian atas, penomoran baris, syntax highlighting, auto-indent, dan autocomplete sesuai bahasa.
   - Menggunakan tema kontras tinggi yang terbaca jelas (tema terang/gelap opsional khusus area IDE bila toggle tersedia, selama kedua mode lolos standar kontras WCAG AA).
   - Pintasan keyboard standar: `Ctrl/Cmd + S` untuk simpan lokal/jalankan ulang, serta `Esc` untuk keluar dari trap fokus `Tab` di dalam editor.
3. **Panel Output (kanan, split atas-bawah):**
   - **Live Preview:** merender hasil kode secara langsung (bisa mode auto-run dengan debounce ~300ms atau klik tombol **Jalankan**).
   - **Console & Error Panel:** menampilkan `console.log`, `console.warn`, `console.error`, beserta nomor baris error runtime secara terstruktur, lengkap dengan tombol **Bersihkan Console**.
   - Pembatas panel (resizer) mendukung drag mouse maupun panah keyboard (`aria-valuenow`).

#### Mobile & Tablet (`<= 900px`): navigasi tab panel penuh

- Tidak memaksakan 3 kolom sempit berdampingan di layar `390px`.
- Diubah menjadi bilah tab atas (**File**, **Editor**, **Preview**, **Console**) dengan tombol sentuh minimal `44x44px`, tanpa horizontal overflow.

### Pilihan engine editor & runner kode

| Komponen | Opsi Utama | Opsi Alternatif & Pertimbangan |
| --- | --- | --- |
| **Code Editor** | **Monaco Editor** (`@monaco-editor/react` / `monaco-editor`, mesin inti VS Code) | **CodeMirror 6:** ukuran bundle jauh lebih kecil dan lebih ringan di HP; pilih Monaco jika prioritasnya nuansa VS Code penuh dan IntelliSense TS/CSS/HTML bawaan. Keduanya wajib dimuat dengan `React.lazy` agar halaman utama (`/`) tetap ringan. |
| **Runner Web Dasar (Tahap 1)** | `<iframe sandbox="allow-scripts">` + `srcdoc` / Blob URL | Berjalan 100% di browser tanpa server eksternal; mengemas `index.html`, `<style>`, dan `<script>` dari file virtual menjadi satu dokumen sandbox. |
| **Runner TypeScript / React (Tahap 2 opsional)** | **`esbuild-wasm`** di Web Worker (atau Sandpack) | Memungkinkan kompilasi `.tsx` / JSX langsung di browser tanpa Node server; hindari mengandalkan fitur yang wajib header COOP/COEP ketat kecuali worker disiapkan khusus untuk itu. |
| **Cakupan Roadmap Android** | Tidak dijalankan di browser | Eksekusi native Kotlin/Android Studio tetap diarahkan ke panduan lokal/repo tanpa klaim palsu "compile APK di browser". |

### Pentahapan implementasi Playground

1. **Tahap 1 (Client-Side Sandbox, tanpa backend):**
   - Buat rute `/playground` di `apps/web/src/App.tsx` (`React.lazy` ke `apps/web/src/pages/PlaygroundPage.tsx` [baru]) dan CSS `apps/web/src/styles/playground.css` [baru].
   - Sediakan starter template di `@ncode/content` (`packages/content/src/playgrounds.ts` [baru]) yang terhubung dengan tahap di `/roadmap/web-development`.
   - Simpan draf kerja pengguna otomatis ke `localStorage` supaya tidak hilang saat refresh, plus tombol **Reset ke Starter** dan **Unduh File**.
2. **Tahap 2 (Simpan & Bagikan Snippet lewat Workers D1):**
   - Tambahkan tabel `playgrounds` di Cloudflare D1 (`id`, `title`, `roadmap_step_slug`, `files_json`, `author_github`, `created_at`, `updated_at`).
   - Endpoint `GET /api/playgrounds/:id` (publik) dan `POST /api/playgrounds` (anggota login GitHub) agar kode bisa dibagikan lewat tautan `/playground/:id`.

### Keamanan sandbox eksekusi kode (Wajib)

- **`iframe` preview wajib memakai `sandbox="allow-scripts"` tanpa `allow-same-origin`:** kode pengguna tidak boleh bisa membaca cookie sesi GitHub OAuth admin, `localStorage` aplikasi utama, atau memanipulasi DOM halaman induk.
- **Validasi `postMessage`:** komunikasi `console.log` dan error dari iframe ke panel Console wajib memverifikasi `event.source === previewIframe.contentWindow` dan dirender sebagai teks biasa (tanpa menyuntikkan HTML mentah ke DOM induk).
- **Batas ukuran & eksekusi:** tidak menjalankan kode user di server Cloudflare Worker (semua eksekusi murni di browser masing-masing pengunjung).

---

## Rencana Keamanan (Security Plan)

Karena website ini berkembang dari situs statis menjadi platform dengan **input pengguna (ide, proyek, tautan eksternal)**, **CMS (`/admin` + D1 + R2)**, dan **Playground eksekusi kode di browser**, keamanan dirancang berlapis sejak fase awal.

### 1. Keamanan Frontend, XSS, & Tautan Eksternal

- **Tanpa render HTML mentah:** seluruh judul ide, deskripsi proyek, catatan blog, dan log console Playground dirender sebagai teks React biasa; hindari `dangerouslySetInnerHTML`. Jika ke depan artikel blog mendukung Markdown, wajib lewat parser aman tanpa HTML mentah (atau sanitasi ketat seperti DOMPurify sebelum render).
- **Validasi skema protokol URL (`https:` only):** seluruh tautan eksternal (`repoUrl`, `demoUrl`, `discussionUrl`, `contact.channelUrl`) wajib divalidasi di frontend maupun API agar hanya menerima protokol `https://` (menolak `javascript:`, `data:`, atau `vbscript:` untuk mencegah XSS lewat tautan).
- **Perlindungan link eksternal:** semua tautan ke demo atau repo pihak ketiga memakai `target="_blank" rel="noopener noreferrer"` dan menampilkan tujuan domain secara jelas.

### 2. Isolasi Sandbox Playground (`/playground`)

- **Isolasi iframe ketat:** preview memakai `<iframe sandbox="allow-scripts">` **tanpa** `allow-same-origin` sehingga kode user di dalam preview tidak bisa membaca cookie sesi, `localStorage` aplikasi utama, atau mengakses DOM induk.
- **Subdomain preview terpisah (opsional Tahap 2):** jika suatu saat preview perlu `localStorage` atau API origin sendiri, layani preview dari origin terpisah (mis. `preview.<domain>`), bukan origin aplikasi utama yang menyimpan sesi login CMS.
- **Kontrol `postMessage` & batas payload:** listener pesan dari iframe wajib memeriksa `event.source === previewIframe.contentWindow`, memvalidasi struktur payload log (`type`, `level`, `message`), memotong log berlebihan (anti freeze tab), dan membatasi ukuran total proyek snippet (mis. maks `256 KB` per playground).

### 3. Autentikasi, Sesi, & Otorisasi Server-Side (CMS & API)

- **Alur GitHub OAuth aman:** login `/api/auth/login` menghasilkan parameter `state` acak (`crypto.getRandomValues`) yang disimpan pada cookie singkat untuk mencegah *Login CSRF* pada `/api/auth/callback`.
- **Cookie sesi bertanda tangan:** token sesi ditandatangani HMAC-SHA256 (Web Crypto API di Worker) dan dikirim lewat cookie `HttpOnly; Secure; SameSite=Lax; Path=/` dengan batas kedaluwarsa jelas (mis. 7 hari), tidak disimpan di `localStorage` supaya tidak rentan dicuri bila terjadi XSS.
- **Proteksi CSRF untuk mutasi:** seluruh request `POST`, `PATCH`, `DELETE` ke `/api/*` wajib memverifikasi header `Origin` cocok dengan domain aplikasi (ditambah pengecekan token/header khusus untuk form non-GET).
- **Verifikasi peran di sisi server:** seluruh endpoint `/api/admin/*` dan modifikasi proyek wajib memeriksa identitas GitHub + peran `maintainer` / kepemilikan kontributor langsung di Worker (bukan sekadar menyembunyikan tombol `/admin` di React). Opsional: tambahkan lapisan **Cloudflare Access** di depan `/admin` dan `/api/admin/*` untuk otorisasi ganda.

### 4. Keamanan Database (D1), Validasi Input, & Anti-Spam

- **Prepared Statements wajib:** seluruh query ke Cloudflare D1 wajib memakai binding parameter (`.prepare("... WHERE slug = ?").bind(slug)`). Penggabungan string SQL langsung dilarang untuk mencegah SQL Injection.
- **Validasi skema & batas panjang input:** setiap payload API divalidasi di Worker (panjang maksimum `title`, `summary`, jumlah `stack` dan `contributors`, format `slug` hanya `^[a-z0-9-]+$`).
- **Rate limiting & anti-bot:** aktifkan aturan **Cloudflare Rate Limiting** pada rute publik tulis (`POST /api/ideas`, `POST /api/playgrounds`, `/api/auth/login`). Jika terjadi spam kiriman ide publik, tambahkan verifikasi **Cloudflare Turnstile** sebelum request diterima oleh Worker.
- **Alur moderasi sebelum tayang:** ide atau pengajuan proyek baru dari anggota otomatis berstatus `pending` dan baru tampil di halaman publik setelah disetujui maintainer.

### 5. Keamanan Upload Media (`Cloudflare R2`)

- **Validasi magic bytes di Worker:** pemeriksaan file unggahan tidak boleh hanya mengandalkan ekstensi nama file atau header `Content-Type`; Worker wajib memeriksa *magic bytes* file untuk memastikan isinya benar-benar `PNG`, `JPEG`, atau `WebP`.
- **Tolak upload `SVG` publik:** file `SVG` dapat menyisipkan tag `<script>` atau event handler XSS jika dibuka langsung di browser, sehingga unggahan screenshot dibatasi ke format gambar raster (`PNG`, `JPEG`, `WebP`) dengan batas ukuran ketat (mis. maks `2 MB`).
- **Nama file acak & header aman:** simpan objek di R2 memakai key UUID acak (mencegah *path traversal* dan penimpaan file) serta sajikan lewat `/api/media/:key` dengan header `X-Content-Type-Options: nosniff` dan `Content-Security-Policy: default-src 'none'`.

### 6. HTTP Security Headers & Content Security Policy (CSP)

Tambahkan security headers melalui Cloudflare Workers response headers (atau file `apps/web/public/_headers` untuk aset statis):

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy`:
  - `frame-ancestors 'none'` (mencegah *clickjacking* halaman utama maupun `/admin`)
  - `object-src 'none'` dan `base-uri 'self'`
  - `script-src 'self'` (sesuaikan secara terukur hanya untuk worker/aset lokal Monaco atau `esbuild-wasm`, tanpa mengizinkan `'unsafe-eval'` di halaman utama atau `/admin`)

### 7. Secrets, Supply Chain, & Keamanan CI/CD

- **Manajemen rahasia:** `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `SESSION_SECRET`, dan `CLOUDFLARE_API_TOKEN` hanya disimpan di **GitHub Actions Secrets** dan **Cloudflare Workers Secrets** (`wrangler secret put`), tidak pernah ditulis di repo atau `wrangler.jsonc`.
- **Prinsip *least privilege* di CI/CD:** workflow PR (`.github/workflows/ci.yml`) tetap hanya menjalankan `npm ci` dan `npm run check` tanpa akses ke token Cloudflare atau secret produksi (sesuai pemisahan di `docs/09-deployment.md`), sehingga PR dari fork eksternal aman dievaluasi.
- **Audit dependensi:** kunci versi lewat `package-lock.json` (`npm ci`) dan jalankan `npm audit` secara berkala saat menambah paket baru seperti editor Playground atau validator API.

---

## Ringkasan stack fitur, CMS, & Playground

| Lapisan | Teknologi | Peran |
| --- | --- | --- |
| Frontend & Routing | React 19, TypeScript, React Router 7 | Halaman `/proyek`, `/proyek/:slug`, `/playground`, dan `/admin` (lazy-loaded) |
| Styling | CSS modular + design token (`tokens.css`) | Konsisten dengan tema biru-putih-navy-kuning situs |
| Sumber Data Fase 1 | `@ncode/content` (file TS + validasi PR) | Skema `IdeaItem`, `ProjectItem`, starter template Playground, dan seed awal CMS |
| Editor & Sandbox Playground | Monaco Editor (atau CodeMirror 6) + `iframe sandbox="allow-scripts"` (+ `esbuild-wasm` opsional) | Pengalaman edit multi-file ala VS Code, live preview aman, dan panel console |
| Hosting | Cloudflare Workers (Static Assets) | SPA routing, security headers, dan routing `/api/*` via `wrangler.jsonc` |
| Backend CMS & Snippet (Fase 2) | Cloudflare Workers API (`apps/api` [baru]) | REST API publik, auth GitHub OAuth + HMAC cookie, validasi input, dan `/api/admin/*` |
| Database & Media (Fase 2) | Cloudflare D1 (SQLite) + Cloudflare R2 (+ KV opsional) | Penyimpanan data dengan prepared statements, media raster tervalidasi, dan cache publik |
| Proteksi Tambahan (Fase 2) | Cloudflare Rate Limiting (+ Turnstile & Cloudflare Access opsional) | Anti-spam form ide, proteksi brute-force API, dan lapis akses `/admin` |

---

## Checklist eksekusi sebelum fitur, CMS, & Playground dirilis

- [ ] Seluruh proyek dan ide yang ditampilkan memakai data nyata atau ditandai jelas bila masih berupa entri usulan awal.
- [ ] Tautan `repoUrl`, `demoUrl`, dan `discussionUrl` tervalidasi hanya protokol `https://` tanpa skema `javascript:` atau `data:`.
- [ ] Bundle editor Playground dimuat via `React.lazy` supaya tidak memperlambat waktu muat landing page (`/`).
- [ ] `iframe` preview Playground terisolasi memakai `sandbox="allow-scripts"` tanpa `allow-same-origin`, serta pesan `postMessage` diverifikasi sumbernya dan dirender sebagai teks biasa.
- [ ] Filter `/proyek`, form `/admin`, dan panel tab Playground di `390px` dapat dioperasikan via keyboard (`Tab`, `Enter`, `Space`, `Esc`) dengan target sentuh `>= 44x44px`.
- [ ] Rute tulis `/api/ideas`, `/api/playgrounds`, `/api/admin/*`, dan `/api/admin/upload` memverifikasi cookie sesi `HttpOnly`, pengecekan CSRF `Origin`, hak akses server-side, serta query D1 prepared statement.
- [ ] Upload gambar R2 memverifikasi magic bytes raster (`PNG`, `JPEG`, `WebP`), menolak `SVG`, memakai key UUID acak, dan menyajikan header `nosniff`.
- [ ] Security headers (`CSP`, `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`) aktif di produksi, dan seluruh secret dikelola lewat `wrangler secret` / GitHub Secrets.
- [ ] `npm run check` (`tsc --noEmit` + `vite build`) lolos dan `npm audit` bebas kerentanan kritis sebelum PR digabung ke `main`.
