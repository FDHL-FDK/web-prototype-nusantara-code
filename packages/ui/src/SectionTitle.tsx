import type { ReactNode } from "react";
import { cx } from "./cx";

interface SectionTitleProps {
  children: ReactNode;
  id?: string;
  regular?: boolean;
  className?: string;
}

export function SectionTitle({ children, id, regular = false, className }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={cx("section__title", regular && "section__title--regular", className)}
    >
      {children}
    </h2>
  );
}
