/**
 * Badge — compact status/category pill strictly limited to Afrilo palette.
 */

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeVariant = "burgundy" | "blush" | "outline" | "dark";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "blush",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em]",
        variant === "burgundy" && "bg-burgundy text-blush",
        variant === "blush" && "bg-blush text-burgundy",
        variant === "outline" && "border border-muted-rose bg-white text-burgundy",
        variant === "dark" && "bg-black text-white",
        className
      )}
      {...props}
    />
  );
}
