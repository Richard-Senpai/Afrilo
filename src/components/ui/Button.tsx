/**
 * Button — rounded, touch-friendly primary action primitive strictly using Afrilo tokens.
 * Variants: primary (burgundy), secondary (blush), outline (muted rose border), ghost.
 */

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "inverse";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}): string {
  return cn(
    "inline-flex items-center justify-center gap-2 font-body font-medium tracking-[0.01em]",
    "rounded-[var(--radius-control)] transition-colors duration-200 ease-out",
    "cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy",
    variant === "primary" &&
      "bg-burgundy text-white hover:bg-[#640217] active:bg-[#520113]",
    variant === "secondary" &&
      "bg-blush text-burgundy border border-transparent hover:border-muted-rose",
    variant === "outline" &&
      "bg-white text-black border border-muted-rose hover:bg-blush hover:text-burgundy",
    variant === "ghost" &&
      "bg-transparent text-black hover:bg-blush hover:text-burgundy",
    variant === "inverse" &&
      "bg-blush text-burgundy hover:bg-white",
    size === "sm" && "min-h-10 px-4 text-xs",
    size === "md" && "min-h-11 px-6 text-sm",
    size === "lg" && "min-h-13 px-8 text-base",
    size === "icon" && "h-11 w-11 p-0",
    fullWidth && "w-full",
    className
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      isLoading = false,
      disabled,
      className,
      children,
      type = "button",
      ...props
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={buttonClasses({ variant, size, fullWidth, className })}
        {...props}
      >
        {isLoading && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        {children}
      </button>
    );
  }
);
