import type { DiscoverTrack } from "@ncode/content";
import { cx } from "@ncode/ui";
import { Link } from "react-router-dom";

interface DiscoverPanelProps {
  track: DiscoverTrack;
  phase: "in" | "out";
}

export function DiscoverPanel({ track, phase }: DiscoverPanelProps) {
  const { detail } = track;

  return (
    <div
      className="discover__panel"
      id={`discover-panel-${track.id}`}
      role="tabpanel"
      aria-labelledby={`discover-tab-${track.id}`}
    >
      <div
        key={track.id}
        className={cx(
          "discover__stage",
          phase === "out" ? "is-out" : "is-in"
        )}
      >
        <div className="discover__story">
          <p className="discover__kicker">{track.kicker}</p>
          <h3 className="discover__panel-title">{track.title}</h3>
          <p className="discover__panel-desc">{track.description}</p>

          <Link className="discover__link" to={track.href}>
            {track.linkLabel}
          </Link>
        </div>

        <div className="discover__detail">
          <p className="discover__detail-heading">{detail.heading}</p>

          {detail.kind === "checklist" ? (
            <ol className="discover__list">
              {detail.items.map((item) => (
                <li key={item.title} className="discover__list-item">
                  <strong className="discover__item-title">{item.title}</strong>
                  <p className="discover__item-desc">{item.detail}</p>
                </li>
              ))}
            </ol>
          ) : null}

          {detail.kind === "team" ? (
            <div className="discover__team">
              <ul className="discover__roles">
                {detail.roles.map((item) => (
                  <li key={item.role} className="discover__role">
                    <span className="discover__role-name">{item.role}</span>
                    <span className="discover__role-desc">{item.summary}</span>
                  </li>
                ))}
              </ul>

              <div className="discover__highlight-box">
                <strong className="discover__highlight-title">
                  {detail.highlightTitle}
                </strong>
                <p className="discover__highlight-note">{detail.highlightNote}</p>
              </div>
            </div>
          ) : null}

          {detail.kind === "schedule" ? (
            <ol className="discover__schedule">
              {detail.weeks.map((entry) => (
                <li key={entry.week} className="discover__schedule-item">
                  <span className="discover__week-tag">{entry.week}</span>
                  <div>
                    <strong className="discover__item-title">{entry.title}</strong>
                    <p className="discover__item-desc">{entry.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>
    </div>
  );
}
