# 08 — Kontribusi

Dokumen ini adalah kesepakatan kerja tim. Tujuannya bukan birokrasi, tapi supaya perubahan kecil tetap mudah diperiksa dan tidak saling bertabrakan.

## Sebelum mulai

1. Jalankan project sesuai [03 — Memulai](03-memulai.md).
2. Baca [04 — Struktur folder](04-struktur-folder.md) supaya tahu file mana yang harus disentuh.
3. Pilih satu pekerjaan kecil. Satu pull request sebaiknya menyelesaikan satu hal.
4. Kalau pekerjaannya besar, diskusikan dulu di issue atau grup komunitas.

## Alur Git

### 1. Perbarui branch utama

```bash
git switch main
git pull
```

### 2. Buat branch baru

Gunakan awalan yang menjelaskan jenis pekerjaan:

| Awalan | Dipakai untuk | Contoh |
| --- | --- | --- |
| `feat/` | Fitur baru | `feat/roadmap-data-science` |
| `fix/` | Perbaikan bug | `fix/carousel-mobile` |
| `docs/` | Dokumentasi | `docs/panduan-kontribusi` |
| `refactor/` | Rapi-rapi tanpa mengubah perilaku | `refactor/header-nav` |
| `chore/` | Alat, dependensi, konfigurasi | `chore/update-vite` |

Contoh:

```bash
git switch -c feat/roadmap-data-science
```

### 3. Kerjakan perubahan

Simpan perubahan kecil dan sering. Jalankan aplikasi sambil bekerja.

### 4. Periksa sebelum commit

```bash
npm run check
```

Kalau gagal, perbaiki dulu. Jangan commit kode yang belum lolos typecheck.

### 5. Commit

Format commit:

```text
jenis(area): ringkasan singkat
```

Contoh:

```text
feat(content): tambah roadmap data science
fix(carousel): hentikan kartu di tengah pada layar kecil
docs(readme): jelaskan perintah npm run check
refactor(ui): pindahkan tombol panah ke paket ui
```

Aturan ringkasan:

- huruf kecil di awal,
- tanpa titik di akhir,
- menjelaskan hasil, bukan proses,
- maksimal sekitar 72 karakter.

### 6. Push dan buat pull request

```bash
git push -u origin feat/roadmap-data-science
```

Buka pull request ke `main`.

## Isi pull request yang baik

Gunakan judul yang sama jelasnya dengan commit. Di deskripsi, tulis:

1. **Apa yang berubah** — satu paragraf.
2. **Kenapa** — masalah atau kebutuhan yang diselesaikan.
3. **Cara menguji** — langkah singkat yang bisa diikuti reviewer.
4. **Screenshot** — wajib untuk perubahan tampilan, sertakan versi desktop dan mobile.
5. **Catatan** — hal yang belum selesai atau keputusan yang perlu didiskusikan.

Contoh:

```text
Menambahkan roadmap Data Science ke halaman roadmap.

Alasan:
Komunitas membutuhkan jalur belajar data yang terpisah dari web.

Cara menguji:
1. Jalankan npm run dev.
2. Buka /roadmap/data-science.
3. Pastikan empat tahap dan dua kartu tampil.
4. Cek lebar 390px.

Catatan:
Ikon tahap keempat masih memakai placeholder.
```

## Review

Reviewer membaca kode, bukan hanya percaya pada deskripsi. Yang dicari:

- apakah perubahan sesuai tujuan,
- apakah file diletakkan di tempat yang benar,
- apakah ada teks yang seharusnya masuk paket konten,
- apakah ada komentar yang seharusnya masuk dokumentasi,
- apakah tampilan aman di mobile,
- apakah `npm run check` lolos.

Cara memberi masukan:

- Tandai apakah komentar bersifat **wajib** atau **saran**.
- Jelaskan alasannya, bukan hanya “ganti ini”.
- Puji keputusan yang sudah baik; review bukan hanya daftar kesalahan.
- Kalau ada dua pendekatan yang sama-sama masuk akal, bahas singkat lalu putuskan.

Cara menerima masukan:

- Jangan langsung setuju hanya karena diminta. Pahami alasannya.
- Kalau tidak setuju, jelaskan pertimbangan teknisnya.
- Perubahan yang sudah disepakati dikerjakan di branch yang sama, lalu push ulang.

## Standar kode

### Tanpa komentar

Kode tidak memakai komentar. Kalau sebuah bagian sulit dipahami:

1. perbaiki nama variabel atau fungsi,
2. pecah fungsi yang terlalu panjang,
3. tulis penjelasan di `docs/` atau deskripsi pull request.

Pengecualian hanya untuk directive alat seperti `@ts-expect-error`, dan itu pun harus dihindari kalau ada jalan lain.

### TypeScript

- Jangan memakai `any`. Kalau tipe belum jelas, pakai `unknown` lalu persempit.
- Impor tipe memakai `import type`.
- Jangan membiarkan variabel atau parameter yang tidak dipakai.
- Manfaatkan tipe dari `@ncode/content`; jangan mendefinisikan ulang bentuk data.

### React

- Satu komponen satu tanggung jawab.
- Hook dipanggil di level atas, tidak di dalam kondisi.
- Jangan menyalin data ke state kalau bisa dihitung saat render.
- `key` harus stabil, bukan indeks array yang bisa berubah.
- Efek samping hanya untuk hal di luar React: observer, event listener, judul dokumen.

### CSS

- Gunakan token dari `tokens.css`.
- Ikuti BEM sederhana.
- Jangan menambah `!important`.
- Jangan memuat CSS dari komponen; tambahkan ke file area yang sesuai.

### Konten

- Teks ada di `packages/content`.
- Jangan menaruh JSX di paket konten.
- Jaga konsistensi istilah dan ejaan.

## Definisi selesai

Sebuah pekerjaan dianggap selesai kalau:

- [ ] Perubahan sesuai tujuan pull request.
- [ ] Tidak ada komentar baru di kode.
- [ ] `npm run check` lolos.
- [ ] Tampilan dicek di desktop dan mobile jika menyentuh UI.
- [ ] Tidak ada `console.log` yang tertinggal.
- [ ] Dokumentasi diperbarui jika perilaku atau struktur berubah.
- [ ] Pull request sudah direview minimal satu anggota lain.

## Jangan commit hal ini

- `node_modules`
- `apps/web/dist`
- file `.env` berisi rahasia
- screenshot sementara
- file editor pribadi
- aset besar yang tidak dipakai

Semuanya sudah diatur di `.gitignore`, tapi tetap periksa `git status` sebelum commit.

## Menyelesaikan konflik

Kalau branch utama berubah saat kamu bekerja:

```bash
git fetch origin
git rebase origin/main
```

Selesaikan konflik satu per satu, jalankan `npm run check`, lalu lanjutkan rebase. Kalau ragu, minta bantuan sebelum memaksa push.

## Setelah pull request digabung

```bash
git switch main
git pull
git branch -d feat/nama-branch
```

Hapus branch remote kalau sudah tidak dipakai.

## Budaya kerja

- Pertanyaan sederhana tetap dihargai.
- Tidak ada yang dianggap “sudah seharusnya tahu”.
- Perubahan kecil lebih cepat masuk daripada perubahan besar yang menggantung.
- Dokumentasi adalah bagian dari pekerjaan, bukan beban tambahan.
