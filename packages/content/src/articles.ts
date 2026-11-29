import type { BlogPost } from "./types";

export const articles: BlogPost[] = [
  {
    slug: "mulai-dari-proyek-kecil",
    eyebrow: "01 / PANDUAN MULAI",
    title: "Mulai dari satu proyek kecil yang selesai.",
    description:
      "Pilih satu fitur nyata yang bisa dicoba teman komunitas, bukan proyek besar yang berhenti di tengah jalan.",
    linkLabel: "Baca panduan",
    readTime: "3 menit baca",
    featured: true,
    sections: [
      {
        heading: "Batasi cakupan versi pertama",
        body: [
          "Kebanyakan pemula berhenti bukan karena materinya terlalu sulit, melainkan karena target awalnya terlalu besar. Sebelum membuka editor, tentukan satu tugas kecil yang benar-benar bisa selesai dalam beberapa hari.",
          "Contohnya: satu halaman profil, satu kalkulator biaya patungan, atau satu daftar tugas sederhana tanpa sistem akun yang rumit.",
        ],
      },
      {
        heading: "Uji bersama orang lain lebih cepat",
        body: [
          "Begitu versi paling dasar bisa berjalan, tunjukkan ke anggota komunitas lain. Masukan soal tombol yang membingungkan atau teks yang terlalu panjang jauh lebih berharga di awal daripada menyempurnakan animasi sendirian.",
        ],
      },
      {
        heading: "Catat apa yang dipelajari",
        body: [
          "Setelah selesai, tulis ringkasan singkat di README atau deskripsi pull request: apa masalahnya, apa yang dicoba, dan bagian mana yang masih ingin diperbaiki berikutnya.",
        ],
      },
    ],
  },
  {
    slug: "alur-git-dan-pull-request",
    eyebrow: "02 / KOLABORASI TIM",
    title: "Kenapa perubahan selalu lewat branch baru.",
    description:
      "Alur fork, buat branch, jalankan cek lokal, lalu minta review sebelum di-merge ke branch utama.",
    linkLabel: "Baca panduan",
    readTime: "4 menit baca",
    sections: [
      {
        heading: "Menjaga branch utama tetap siap deploy",
        body: [
          "Branch main di repo komunitas dipakai sebagai sumber yang selalu bersih dan siap build ke Cloudflare Workers. Karena itu, perubahan baru dikerjakan di branch terpisah agar pekerjaan yang belum selesai tidak mengganggu orang lain.",
        ],
      },
      {
        heading: "Langkah kerja yang disepakati tim",
        body: [
          "Mulai dengan membuat branch baru dari main memakai awalan seperti feat/, fix/, atau docs/. Setelah selesai mengubah file, jalankan npm run check untuk memastikan typecheck dan build Vite lolos.",
          "Buka pull request ke main dan sertakan tangkapan layar kalau mengubah tampilan. Setelah direview dan disetujui anggota lain, barulah perubahan digabung ke main.",
        ],
      },
    ],
  },
  {
    slug: "memilih-jalur-roadmap",
    eyebrow: "03 / JALUR BELAJAR",
    title: "Cara memilih roadmap yang pas untuk mulai.",
    description:
      "Ringkasan perbedaan fokus Web Development, UI/UX Design, dan Android Development supaya tidak bingung memilih.",
    linkLabel: "Baca panduan",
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
          "Semua jalur saling bertemu saat membangun proyek tim: desainer menyiapkan alur dan token warna, developer web atau Android membangun antarmukanya, lalu semuanya menguji bersama.",
        ],
      },
    ],
  },
];

export function findArticle(slug: string | undefined): BlogPost | undefined {
  return articles.find((article) => article.slug === slug);
}
