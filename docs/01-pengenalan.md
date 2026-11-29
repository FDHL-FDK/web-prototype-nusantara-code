# 01 — Pengenalan

## Apa yang sedang kita bangun

Nusantara Code adalah website komunitas belajar teknologi. Isinya bukan katalog produk, tapi ajakan untuk belajar bersama: memilih roadmap, mengerjakan proyek kecil, dan membagikan hasilnya.

Website ini punya dua jenis halaman:

1. **Landing page** yang menceritakan komunitas, menampilkan kartu kegiatan, roadmap, catatan blog, dan kontak.
2. **Halaman roadmap** untuk tiga jalur belajar: UI/UX Design, Web Development, dan Android Development.

## Kenapa sekarang berbentuk monorepo React

Versi pertama website ini berupa HTML, CSS, dan JavaScript statis. Cara itu cepat untuk prototipe, tetapi mulai terasa sempit ketika:

- teks yang sama dipakai di beberapa tempat,
- komponen header dan footer harus disalin ke setiap halaman,
- perubahan kecil di satu halaman berisiko merusak halaman lain,
- anggota baru bingung mana sumber data yang benar.

React membantu memecah tampilan menjadi komponen. Monorepo membantu memisahkan **konten**, **komponen bersama**, dan **aplikasi** tanpa harus membuat tiga repository terpisah.

## Tujuan belajar

Repo ini sengaja dibuat seperti project tim kecil. Siapa pun yang bergabung diharapkan bisa belajar:

- membaca struktur project sebelum menulis kode,
- memisahkan data dari tampilan,
- membuat komponen yang bisa dipakai ulang,
- memakai Git dan pull request dengan rapi,
- menulis dokumentasi sebagai bagian dari pekerjaan, bukan tambahan.

## Prinsip kerja

1. **Satu sumber kebenaran untuk teks.** Semua copy ada di `packages/content`.
2. **Komponen kecil, halaman tipis.** Halaman merangkai komponen, bukan menampung semua logika.
3. **Styling mengikuti struktur.** Setiap area punya file CSS sendiri dan memakai token warna yang sama.
4. **Kode menjelaskan dirinya lewat nama.** Tidak ada komentar di kode; penjelasan masuk ke dokumentasi.
5. **Perubahan kecil dan bisa direview.** Satu pull request menyelesaikan satu hal dengan jelas.

## Peta repo dalam satu menit

```text
apps/web          aplikasi React yang dijalankan pengunjung
packages/content  teks landing page dan data tiga roadmap
packages/ui       komponen kecil: ikon, judul, eyebrow, line break
docs              dokumentasi yang sedang kamu baca
assets/arsip      aset desain lama, tidak dipakai aplikasi
```

## Istilah yang akan sering muncul

| Istilah | Arti singkat |
| --- | --- |
| Workspace | Satu folder paket yang dikelola npm dari root repo |
| Paket | Folder dengan `package.json` sendiri, misalnya `@ncode/content` |
| Komponen | Fungsi React yang mengembalikan tampilan |
| Hook | Fungsi React berawalan `use` untuk logika yang bisa dipakai ulang |
| Route | Alamat URL yang dipetakan ke halaman |
| Design token | Variabel CSS untuk warna, font, radius, dan bayangan |
| SPA | Single Page Application, halaman berpindah tanpa reload penuh |

## Setelah membaca ini

Lanjut ke [03 — Memulai](03-memulai.md) untuk menjalankan project, lalu [04 — Struktur folder](04-struktur-folder.md) sebelum menambah file baru.
