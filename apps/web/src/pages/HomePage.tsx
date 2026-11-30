import { site } from "@ncode/content";
import { usePageMeta } from "../hooks/usePageMeta";
import { useRevealInOut } from "../hooks/useRevealInOut";
import { About } from "../components/home/About";
import { Blog } from "../components/home/Blog";
import { Contact } from "../components/home/Contact";
import { Discover } from "../components/home/Discover";
import { Hero } from "../components/home/Hero";
import { Services } from "../components/home/Services";
import { SiteFooter } from "../components/layout/SiteFooter";

export function HomePage() {
  usePageMeta(site.title, site.description);
  useRevealInOut();

  return (
    <div className="page">
      <Hero />
      <Discover />
      <About />
      <Services />
      <Blog />
      <Contact />
      <SiteFooter />
    </div>
  );
}
