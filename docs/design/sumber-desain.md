# Sumber desain

Dokumen ini merangkum asal desain website dan pemetaan aset dari versi statis ke versi React. Gunanya supaya keputusan visual tidak hilang saat anggota tim berganti.

## Frame sumber

Desain awal dibuat di FigCraft pada frame `overlay roadmap` dengan tiga frame halaman:

| Halaman | ID frame |
| --- | --- |
| UI/UX | `60129542312` |
| Web Development | `60129542145` |
| Android Development | `55834575057` |

Setiap halaman roadmap terdiri dari:

- kartu `HOME` berukuran 1353 × 518 dengan radius 30 dan margin 44/46,
- daftar tahap `Frame 4` di posisi x 153, y 606,
- kartu penjelasan `Frame 7` di posisi x 1004, y 602,
- footer 1440 × 87 berwarna putih.

## Ukuran halaman

| Halaman | Tinggi desain |
| --- | --- |
| UI/UX Design | 1440 × 1774 |
| Web Development | 1440 × 1774 |
| Android Development | 1440 × 2100 |

## Roadmap UI/UX — desain awal

| Tahap | Judul | Deskripsi |
| --- | --- | --- |
| 01 | Pahami Dasar UI/UX Design | Pelajari konsep dasar UI/UX, prinsip desain, dan proses desain |
| 02 | Kuasai Tools Utama | Pelajari satu software desain antarmuka utama seperti Figma untuk membuat desain |
| 03 | User Research | Pahami cara meneliti dan memahami kebutuhan pengguna |
| 04 | Wireframing & Prototyping | Buat kerangka dan prototype desain yang interaktif |
| 05 | UI Design System | Pelajari cara membuat desain yang konsisten dan mudah digunakan |
| 06 | Testing | Uji desain, kumpulkan feedback, dan lakukan perbaikan |

Hero desain awal: “UI/UX DESIGN” dengan subjudul “Pelajari langkah demi langkah untuk menjadi UI/UX Designer yang handal!”.

Catatan: implementasi prototipe yang dimigrasikan memakai **empat tahap** dengan judul yang lebih ringkas. Sumber kebenaran saat ini adalah `packages/content/src/roadmaps.ts`. Kalau ingin kembali ke enam tahap desain awal, cukup ubah data di file itu.

## Roadmap Web Development — desain awal

| Tahap | Judul | Deskripsi |
| --- | --- | --- |
| 01 | HTML — Struktur Website | Mempelajari dasar HTML untuk membuat struktur halaman web, seperti judul, paragraf, gambar, tautan, dan formulir |
| 02 | CSS — Desain Website | Mempelajari cara mempercantik tampilan website dengan mengatur warna, ukuran, tata letak, dan desain responsif |
| 03 | JavaScript — Interaktivitas | Mempelajari JavaScript untuk membuat website lebih interaktif melalui variabel, fungsi, perulangan, DOM, dan pengelolaan data |
| 04 | Git & GitHub | Mempelajari cara mengelola perubahan kode, menyimpan proyek, membuat repository, dan berkolaborasi menggunakan GitHub |
| 05 | Backend Development | Mempelajari proses di balik website, seperti pengelolaan server, routing, REST API, autentikasi, dan pengolahan data |
| 06 | Database Management | Mempelajari cara menyimpan, mengelola, dan menghubungkan data menggunakan database seperti MySQL atau PostgreSQL |

Hero: “Web Development” dengan subjudul “Mulai dari dasar, hingga membangun aplikasi web yang keren!”.

Kartu samping:

- “Apa itu Roadmap Web Development?” — panduan belajar bertahap dari dasar hingga lanjut.
- “Belajar Secara Bertahap!” — mulai dari HTML, jangan terburu-buru.

## Roadmap Android Development — desain awal

