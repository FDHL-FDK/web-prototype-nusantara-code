import { site } from "@ncode/content";
import { LineBreaks } from "@ncode/ui";
import aboutArt from "../../assets/about-art.png";
import { asset } from "../../lib/asset";

const featureIcons = {
  belajar: "icon-belajar.svg",
  kolaborasi: "icon-kolaborasi.svg",
  berkembang: "icon-berkembang.svg",
} as const;

export function About() {
  return (
    <section
      className="about"
      id="about"
      aria-labelledby="about-title"
      data-reveal="about"
    >
      <div className="about__art" aria-hidden="true">
        <img
          className="about__img"
          src={aboutArt}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="about__content">
        <p className="about__chip">{site.about.chip}</p>

        <h2 className="about__title" id="about-title">
          <LineBreaks lines={site.about.title} />
        </h2>

        <p className="about__desc">{site.about.description}</p>

        <ul className="about__features">
          {site.about.features.map((feature) => (
            <li key={feature.title}>
              <span
                className={`about__icon about__icon--${feature.icon} icon-slot`}
                aria-hidden="true"
              >
                <img
                  src={asset(featureIcons[feature.icon])}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <div>
                <strong>{feature.title}</strong>
                <p>{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <a className="about__cta" href={site.about.cta.href}>
          {site.about.cta.label}
        </a>
      </div>
    </section>
  );
}
