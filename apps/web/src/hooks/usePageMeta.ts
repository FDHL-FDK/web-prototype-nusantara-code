import { useEffect } from "react";

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;

    if (!description) {
      return;
    }

    const tag = document.querySelector('meta[name="description"]');
    tag?.setAttribute("content", description);
  }, [title, description]);
}
