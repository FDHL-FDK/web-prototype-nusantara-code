import { site } from "@ncode/content";
import { cx } from "@ncode/ui";
import { Link } from "react-router-dom";
import { useActiveSection } from "../../hooks/useActiveSection";

const sectionIds = site.nav.map((item) => item.id);

interface SiteHeaderProps {
  variant?: "home" | "roadmap";
}

export function SiteHeader({ variant = "home" }: SiteHeaderProps) {
  const isRoadmap = variant === "roadmap";
  const activeSection = useActiveSection(sectionIds, !isRoadmap);

  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="Nusantara Code — beranda">
        NUSANTARA CODE
      </Link>
      <nav className="site-nav" aria-label="Navigasi utama">
        {site.nav.map((item) => {
          const isActive = !isRoadmap && activeSection === item.id;
          const current = isRoadmap
            ? item.id === "roadmap"
              ? "page"
              : undefined
            : isActive
              ? "location"
              : undefined;

          return (
            <Link
              key={item.id}
              to={isRoadmap ? `/#${item.id}` : `#${item.id}`}
              className={cx(isActive && "is-active")}
              aria-current={current}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
