import { site } from "@ncode/content";
import { Link } from "react-router-dom";

interface SiteFooterProps {
  variant?: "home" | "roadmap";
}

export function SiteFooter({ variant = "home" }: SiteFooterProps) {
  const isRoadmap = variant === "roadmap";

  return (
    <footer className="site-footer">
      <Link className="site-footer__brand" to="/">
        {site.footer.brand}
      </Link>
      <p className="site-footer__tagline">{site.footer.tagline}</p>
      {isRoadmap ? (
        <Link className="site-footer__copy" to="/#home">
          {site.footer.roadmapAction}
        </Link>
      ) : (
        <a className="site-footer__copy" href="#home">
          {site.footer.homeAction}
        </a>
      )}
    </footer>
  );
}
