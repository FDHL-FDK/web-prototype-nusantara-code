# 06 — Desain dan CSS

## Prinsip styling

1. **Token dulu, nilai langsung belakangan.** Warna, font, radius, dan bayangan utama ada di `tokens.css`.
2. **Satu file untuk satu area.** Header, landing page, dan roadmap tidak saling menimpa.
3. **Kelas mengikuti struktur.** `.card__title` lebih mudah dibaca daripada `.biru-besar`.
4. **Tidak ada komentar di CSS.** Nama kelas dan pengelompokan file sudah menjelaskan perannya.
5. **Desain desktop dipertahankan, mobile dibuat layak.** Versi lama berpatokan pada kanvas 1440px; kita menjaga tampilan itu sambil memperbaiki perilaku di layar kecil.

## Urutan pemuatan CSS

`apps/web/src/main.tsx` memuat CSS dengan urutan:

```text
tokens.css
header.css
home.css
roadmap.css
```

Urutan ini penting:

- `tokens.css` menyiapkan variabel, reset, dan gaya dasar,
- `header.css` hanya mengatur header,
- `home.css` mengatur landing page,
- `roadmap.css` mengatur halaman roadmap dan menimpa footer khusus roadmap.

Jangan memuat CSS dari dalam komponen. Semua gaya masuk lewat `main.tsx` agar urutannya bisa diprediksi.

## Design token

Token utama di `apps/web/src/styles/tokens.css`:

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `--blue` | `#0866f5` | Warna brand utama |
| `--blue-deep` | `#0083e0` | Tombol utama di hero |
| `--blue-soft` | `#cde1ff` | Teks nomor pada kartu biru |
| `--navy` | `#102c58` | Teks utama |
| `--slate` | `#586b87` | Teks pendukung |
| `--line` | `#dde7f5` | Garis dan border kartu |
| `--sky` | `#f2f7ff` | Latar bagian roadmap dan kontak |
| `--sky-2` | `#e8f2ff` | Latar preview kartu |
| `--lilac` | `#e9eeff` | Latar preview kartu kedua |
| `--white` | `#ffffff` | Latar utama |
| `--display` | Archivo Black | Judul besar |
| `--text` | Inter | Teks isi |
| `--logo` | Poppins | Logo dan navigasi |
| `--badge` | Acme | Badge di hero |

Kalau ingin mengganti identitas visual, mulai dari token. Hindari mengganti warna satu per satu di banyak kelas.

## Konvensi kelas

Project memakai BEM sederhana:

```text
block
block__element
block--modifier
```

Contoh nyata:

| Kelas | Arti |
| --- | --- |
| `.card` | Blok kartu |
| `.card__title` | Judul di dalam kartu |
| `.card__preview--blue` | Variasi preview berwarna biru |
| `.rm-step` | Blok tahap roadmap |
| `.rm-step__num` | Label nomor tahap |
| `.rm-step__icon` | Ikon tahap |

Aturan praktis:

- Jangan membuat selector lebih dari tiga tingkat.
- Jangan memakai `!important` kecuali untuk prefers-reduced-motion.
- Jangan memberi style berdasarkan tag jika kelas sudah tersedia.
- Untuk state, pakai `is-` seperti `.is-active`, `.is-open`, `.is-fade-start`.

## Breakpoint

| Breakpoint | Perilaku |
| --- | --- |
| `> 1439px` | Kanvas desktop penuh, ukuran mengikuti desain 1440px |
| `<= 1439px` | Lebar section dibuat fleksibel, tinggi minimum dipertahankan |
| `<= 1180px` | Sidebar roadmap turun ke bawah daftar tahap |
| `<= 900px` | Layout satu kolom, header bertumpuk, kartu carousel menyesuaikan lebar layar |

Breakpoint ditulis di file area masing-masing, bukan di satu file global. Dengan begitu, mengubah roadmap tidak berisiko mengubah landing page.

## Font

Font dimuat dari Google Fonts di `apps/web/index.html`:

- **Archivo Black** untuk judul ekspresif,
- **Inter** untuk teks isi,
- **Poppins** untuk logo, navigasi, dan halaman roadmap,
- **Acme** untuk badge hero.

Kalau menambah ketebalan atau gaya baru, perbarui URL font di `index.html`. Jangan menambahkan `@import` di CSS karena memperlambat pemuatan awal.

## Gambar dan aset

Ada dua tempat aset:

| Tempat | Cara pakai | Contoh |
| --- | --- | --- |
| `apps/web/src/assets` | Dirujuk dari CSS dengan path relatif | `url("../assets/hero-bg.png")` |
| `apps/web/public/assets` | Dirujuk dari komponen lewat `asset()` | `asset("roadmap-web.png")` |

Kenapa dipisah:

- Gambar latar besar lebih rapi kalau diproses Vite lewat CSS,
- Ikon dan gambar roadmap lebih mudah diganti tanpa menyentuh CSS,
- `asset()` menghormati `base` Vite sehingga aman dipasang di subfolder.

Jangan menulis:

```tsx
<img src="/assets/roadmap-web.png" />
```

Pakai:

```tsx
<img src={asset("roadmap-web.png")} />
```

## Aksesibilitas

Yang sudah diterapkan:

- Setiap section punya `aria-labelledby` yang menunjuk judulnya.
- Gambar dekoratif memakai `alt=""` dan `aria-hidden` pada pembungkusnya.
- Tombol carousel punya `aria-label`.
- Indikator carousel bisa difokuskan dan diaktifkan dengan keyboard.
- Track carousel bisa digeser dengan panah kiri dan kanan.
- Menu aktif memakai `aria-current`.
- Ada `:focus-visible` dengan outline yang jelas.
- Animasi dimatikan saat pengguna memilih `prefers-reduced-motion`.

Yang perlu dijaga saat mengubah tampilan:

- Jangan menghapus `aria-label` dari tombol ikon.
- Jangan membuat teks abu-abu terlalu terang di atas putih.
- Jangan mengandalkan warna saja untuk menandai state.
- Pastikan urutan tab masuk akal.

## Motion

Transisi yang dipakai pendek, sekitar 0,18–0,25 detik, dan hanya untuk:

- perubahan posisi kartu,
- bayangan saat hover,
- garis bawah menu,
- perpindahan tombol sedikit ke atas.

Tidak ada animasi masuk yang rumit. Fokus utama tetap keterbacaan.

## Checklist sebelum mengumpulkan perubahan tampilan

- [ ] Warna memakai token, bukan nilai hex baru tanpa alasan.
- [ ] Kelas mengikuti BEM dan tidak menimpa area lain.
- [ ] Tampilan dicek di lebar 1440px, 1024px, dan 390px.
- [ ] Teks tidak terpotong dan tombol tetap bisa diklik.
- [ ] Fokus keyboard terlihat.
- [ ] Gambar memakai `asset()` atau path CSS yang benar.
- [ ] Tidak ada komentar di CSS atau TSX.
- [ ] `npm run check` lolos.
