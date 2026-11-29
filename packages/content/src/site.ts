import type { SiteContent } from "./types";

export const site: SiteContent = {
  name: "Nusantara Code",
  title: "Nusantara Code — Connecting People Through Technology",
  description:
    "Nusantara Code — tempat orang bertemu ide: belajar hal baru, membangun proyek kecil, lalu membagikannya.",
  tagline: "Learn. Build. Connect.",
  nav: [
    { id: "home", label: "Beranda" },
    { id: "about", label: "Tentang Komunitas" },
    { id: "roadmap", label: "Roadmap" },
    { id: "contact", label: "Contact us" },
  ],
  hero: {
    badge: "Universitas Nusantara PGRI Kediri",
    title: ["Connecting People Through", "Technology."],
    cta: {
      label: "EXPLORE NOW",
      href: "#roadmap",
    },
  },
  discover: {
    eyebrow: "BEYOND THE CODE",
    title: "Learn. Build. Connect.",
    description: "A space to turn your curiosity into something real.",
    cards: [
      {
        id: "coding-lab",
        eyebrow: "01 / CODING LAB",
        title: "Learn by building.",
        description: [
          "From your first line to your next big idea.",
          "Explore, experiment, and grow together.",
        ],
        linkLabel: "Open the coding lab",
        href: "/roadmap/web-development",
        preview: {
          kind: "snippet",
          lines: [
            { index: "01", text: "Pick one useful task" },
            { index: "02", text: "Build a small version" },
            { index: "03", text: "Ask someone to try it" },
            { index: "04", text: "Share what you learned" },
          ],
        },
      },
      {
        id: "project-showcase",
        eyebrow: "02 / PROJECT SHOWCASE",
        title: "Small starts. Big impact.",
        description: [
          "A place for fresh ideas and things we make.",
          "Get inspired for your next project.",
        ],
        linkLabel: "Open the showcase",
        href: "/roadmap/uiux",
        preview: {
          kind: "board",
          title: "The next big thing",
          status: "In progress",
          milestones: [
            { label: "IDEATE", value: "Find a problem", tone: "ideate" },
            { label: "CREATE", value: "Make it happen", tone: "create" },
            { label: "LAUNCH", value: "Share your work", tone: "launch" },
          ],
        },
      },
      {
        id: "community",
        eyebrow: "03 / COMMUNITY",
        title: "Find your people.",
        description: [
          "Connect with curious minds.",
          "Learn, share, and build as a community.",
        ],
        linkLabel: "Read the community note",
        href: "/roadmap/android-development",
        preview: {
          kind: "statement",
          label: "GOOD IDEAS GET BETTER",
          title: ["Better,", "together."],
        },
      },
    ],
  },
  about: {
    chip: "</> TENTANG KAMI",
    title: ["Ruang belajar", "teknologi untuk Indonesia."],
    description:
      "Nusantara Code adalah tempat orang bertemu ide: belajar hal baru, membangun proyek kecil, lalu membagikannya. Kami percaya kemajuan digital tumbuh paling cepat saat dikerjakan bersama.",
    features: [
      {
        icon: "belajar",
        title: "Belajar",
        description: "Kelas singkat, tugas nyata, tanpa teori bertele-tele.",
      },
      {
        icon: "kolaborasi",
        title: "Berkolaborasi",
        description: "Temukan partner, bagikan repo, kerjakan bareng.",
      },
      {
        icon: "berkembang",
        title: "Berkembang Bersama",
        description: "Portofolio tumbuh dari umpan balik komunitas.",
      },
    ],
    cta: {
      label: "Lihat Roadmap",
      href: "#roadmap",
    },
  },
  services: {
    eyebrow: "WHAT WE DO",
    title: "Select Your Roadmap",
    description:
      "Explore your interests, follow your path, and turn learning into progress.",
    approach: {
      eyebrow: "A COLLABORATIVE APPROACH",
      title: ["Good ideas.", "Built right."],
      description:
        "We start with the why, explore the possibilities, and build with purpose.",
      steps: [
        "Discover the possibilities",
        "Design the experience",
        "Bring it to life",
      ],
      cta: {
        label: "Let’s talk about your idea",
        href: "#contact",
      },
    },
    items: [
      {
        number: "01",
        title: "Web development",
        description:
          "Fast, responsive websites that turn your ideas into a useful digital experience.",
        tags: ["Landing pages", "Web applications"],
        href: "/roadmap/web-development",
      },
      {
        number: "02",
        title: "UI/UX design",
        description:
          "Clear flows and thoughtful interfaces, shaped around the people who use them.",
        tags: ["User flows", "Interface design"],
        href: "/roadmap/uiux",
      },
      {
        number: "03",
        title: "Android development",
        description:
          "Purposeful mobile experiences that keep people connected wherever they go.",
        tags: ["Mobile apps", "Prototyping"],
        href: "/roadmap/android-development",
      },
    ],
  },
  blog: {
    eyebrow: "NOTES FROM THE JOURNEY / BLOG",
    title: "Ideas worth passing on.",
    posts: [
      {
        eyebrow: "01 / LEARNING",
        title: "Your first project starts small.",
        description:
          "A practical way to turn curiosity into a working first version.",
        linkLabel: "Read article",
        href: "#contact",
      },
      {
        eyebrow: "02 / BUILDING",
        title: "Make your work easy to understand.",
        description:
          "Show the problem, the process, and what you learned along the way.",
        linkLabel: "Read article",
        href: "#contact",
      },
      {
        eyebrow: "03 / COMMUNITY",
        title: "Better questions. Better together.",
        description:
          "Simple habits for learning and sharing with other curious minds.",
        linkLabel: "Read article",
        href: "#contact",
      },
    ],
  },
  contact: {
    eyebrow: "LET’S CONNECT / CONTACT",
    title: ["Your next idea", "starts with a conversation."],
    description: [
      "A website, an interface, or a mobile experience.",
      "Find a starting point and explore what comes next.",
    ],
    question: "What would you like to build?",
    buttonLabel: "Choose a project topic",
    topics: ["Website", "Interface / UI", "Mobile app", "Something else"],
    note: "Interactive preview only. No messages are sent.",
  },
  footer: {
    brand: "NUSANTARA CODE",
    tagline: "Learn. Build. Connect.",
    homeAction: "Back to top ↑",
    roadmapAction: "Back to homepage →",
  },
};
