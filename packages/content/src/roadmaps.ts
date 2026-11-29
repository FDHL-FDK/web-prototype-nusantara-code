import type { Roadmap } from "./types";

export const roadmaps: Roadmap[] = [
  {
    slug: "uiux",
    label: "UI/UX Design",
    title: "UI/UX Design",
    subtitle:
      "Mulai dari memahami pengguna, hingga merancang antarmuka yang intuitif dan menarik!",
    steps: [
      {
        number: "TAHAP 01",
        title: "Design Thinking & User Research",
        description:
          "Memahami kebutuhan pengguna melalui empati, wawancara, user persona, dan perumusan masalah utama sebelum merancang solusi",
        icon: "roadmap/step-uiux-01.svg",
      },
      {
        number: "TAHAP 02",
        title: "User Flow & Wireframing",
        description:
          "Menyusun alur perjalanan pengguna dan membuat sketsa kerangka kasar (low-fidelity) untuk memetakan struktur halaman",
        icon: "roadmap/step-uiux-02.svg",
      },
      {
        number: "TAHAP 03",
        title: "Visual Design & Design System",
        description:
          "Mengatur tipografi, hierarki visual, palet warna, grid, serta komponen UI yang konsisten menggunakan Figma",
        icon: "roadmap/step-uiux-03.svg",
      },
      {
        number: "TAHAP 04",
        title: "Interactive Prototyping & Usability Testing",
        description:
          "Menghubungkan layar menjadi prototipe interaktif dan mengujinya langsung ke pengguna untuk mendapatkan umpan balik",
        icon: "roadmap/step-uiux-04.svg",
      },
    ],
    cards: [
      {
        title: "Apa itu Roadmap UI/UX Design?",
        text: "Panduan belajar bertahap untuk merancang produk digital yang mudah dipahami, nyaman digunakan, dan memecahkan masalah pengguna.",
        image: "roadmap-uiux.png",
        imageAlt: "Ilustrasi roadmap UI/UX design",
        tone: "light",
      },
      {
        title: "Fokus pada Pengguna!",
        text: "Desain yang baik bukan hanya indah dilihat, tetapi juga memudahkan pengguna mencapai tujuannya.",
        image: "roadmap-learn.png",
        imageAlt: "Ilustrasi belajar UI/UX design",
        tone: "blue",
      },
    ],
  },
  {
    slug: "web-development",
    label: "Web Development",
    title: "Web Development",
    subtitle:
      "Mulai dari dasar, hingga membangun aplikasi web yang keren!",
    steps: [
      {
        number: "TAHAP 01",
        title: "HTML — Struktur Website",
        description:
          "Mempelajari dasar HTML untuk membuat struktur halaman web, seperti judul, paragraf, gambar, tautan, dan formulir",
        icon: "roadmap/step-web-01.svg",
      },
      {
        number: "TAHAP 02",
        title: "CSS — Desain Website",
        description:
          "Mempelajari cara mempercantik tampilan website dengan mengatur warna, ukuran, tata letak, dan desain responsif",
        icon: "roadmap/step-web-02.svg",
      },
      {
        number: "TAHAP 03",
        title: "JavaScript — Interaktivitas",
        description:
          "Mempelajari JavaScript untuk membuat website lebih interaktif melalui variabel, fungsi, perulangan, DOM, dan pengelolaan data",
        icon: "roadmap/step-web-03.svg",
      },
      {
        number: "TAHAP 04",
        title: "Git & GitHub",
        description:
          "Mempelajari cara mengelola perubahan kode, menyimpan proyek, membuat repository, dan berkolaborasi menggunakan GitHub",
        icon: "roadmap/step-web-04.svg",
      },
      {
        number: "TAHAP 05",
        title: "Backend Development",
        description:
          "Mempelajari proses di balik website, seperti pengelolaan server, routing, REST API, autentikasi, dan pengolahan data",
        icon: "roadmap/step-web-05.svg",
      },
      {
        number: "TAHAP 06",
        title: "Database Management",
        description:
          "Mempelajari cara menyimpan, mengelola, dan menghubungkan data menggunakan database seperti MySQL atau PostgreSQL",
        icon: "roadmap/step-web-06.svg",
      },
    ],
    cards: [
      {
        title: "Apa itu Roadmap Web Development?",
        text: "Panduan belajar yang disusun secara bertahap untuk membantu kamu memahami proses membangun website dari dasar hingga tingkat lanjut.",
        image: "roadmap-web.png",
        imageAlt: "Ilustrasi roadmap web development",
        tone: "light",
      },
      {
        title: "Belajar Secara Bertahap!",
        text: "Mulailah dari HTML, pahami setiap materi, dan jangan terburu-buru menuju tahap berikutnya.",
        image: "roadmap-learn.png",
        imageAlt: "Ilustrasi belajar web development",
        tone: "blue",
      },
    ],
  },
  {
    slug: "android-development",
    label: "Android Development",
    title: "Android Development",
    subtitle:
      "Mulai dari dasar pemrograman mobile, hingga membangun aplikasi Android siap pakai!",
    steps: [
      {
        number: "TAHAP 01",
        title: "Dasar Kotlin & OOP",
        description:
          "Mempelajari sintaks Kotlin, tipe data, null-safety, fungsi, serta konsep Object-Oriented Programming sebagai fondasi Android",
        icon: "roadmap/step-android-01.svg",
      },
      {
        number: "TAHAP 02",
        title: "Android Studio & UI Layout",
        description:
          "Mengenal struktur proyek Android Studio, lifecycle Activity/Fragment, serta merancang antarmuka dengan XML atau Jetpack Compose",
        icon: "roadmap/step-android-02.svg",
      },
      {
        number: "TAHAP 03",
        title: "Networking & REST API",
        description:
          "Menghubungkan aplikasi Android ke server menggunakan Retrofit, parsing JSON, dan pemrograman asinkron dengan Coroutines",
        icon: "roadmap/step-android-03.svg",
      },
      {
        number: "TAHAP 04",
        title: "Local Storage & App Architecture",
        description:
          "Menyimpan data lokal dengan Room Database dan menerapkan arsitektur MVVM agar kode mudah dirawat dan diuji",
        icon: "roadmap/step-android-04.svg",
      },
    ],
    cards: [
      {
        title: "Apa itu Roadmap Android Development?",
        text: "Panduan terstruktur untuk mempelajari pengembangan aplikasi mobile berbasis Android dari dasar hingga siap dipublikasikan.",
        image: "roadmap-android.png",
        imageAlt: "Ilustrasi roadmap Android development",
        tone: "light",
      },
      {
        title: "Bangun Proyek Nyata!",
        text: "Praktikkan setiap materi dengan membuat aplikasi kecil secara bertahap agar pemahaman semakin kuat.",
        image: "roadmap-android-learn.png",
        imageAlt: "Ilustrasi belajar Android development",
        tone: "blue",
      },
    ],
  },
];

export function findRoadmap(slug: string | undefined): Roadmap | undefined {
  return roadmaps.find((roadmap) => roadmap.slug === slug);
}
