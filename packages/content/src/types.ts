export interface NavItem {
  id: string;
  label: string;
}

export interface HeroContent {
  badge: string;
  title: string[];
  cta: {
    label: string;
    href: string;
  };
}

export interface DiscoverSnippetPreview {
  kind: "snippet";
  lines: {
    index: string;
    text: string;
  }[];
}

export interface DiscoverBoardPreview {
  kind: "board";
  title: string;
  status: string;
  milestones: {
    label: string;
    value: string;
    tone: "ideate" | "create" | "launch";
  }[];
}

export interface DiscoverStatementPreview {
  kind: "statement";
  label: string;
  title: string[];
}

export type DiscoverPreview =
  | DiscoverSnippetPreview
  | DiscoverBoardPreview
  | DiscoverStatementPreview;

export interface DiscoverCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string[];
  linkLabel: string;
  href: string;
  preview: DiscoverPreview;
}

export interface DiscoverContent {
  eyebrow: string;
  title: string;
  description: string;
  cards: DiscoverCard[];
}

export interface AboutFeature {
  icon: "belajar" | "kolaborasi" | "berkembang";
  title: string;
  description: string;
}

export interface AboutContent {
  chip: string;
  title: string[];
  description: string;
  features: AboutFeature[];
  cta: {
    label: string;
    href: string;
  };
}

export interface ApproachContent {
  eyebrow: string;
  title: string[];
  description: string;
  steps: string[];
  cta: {
    label: string;
    href: string;
  };
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
}

export interface ServicesContent {
  eyebrow: string;
  title: string;
  description: string;
  approach: ApproachContent;
  items: ServiceItem[];
}

export interface BlogArticleSection {
  heading: string;
  body: string[];
}

export interface BlogPost {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
  readTime: string;
  featured?: boolean;
  sections: BlogArticleSection[];
}

export interface BlogContent {
  eyebrow: string;
  title: string;
  posts: BlogPost[];
}

export interface ContactContent {
  eyebrow: string;
  title: string[];
  description: string[];
  question: string;
  topics: string[];
  channelUrl: string;
  channelLabel: string;
  copyButtonLabel: string;
  pendingLabel: string;
  note: string;
}

export interface FooterContent {
  brand: string;
  tagline: string;
  homeAction: string;
  roadmapAction: string;
}

export interface SiteContent {
  name: string;
  title: string;
  description: string;
  tagline: string;
  nav: NavItem[];
  hero: HeroContent;
  discover: DiscoverContent;
  about: AboutContent;
  services: ServicesContent;
  blog: BlogContent;
  contact: ContactContent;
  footer: FooterContent;
}

export interface RoadmapStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface RoadmapCard {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  tone: "light" | "blue";
}

export interface Roadmap {
  slug: string;
  label: string;
  title: string;
  subtitle: string;
  steps: RoadmapStep[];
  cards: [RoadmapCard, RoadmapCard];
}
