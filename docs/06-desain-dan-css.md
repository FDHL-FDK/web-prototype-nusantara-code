# 06: Desain dan CSS

## Prinsip styling

1. **Token dulu, nilai langsung belakangan.** Warna, font, gutter halaman, radius, dan bayangan utama didefinisikan di `tokens.css`.
2. **Satu file untuk satu area.** Tiap bagian punya CSS masing-masing supaya file tidak membengkak dan gampang diedit tanpa takut merusak section lain.
3. **Nama kelas mengikuti struktur (BEM sederhana).** Contohnya `.post__title` atau `.contact__topic`.
4. **Tampilan desktop terjaga, laptop & mobile tetap lega.** Ukuran tinggi dan spacing memakai `clamp()` serta `min()` supaya di layar laptop (misalnya `1366×768`) maupun ponsel (`390px`) konten tidak menempel ke tepi atau terlihat terlalu zoom.

## Urutan pemuatan CSS

`apps/web/src/main.tsx` memuat stylesheet dengan urutan berikut:

```text
tokens.css
header.css
hero.css
discover.css
about.css
services.css
blog.css
contact.css
footer.css
roadmap.css
blog-detail.css
```

Taruh CSS baru di file area yang sesuai (atau buat file baru dan impor di `main.tsx`), jangan mengimpor CSS acak dari dalam file komponen.

## Design token utama (`tokens.css`)

| Token | Nilai | Kegunaan |
| --- | --- | --- |
| `--blue` | `#0866f5` | Warna brand utama dan latar aksen |
| `--blue-deep` | `#0070c0` | Tombol CTA hero (kontras >= 4.5:1 dengan teks putih) |
| `--blue-text` | `#0657d6` | Teks/ikon biru di atas latar putih atau biru sangat muda |
| `--blue-soft-text` | `#f5f9ff` | Teks pendukung di atas latar `--blue` |
| `--navy` | `#102c58` | Teks judul dan isi utama |
| `--slate` | `#586b87` | Teks deskripsi |
| `--line` | `#dde7f5` | Border kartu |
| `--sky` | `#f2f7ff` | Latar blok roadmap, kontak, dan halaman subrute |
| `--sky-2` | `#e8f2ff` | Latar preview kartu pertama & chip tentang |
| `--lilac` | `#e9eeff` | Latar preview kartu kedua |
| `--white` | `#ffffff` | Latar utama halaman |
| `--page-gutter` | `clamp(16px, 2.8vw, 44px)` | Jarak kiri-kanan shell `.page` agar tidak mentok tepi layar |

## Breakpoint responsif

Setiap file CSS mengatur breakpoint-nya sendiri di bagian bawah file agar perubahan lokal tidak bocor ke halaman lain:

- **`1440px+`**: lebar penuh `.page` mencapai `1440px` dengan margin luar simetris.
- **`~960px`–`1439px` (laptop & tablet landscape)**: `--page-gutter` memberi ruang kiri-kanan yang jelas; tinggi hero menyesuaikan viewport (`calc(100svh - 56px)`) sehingga awan kanan-kiri dan tombol CTA tetap terlihat utuh tanpa terpotong; `.about` tetap dibatasi `min(1280px, 100%)`.
- **`<= 1120px` (tablet)**: sidebar roadmap turun ke bawah daftar tahap, `.services__grid` menjadi 1 kolom (di `<= 1080px`), dan `.blog__grid` berubah menjadi grid 2 kolom.
- **`<= 900px` / `<= 720px` (mobile)**: seluruh grid menyusun 1 kolom, header bertumpuk rapi, padding mengecil ke skala mobile.

## Ukuran ikon dan aset

- Ikon SVG pada bagian Tentang Komunitas (`.about__icon`) memakai kotak `40×40px` dengan `padding: 9px` supaya bentuk SVG di dalamnya punya ruang napas dan tidak menempel ke sudut kotak.
- Gambar latar CSS berada di `apps/web/src/assets`, sedangkan ikon dan ilustrasi komponen `<img>` berada di `apps/web/public/assets` dan diakses lewat `asset()`.

## Aksesibilitas yang dijaga

- Pairing warna teks penting diperiksa terhadap standar kontras WCAG AA (`>= 4.5:1` untuk teks normal, `>= 3:1` untuk teks besar).
- Elemen interaktif (tautan navigasi, tombol kontak, link kartu, dan dot carousel) memiliki area sentuh minimal `44×44px`.
- Semua kontrol dapat diakses lewat keyboard (`Tab`, `Enter`, `Space`, dan panah kiri/kanan pada carousel) dengan indikator `:focus-visible` yang jelas.
- Animasi transisi dinonaktifkan otomatis jika pengguna mengaktifkan `prefers-reduced-motion`.

## Checklist sebelum membuka PR tampilan

- [ ] Pakai token di `tokens.css` (jangan hardcode hex baru tanpa alasan).
- [ ] Cek tampilan di layar lebar (`1440px`), laptop (`1366×768`), tablet (`1024px`), dan mobile (`390px`).
- [ ] Pastikan tidak ada scroll horizontal dan tidak ada teks atau ikon yang terpotong.
- [ ] Pastikan fokus keyboard terlihat dan `npm run check` lolos.
