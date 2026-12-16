/**
 * Skeleton — zero-layout-shift loading placeholder primitives in Afrilo blush tones.
 */

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "afrilo-skeleton rounded-[var(--radius-control)]",
        className
      )}
      {...props}
    />
  );
}

/** Pre-sized product card skeleton matching the 3:4 editorial product grid ratio. */
export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      <Skeleton className="aspect-[3/4] w-full rounded-[var(--radius-card)]" />
      <div className="flex flex-col gap-2 px-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3.5 w-1/3" />
      </div>
    </div>
  );
}
