import { site } from "@ncode/content";
import { ArrowIcon, IconSlot, LineBreaks } from "@ncode/ui";
import { SiteHeader } from "../layout/SiteHeader";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />

      <SiteHeader />

      <div className="hero__content">
        <p className="hero__badge">{site.hero.badge}</p>

        <h1 className="hero__title" id="hero-title">
          <LineBreaks lines={site.hero.title} />
        </h1>

        <a className="hero__cta" href={site.hero.cta.href}>
          {site.hero.cta.label}
          <IconSlot className="hero__cta-icon">
            <ArrowIcon />
          </IconSlot>
        </a>
      </div>
    </section>
  );
}