| Tahap | Judul | Deskripsi |
| --- | --- | --- |
| 01 | Programming Fundamental | Dasar pemrograman sebelum membuat aplikasi Android: Kotlin, OOP, struktur data, algoritma |
| 02 | Development Tools | Android Studio, Android SDK, Git, emulator |
| 03 | Android Fundamentals | Activity, Fragment, Layout, Intent, lifecycle, dan pengelolaan data |
| 04 | UI & Navigation | Jetpack Compose, layout, komponen, navigasi |
| 05 | Architecture & Pattern | MVVM, ViewModel, Repository, Dependency Injection |
| 06 | Database & Networking | Menyimpan dan menghubungkan data dengan database |

Hero desain awal: “Android Development” dengan subjudul “Mulai dari dasar, hingga membangun aplikasi mobile yang interaktif!”.

Catatan: implementasi prototipe memakai empat tahap. Sumber kebenaran ada di `roadmaps.ts`.

## Pemetaan aset

Aset dari versi statis dipindahkan dan diganti nama agar konsisten.

| Aset lama | Lokasi baru | Dipakai untuk |
| --- | --- | --- |
| `image 2.png` | `apps/web/src/assets/hero-bg.png` | Latar hero landing page dan roadmap |
| `ytt.png` | `apps/web/src/assets/about-art.png` | Gambar bagian tentang kami |
| `Group 5.svg` | `apps/web/public/assets/icon-belajar.svg` | Ikon fitur Belajar |
| `Group 6.svg` | `apps/web/public/assets/icon-kolaborasi.svg` | Ikon fitur Berkolaborasi |
| `layer1.svg` | `apps/web/public/assets/icon-berkembang.svg` | Ikon fitur Berkembang Bersama |
| `ui ux.png` | `apps/web/public/assets/roadmap-uiux.png` | Kartu samping UI/UX |
| `web dev.png` | `apps/web/public/assets/roadmap-web.png` | Kartu samping Web |
| `Android Dev.png` | `apps/web/public/assets/roadmap-android.png` | Kartu samping Android |
| `belajar.png` | `apps/web/public/assets/roadmap-learn.png` | Kartu belajar di UI/UX dan Web |
| `Ilustrasi Pembelajaran Android Modern.png` | `apps/web/public/assets/roadmap-android-learn.png` | Kartu belajar Android |
| `memory_arrow-right-bold.svg` | dihapus dari aplikasi | Diganti `ArrowIcon` berbasis `currentColor` |

Aset desain lain yang tidak dipakai aplikasi disimpan di `assets/arsip` supaya tidak membebani build, tetapi tetap bisa dilihat kalau desain perlu diacu kembali.

## Ikon tahap roadmap

Ikon tahap sebelumnya ditulis sebagai SVG inline di dalam HTML. Saat migrasi, setiap ikon diekstrak menjadi file sendiri:

```text
apps/web/public/assets/roadmap/step-uiux-01.svg ... step-uiux-04.svg
apps/web/public/assets/roadmap/step-web-01.svg  ... step-web-06.svg
apps/web/public/assets/roadmap/step-android-01.svg ... step-android-04.svg
```

Keuntungannya:

- markup halaman roadmap menjadi ringkas,
- ikon bisa diganti tanpa menyentuh komponen,
- browser bisa menyimpan ikon di cache,
- tidak perlu lagi skrip yang memperbaiki `viewBox` setelah halaman dimuat.

## Token visual

| Peran | Nilai |
| --- | --- |
| Biru brand | `#0866f5` |
| Biru tombol hero | `#0083e0` |
| Navy teks utama | `#102c58` |
| Slate teks pendukung | `#586b87` |
| Garis | `#dde7f5` |
| Latar lembut | `#f2f7ff` |
| Latar preview | `#e8f2ff` |
| Latar preview kedua | `#e9eeff` |

Font:

- Archivo Black untuk judul ekspresif,
- Inter untuk teks isi,
- Poppins untuk logo, navigasi, dan halaman roadmap,
- Acme untuk badge hero.

Nilai lengkapnya ada di `apps/web/src/styles/tokens.css`.

## Prinsip yang dipertahankan

- Sudut membulat besar pada kartu dan hero.
- Kontras biru–putih sebagai identitas utama.
- Judul miring tebal untuk kesan energik.
- Kartu roadmap putih di atas latar biru muda.
- Navigasi sederhana tanpa menu bertingkat.
