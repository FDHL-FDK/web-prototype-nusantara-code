import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

export function useCarousel(count: number) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [fadeStart, setFadeStart] = useState(false);
  const [fadeEnd, setFadeEnd] = useState(false);

  const maxScroll = useCallback(() => {
    const track = trackRef.current;
    return track ? Math.max(0, track.scrollWidth - track.clientWidth) : 0;
  }, []);

  const updateFades = useCallback(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    setFadeStart(track.scrollLeft > 2);
    setFadeEnd(track.scrollLeft < maxScroll() - 2);
  }, [maxScroll]);

  const leftFor = useCallback(
    (target: number) => {
      const track = trackRef.current;
      const card = track?.children[target] as HTMLElement | undefined;

      if (!track || !card) {
        return 0;
      }

      const start = card.offsetLeft - track.offsetLeft;
      const centered = start + card.offsetWidth / 2 - track.clientWidth / 2;

      return Math.min(maxScroll(), Math.max(0, centered));
    },
    [maxScroll]
  );

  const scrollTo = useCallback(
    (target: number, smooth = true) => {
      const next = Math.max(0, Math.min(count - 1, target));
      indexRef.current = next;
      setIndex(next);
      trackRef.current?.scrollTo({
        left: leftFor(next),
        behavior: smooth ? "smooth" : "auto",
      });
    },
    [count, leftFor]
  );

  const step = useCallback(
    (direction: number) => {
      scrollTo((indexRef.current + direction + count) % count);
    },
    [count, scrollTo]
  );

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    let timer = 0;

    const handleScroll = () => {
      updateFades();
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const current = track.scrollLeft;
        let closest = 0;
        let best = Number.POSITIVE_INFINITY;

        for (let position = 0; position < count; position += 1) {
          const distance = Math.abs(leftFor(position) - current);

          if (distance < best) {
            best = distance;
            closest = position;
          }
        }

        if (closest !== indexRef.current) {
          indexRef.current = closest;
          setIndex(closest);
        }
      }, 120);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    updateFades();

    return () => {
      track.removeEventListener("scroll", handleScroll);
      window.clearTimeout(timer);
    };
  }, [count, leftFor, updateFades]);

  useEffect(() => {
    const handleResize = () => {
      window.requestAnimationFrame(() => scrollTo(indexRef.current, false));
    };

    window.addEventListener("resize", handleResize, { passive: true });

    return () => window.removeEventListener("resize", handleResize);
  }, [scrollTo]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return {
    trackRef,
    index,
    fadeStart,
    fadeEnd,
    scrollTo,
    step,
    handleKeyDown,
  };
}
