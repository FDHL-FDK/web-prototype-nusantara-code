import type { BlogPost } from "./types";

export const articles: BlogPost[] = [
  {
    slug: "mulai-dari-proyek-kecil",
    eyebrow: "Panduan mulai",
    title: "Mulai dari satu proyek kecil yang selesai.",
    description:
      "Pilih satu fitur nyata yang bisa dicoba teman komunitas, bukan proyek besar yang berhenti di tengah jalan.",
    linkLabel: "Baca panduan mulai",
    readTime: "3 menit baca",
    featured: true,
    sections: [
      {
        heading: "Batasi cakupan versi pertama",
        body: [
          "Kebanyakan pemula berhenti bukan karena materinya terlalu sulit, melainkan karena target awalnya terlalu besar. Sebelum membuka editor, tentukan satu tugas kecil yang benar-benar bisa selesai dalam beberapa hari.",
          "Contohnya: satu halaman profil, satu kalkulator biaya patungan, atau satu daftar catatan sederhana tanpa sistem akun yang rumit.",
        ],
      },
      {
        heading: "Uji bersama orang lain lebih cepat",
        body: [
          "Begitu versi paling dasar bisa berjalan, tunjukkan ke teman belajar. Masukan soal tombol yang membingungkan atau teks yang terlalu panjang jauh lebih berharga di awal daripada menyempurnakan animasi sendirian.",
        ],
      },
      {
        heading: "Catat apa yang dipelajari",
        body: [
          "Setelah selesai, tulis catatan belajar singkat: apa masalahnya, apa yang dicoba, dan bagian mana yang masih ingin disempurnakan berikutnya.",
        ],
      },
    ],
  },
  {
    slug: "belajar-kolaborasi-tim",
    eyebrow: "Kolaborasi tim",
    title: "Cara membagi peran saat mengerjakan proyek bersama.",
    description:
      "Langkah sederhana menyepakati target kecil, membagi tugas desain dan koding, serta rutin saling menguji hasil.",
    linkLabel: "Baca panduan kolaborasi",
    readTime: "4 menit baca",
    sections: [
      {
        heading: "Mulai dari satu target kecil yang disepakati",
        body: [
          "Sebelum membagi tugas, pastikan seluruh anggota kelompok memahami tujuan utama karya yang dibuat serta fitur apa yang menjadi prioritas minggu ini.",
        ],
      },
      {
        heading: "Bagi peran sesuai minat tiap anggota",
        body: [
          "Satu orang bisa merapikan alur dan rancangan tampilan, sementara anggota lain menyusun struktur kode, halaman web, atau layar aplikasi mobile secara paralel.",
          "Setiap kali satu bagian selesai, uji bersama agar masalah alur dan keterbacaan bisa langsung diperbaiki bersama.",
        ],
      },
    ],
  },
  {
    slug: "memilih-jalur-roadmap",
    eyebrow: "Jalur belajar",
    title: "Cara memilih roadmap yang pas untuk mulai.",
    description:
      "Ringkasan perbedaan fokus Web Development, UI/UX Design, dan Android Development supaya tidak bingung memilih.",
    linkLabel: "Baca panduan jalur",
    readTime: "3 menit baca",
    sections: [
      {
        heading: "Sesuaikan dengan hal yang paling ingin kamu bangun",
        body: [
          "Kalau kamu suka melihat hasil langsung di browser dan memahami bagaimana halaman, state, dan API saling terhubung, mulai dari roadmap Web Development.",
          "Kalau kamu tertarik meriset kebutuhan pengguna, menyusun alur layar, dan merapikan sistem komponen visual, pilih UI/UX Design. Kalau fokusmu aplikasi mobile di genggaman, mulai dari Android Development.",
        ],
      },
      {
        heading: "Ikuti bertahap, tidak perlu sekaligus",
        body: [
          "Semua jalur saling bertemu saat membangun karya tim: desainer menyiapkan alur dan tampilan, pengembang web atau Android membangun antarmukanya, lalu semuanya menguji bersama.",
        ],
      },
    ],
  },
];

export function findArticle(slug: string | undefined): BlogPost | undefined {
  return articles.find((article) => article.slug === slug);
}
