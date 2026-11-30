import { findRoadmap, site } from "@ncode/content";
import { ArrowIcon, IconSlot, LineBreaks, SectionTitle } from "@ncode/ui";
import { Link } from "react-router-dom";

export function Services() {
  const { approach } = site.services;

  return (
    <section
      className="services"
      id="roadmap"
      aria-labelledby="services-title"
      data-reveal="services"
    >
      <div className="services__head">
        <SectionTitle id="services-title">{site.services.title}</SectionTitle>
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

          <a className="approach__cta" href={approach.cta.href}>
            <span>{approach.cta.label}</span>
          </a>
        </article>

        <ul className="service-list">
          {site.services.items.map((item) => {
            const roadmap = findRoadmap(item.slug);
            const stageCount = roadmap ? `${roadmap.steps.length} tahap belajar` : null;

            return (
              <li className="services__list-item" key={item.slug}>
                <Link className="service" to={item.href}>
                  <div className="service__body">
                    {stageCount && <p className="service__stages">{stageCount}</p>}
                    <h3 className="service__title">{item.title}</h3>
                    <p className="service__desc">{item.description}</p>
                    <p className="service__tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </p>
                  </div>
                  <IconSlot className="service__arrow">
                    <ArrowIcon />
                  </IconSlot>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
