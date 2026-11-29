import { site } from "@ncode/content";
import { ArrowIcon, Eyebrow, IconSlot, LineBreaks, SectionTitle } from "@ncode/ui";
import { Link } from "react-router-dom";

export function Services() {
  const { approach } = site.services;

  return (
    <section className="services" id="roadmap" aria-labelledby="services-title">
      <div className="services__head">
        <div className="services__heading">
          <Eyebrow>{site.services.eyebrow}</Eyebrow>
          <SectionTitle id="services-title" regular>
            {site.services.title}
          </SectionTitle>
        </div>
        <p className="services__desc">{site.services.description}</p>
      </div>

      <div className="services__grid">
        <article className="approach">
          <div className="approach__message">
            <p className="approach__eyebrow">{approach.eyebrow}</p>
            <h3 className="approach__title">
              <LineBreaks lines={approach.title} />
            </h3>
            <p className="approach__desc">{approach.description}</p>
          </div>

          <ul className="approach__steps">
            {approach.steps.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ul>

          <a className="approach__cta" href={approach.cta.href}>
            <span>{approach.cta.label}</span>
            <IconSlot className="approach__cta-icon" upRight>
              <ArrowIcon />
            </IconSlot>
          </a>
        </article>

        <ul className="service-list">
          {site.services.items.map((item) => (
            <li key={item.number}>
              <Link className="service" to={item.href}>
                <span className="service__n">{item.number}</span>
                <div className="service__body">
                  <h3 className="service__title">{item.title}</h3>
                  <p className="service__desc">{item.description}</p>
                  <p className="service__tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </p>
                </div>
                <IconSlot className="service__arrow" upRight>
                  <ArrowIcon />
                </IconSlot>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
