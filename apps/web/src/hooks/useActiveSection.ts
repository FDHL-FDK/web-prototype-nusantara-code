import { useEffect, useState } from "react";

export function useActiveSection(ids: string[], enabled = true) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const idsKey = ids.join("|");

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const elements = idsKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0 || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [enabled, idsKey]);

  return activeId;
}
