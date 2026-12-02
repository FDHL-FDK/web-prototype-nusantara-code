import type { IdeaItem } from "./types";

export const ideas: IdeaItem[] = [
  {
    slug: "playground-latihan-web",
    title: "Playground latihan web di browser",
    problem:
      "Pemula sering berhenti di langkah instalasi sebelum sempat mencoba HTML, CSS, dan JavaScript. Materi roadmap juga belum punya tempat latihan langsung.",
    proposedSolution:
      "Editor kode multi-file sederhana dengan live preview dan panel console, dimulai dari iframe sandbox tanpa backend. Snippet bisa dibagikan lewat tautan setelah tahap penyimpanan siap.",
    stage: "dibangun",
    progress: 60,
    neededRoles: ["UI/UX Design", "Frontend"],
    suggestedStack: ["React", "TypeScript", "CodeMirror 6"],
    proposer: {
      name: "Tim Nusantara Code",
    },
    discussionUrl:
      "https://github.com/divodin/web-prototype-nusantara-code/issues",
    previewUrl: "/playground",
  },
  {
    slug: "cms-komunitas-ringan",
    title: "CMS komunitas ringan di Cloudflare Workers",
    problem:
      "Memperbarui ide, proyek, dan catatan komunitas masih lewat pull request. Pengurus butuh cara mengelola konten tanpa membuka editor setiap kali ada perubahan kecil.",
    proposedSolution:
      "Panel admin kecil di atas Cloudflare Workers, D1, dan R2: moderasi ide, pembaruan status proyek, unggah gambar, dan pengaturan kontak situs dengan autentikasi GitHub.",
    stage: "usulan",
    neededRoles: ["Backend", "Frontend", "UI/UX Design"],
    suggestedStack: ["Cloudflare Workers", "D1", "R2", "React"],
    proposer: {
      name: "Tim Nusantara Code",
    },
  },
];
