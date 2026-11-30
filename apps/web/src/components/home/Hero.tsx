import { site } from "@ncode/content";
import { LineBreaks } from "@ncode/ui";
import { SiteHeader } from "../layout/SiteHeader";

export function Hero() {
  const badge = site.hero.badge.trim();

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />

      <SiteHeader />

      <div className="hero__content">
        {badge ? <p className="hero__badge">{badge}</p> : null}

        <h1 className="hero__title" id="hero-title">
          <LineBreaks lines={site.hero.title} />
        </h1>

        <a className="hero__cta" href={site.hero.cta.href}>
          {site.hero.cta.label}
        </a>
      </div>
    </section>
  );
}
