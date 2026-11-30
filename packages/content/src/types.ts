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

export interface DiscoverScheduleItem {
  week: string;
  title: string;
  detail: string;
}

export interface DiscoverScheduleDetail {
  kind: "schedule";
  heading: string;
  weeks: DiscoverScheduleItem[];
}

export interface DiscoverChecklistItem {
  title: string;
  detail: string;
}

export interface DiscoverChecklistDetail {
  kind: "checklist";
  heading: string;
  items: DiscoverChecklistItem[];
}

export interface DiscoverRoleItem {
  role: string;
  summary: string;
}

export interface DiscoverTeamDetail {
  kind: "team";
  heading: string;
  roles: DiscoverRoleItem[];
  highlightTitle: string;
  highlightNote: string;
}

export type DiscoverTrackDetail =
  | DiscoverChecklistDetail
  | DiscoverTeamDetail
  | DiscoverScheduleDetail;

export interface DiscoverTrack {
  id: string;
  tabLabel: string;
  kicker: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  detail: DiscoverTrackDetail;
}

export interface DiscoverContent {
  title: string;
  description: string;
  tracks: DiscoverTrack[];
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
  cta: {
    label: string;
    href: string;
  };
}

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
}

export interface ServicesContent {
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
  title: string;
  description: string;
  posts: BlogPost[];
}

export interface ContactContent {
  title: string[];
  description: string[];
  question: string;
  topics: string[];
  channelUrl: string;
  channelLabel: string;
  copyButtonLabel: string;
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
