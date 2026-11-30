import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { site } from "@ncode/content";
import { SectionTitle, cx } from "@ncode/ui";
import { DiscoverPanel } from "./DiscoverPanel";

const PANEL_EXIT_MS = 150;

export function Discover() {
  const { tracks } = site.discover;
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [panelPhase, setPanelPhase] = useState<"in" | "out">("in");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const switchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const displayedTrack = tracks[displayedIndex];

  if (!displayedTrack) {
    return null;
  }

  const selectTab = (nextIndex: number, focusTarget = false) => {
    if (focusTarget) {
      tabRefs.current[nextIndex]?.focus();
    }

    if (nextIndex === activeIndex) {
      return;
    }

    setActiveIndex(nextIndex);

    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setDisplayedIndex(nextIndex);
      setPanelPhase("in");
      return;
    }

    setPanelPhase("out");
    switchTimerRef.current = window.setTimeout(() => {
      setDisplayedIndex(nextIndex);
      setPanelPhase("in");
      switchTimerRef.current = null;
    }, PANEL_EXIT_MS);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    position: number
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectTab((position + 1) % tracks.length, true);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectTab((position - 1 + tracks.length) % tracks.length, true);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      selectTab(0, true);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      selectTab(tracks.length - 1, true);
    }
  };

  return (
    <section
      className="discover"
      id="discover"
      aria-labelledby="discover-title"
      data-reveal="discover"
    >
      <div className="discover__head">
        <div className="discover__intro">
          <SectionTitle id="discover-title">{site.discover.title}</SectionTitle>
          <p className="discover__desc">{site.discover.description}</p>
        </div>

        <div
          className="discover__tabs"
          role="tablist"
          aria-label={site.discover.title}
        >
          {tracks.map((track, position) => {
            const isActive = position === activeIndex;

            return (
              <button
                key={track.id}
                ref={(element) => {
                  tabRefs.current[position] = element;
                }}
                id={`discover-tab-${track.id}`}
                className={cx("discover__tab", isActive && "is-active")}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`discover-panel-${track.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(position)}
                onKeyDown={(event) => handleTabKeyDown(event, position)}
              >
                {track.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <DiscoverPanel track={displayedTrack} phase={panelPhase} />
    </section>
  );
}
