import { findRoadmap, roadmaps } from "@ncode/content";
import { Link, useParams } from "react-router-dom";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { usePageMeta } from "../hooks/usePageMeta";
import { asset } from "../lib/asset";
import { NotFoundPage } from "./NotFoundPage";

export function RoadmapPage() {
  const { slug } = useParams();
  const roadmap = findRoadmap(slug);

  usePageMeta(
    roadmap ? `${roadmap.title} Roadmap — Nusantara Code` : "Halaman tidak ditemukan — Nusantara Code",
    roadmap?.subtitle
  );

  if (!roadmap) {
    return <NotFoundPage />;
  }

  return (
    <div className="roadmap-page">
      <main>
        <section className="rm-hero" aria-labelledby="rm-title">
          <div className="rm-hero__bg" aria-hidden="true" />

          <SiteHeader variant="roadmap" />

          <h1 className="rm-hero__title" id="rm-title">
            {roadmap.title}
          </h1>
          <p className="rm-hero__sub">{roadmap.subtitle}</p>
        </section>

        <div className="rm-body">
          <ol className="rm-steps">
            {roadmap.steps.map((step) => (
              <li className="rm-step" key={step.number}>
                <span className="rm-step__icon" aria-hidden="true">
                  <img
                    src={asset(step.icon)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <div>
                  <span className="rm-step__num">{step.number}</span>
                  <h2 className="rm-step__title">{step.title}</h2>
                  <p className="rm-step__desc">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="rm-side">
            {roadmap.cards.map((card) => (
              <article
                className={card.tone === "blue" ? "rm-card rm-card--blue" : "rm-card"}
                key={card.title}
              >
                <img
                  className="rm-card__img"
                  src={asset(card.image)}
                  alt={card.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="rm-card__head">
                  <h2 className="rm-card__title">{card.title}</h2>
                </div>
                {card.tone === "blue" ? (
                  <div className="rm-card__body">
                    <p>{card.text}</p>
                  </div>
                ) : (
                  <p className="rm-card__text">{card.text}</p>
                )}
              </article>
            ))}
          </aside>
        </div>

        <nav className="rm-switch" aria-label="Lihat roadmap lain">
          {roadmaps.map((item) => (
            <Link
              key={item.slug}
              to={`/roadmap/${item.slug}`}
              aria-current={item.slug === roadmap.slug ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </main>

      <SiteFooter variant="roadmap" />
    </div>
  );
}
