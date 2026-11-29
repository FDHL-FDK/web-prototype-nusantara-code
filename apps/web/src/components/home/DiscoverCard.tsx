import type { DiscoverCard as DiscoverCardContent } from "@ncode/content";
import { ArrowIcon, IconSlot, LineBreaks } from "@ncode/ui";
import { Link } from "react-router-dom";

interface DiscoverCardProps {
  card: DiscoverCardContent;
}

export function DiscoverCard({ card }: DiscoverCardProps) {
  const { preview } = card;

  return (
    <article className="card">
      {preview.kind === "snippet" ? (
        <div className="card__preview card__preview--sky">
          <div className="snippet">
            {preview.lines.map((line) => (
              <p key={line.index}>
                <span className="snippet__index">{line.index}</span>
                {line.text}
              </p>
            ))}
          </div>
        </div>
      ) : null}

      {preview.kind === "board" ? (
        <div className="card__preview card__preview--lilac">
          <div className="project-board">
            <div className="project-board__head">
              <p className="project-board__title">{preview.title}</p>
              <span className="project-board__status">{preview.status}</span>
            </div>
            <ul className="milestones">
              {preview.milestones.map((milestone) => (
                <li
                  key={milestone.label}
                  className={`milestone milestone--${milestone.tone}`}
                >
                  <span className="milestone__label">{milestone.label}</span>
                  <span className="milestone__value">{milestone.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {preview.kind === "statement" ? (
        <div className="card__preview card__preview--blue">
          <p className="card__preview-label">{preview.label}</p>
          <p className="card__preview-title">
            <LineBreaks lines={preview.title} />
          </p>
        </div>
      ) : null}

      <div className="card__body">
        <p className="eyebrow">{card.eyebrow}</p>
        <h3 className="card__title">{card.title}</h3>
        <p className="card__desc">
          <LineBreaks lines={card.description} />
        </p>
        <Link className="card__more" to={card.href}>
          <span>{card.linkLabel}</span>
          <IconSlot className="card__more-icon" upRight>
            <ArrowIcon />
          </IconSlot>
        </Link>
      </div>
    </article>
  );
}
