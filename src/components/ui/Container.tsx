/**
 * Container — editorial max-width wrapper with responsive horizontal gutters.
 */

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide";
}

export function Container({
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-10",
        size === "narrow" && "max-w-4xl",
        size === "default" && "max-w-[84rem]",
        size === "wide" && "max-w-[96rem]",
        className
      )}
      {...props}
    />
  );
}
