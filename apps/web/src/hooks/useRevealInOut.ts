import { useEffect } from "react";

export function useRevealInOut() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (targets.length === 0) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      for (const target of targets) {
        target.dataset.revealState = "in";
      }
      return;
    }

    for (const target of targets) {
      const rect = target.getBoundingClientRect();
      const alreadyVisibleOrAbove = rect.top < window.innerHeight * 0.96;
      target.dataset.revealState = alreadyVisibleOrAbove ? "in" : "out";
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const element = entry.target as HTMLElement;
          element.dataset.revealState = "in";
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.01,
        rootMargin: "48px 0px -16px 0px",
      }
    );

    for (const target of targets) {
      if (target.dataset.revealState !== "in") {
        observer.observe(target);
      }
    }

    return () => observer.disconnect();
  }, []);
}
