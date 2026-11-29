import type { PropsWithChildren } from "react";
import { cx } from "./cx";

interface IconSlotProps {
  className?: string;
  flipped?: boolean;
  upRight?: boolean;
}

export function IconSlot({
  children,
  className,
  flipped = false,
  upRight = false,
}: PropsWithChildren<IconSlotProps>) {
  return (
    <span
      className={cx("icon-slot", flipped && "is-flipped", upRight && "is-up-right", className)}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
