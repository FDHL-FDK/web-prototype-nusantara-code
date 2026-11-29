import { site } from "@ncode/content";
import { ArrowIcon, Eyebrow, IconSlot, SectionTitle, cx } from "@ncode/ui";
import { useCarousel } from "../../hooks/useCarousel";
import { DiscoverCard } from "./DiscoverCard";

const pad = (value: number) => String(value).padStart(2, "0");

export function Discover() {
  const { cards } = site.discover;
  const { trackRef, index, fadeStart, fadeEnd, scrollTo, step, handleKeyDown } =
    useCarousel(cards.length);

  return (
    <section className="discover" id="discover" aria-labelledby="discover-title">
      <div className="discover__head">
        <div className="discover__intro">
          <Eyebrow>{site.discover.eyebrow}</Eyebrow>
          <SectionTitle id="discover-title">{site.discover.title}</SectionTitle>
          <p className="section__desc">{site.discover.description}</p>
        </div>

        <div className="carousel-controls">
          <button
            className="round-btn"
            type="button"
            onClick={() => step(-1)}
            aria-label="Kartu sebelumnya"
          >
            <IconSlot className="round-btn__icon" flipped>
              <ArrowIcon />
            </IconSlot>
          </button>
          <button
            className="round-btn round-btn--primary"
            type="button"
            onClick={() => step(1)}
            aria-label="Kartu berikutnya"
          >
            <IconSlot className="round-btn__icon">
              <ArrowIcon />
            </IconSlot>
          </button>
        </div>
      </div>

      <div
        className={cx(
          "carousel",
          fadeStart && "is-fade-start",
          fadeEnd && "is-fade-end"
        )}
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Gulungan kartu"
        onKeyDown={handleKeyDown}
      >
        {cards.map((card) => (
          <DiscoverCard key={card.id} card={card} />
        ))}
      </div>

      <div className="carousel-position">
        <div className="dots">
          {cards.map((card, position) => (
            <button
              key={card.id}
              className={cx("dot", position === index && "is-active")}
              type="button"
              onClick={() => scrollTo(position)}
              aria-label={`Ke kartu ${position + 1}`}
              aria-current={position === index ? "true" : undefined}
            />
          ))}
        </div>
        <p className="carousel-count" aria-live="polite">
          {pad(index + 1)} / {pad(cards.length)}
        </p>
      </div>
    </section>
  );
}
