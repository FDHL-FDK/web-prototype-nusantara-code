# 11: Glosarium

Istilah teknis yang sering muncul di repo ini, disusun alfabetis. Kalau ada istilah lain yang belum tercatat, kamu bisa menambahkannya lewat Pull Request.

| Istilah | Arti singkat |
| --- | --- |
| **API** | Antarmuka untuk bertukar data antar program, misalnya antara frontend React dan backend Worker/CMS nanti. |
| **Aset** | File pendukung tampilan seperti gambar, ikon SVG, dan font. |
| **Branch** | Cabang kerja Git supaya kita bisa mengembangkan fitur/perbaikan tanpa menyentuh `main` langsung. |
| **Build** | Proses mengompilasi TypeScript dan membundel aplikasi menjadi file produksi siap deploy. |
| **Carousel** | Deretan kartu yang bisa digeser horizontal lewat tombol, dot indikator, atau keyboard. |
| **CI/CD** | Otomatisasi pengecekan kode pada PR (CI) dan deploy otomatis saat merge ke `main` (CD). |
| **Cloudflare Workers** | Platform serverless Cloudflare yang dipakai menjalankan Static Assets (dan nantinya API/CMS) di edge. |
| **Commit** | Catatan perubahan yang tersimpan di riwayat Git. |
| **Component** | Fungsi React yang mengembalikan elemen tampilan (JSX). |
| **CSS** | Bahasa untuk mengatur tata letak, warna, font, dan responsivitas halaman. |
| **Design token** | Variabel CSS di `tokens.css` untuk menyimpan warna, ukuran, radius, dan font standar. |
| **Fork** | Salinan repository ke akun GitHub sendiri untuk bekerja mandiri sebelum membuka PR ke repo utama atau deploy sendiri. |
| **Hook** | Fungsi React berawalan `use` untuk mengelola state, observer, atau efek samping. |
| **IntersectionObserver** | API browser untuk mendeteksi apakah suatu section sedang tampil di layar. |
| **Monorepo** | Satu repository yang menampung beberapa paket sekaligus (`apps/web`, `packages/content`, `packages/ui`). |
| **Props** | Data yang dikirim dari komponen induk ke komponen anak. |
| **Pull Request (PR)** | Permintaan untuk mereview dan menggabungkan perubahan dari branch kerja kita ke `main`. |
| **Route** | Pemetaan alamat URL (`/`, `/roadmap/:slug`, `/blog/:slug`) ke komponen halaman. |
| **SPA** | Single Page Application; perpindahan halaman berjalan di browser tanpa memuat ulang seluruh dokumen HTML. |
| **State** | Data internal komponen yang bisa berubah saat pengguna berinteraksi. |
| **Wrangler** | CLI resmi Cloudflare untuk menguji dan men-deploy proyek ke Cloudflare Workers. |
| **Workspace** | Paket di dalam monorepo yang dikelola npm dari root `package.json`. |
