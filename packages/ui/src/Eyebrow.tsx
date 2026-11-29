import type { ReactNode } from "react";
import { cx } from "./cx";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return <p className={cx("eyebrow", className)}>{children}</p>;
}
