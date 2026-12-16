/**
 * BrandLogo — placeholder SVG emblem + lowercase "afrilo" wordmark.
 *
 * Emblem design: a radiating sunburst arc beside a solid pillar forming a stylised "a".
 * Colourway rules (strict):
 * - "burgundy" (#7C031D): use on blush (#F9E2EA) or white (#FFFFFF) backgrounds.
 * - "blush" (#F9E2EA): use on burgundy (#7C031D) backgrounds.
 *
 * To swap in your final supplied SVGs later, replace the <AfriloEmblemSvg /> markup below.
 */

import { BRAND_TOKENS } from "@/config/tokens";
import { cn } from "@/lib/utils/cn";

export interface BrandLogoProps {
  /** "burgundy" for light/blush backgrounds; "blush" for burgundy backgrounds. */
  variant?: "burgundy" | "blush";
  /** Render full lockup (emblem + wordmark), emblem only, or wordmark only. */
  layout?: "lockup" | "mark" | "wordmark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { mark: 24, wordmark: "text-xl" },
  md: { mark: 30, wordmark: "text-2xl" },
  lg: { mark: 42, wordmark: "text-4xl" },
} as const;

export function BrandLogo({
  variant = "burgundy",
  layout = "lockup",
  size = "md",
  className,
}: BrandLogoProps) {
  const fillColor =
    variant === "blush"
      ? BRAND_TOKENS.colors.blush
      : BRAND_TOKENS.colors.burgundy;
  const dimensions = SIZE_MAP[size];

  return (
    <span
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
      aria-label="afrilo"
    >
      {layout !== "wordmark" && (
        <svg
          width={dimensions.mark}
          height={dimensions.mark}
          viewBox="0 0 44 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Solid vertical pillar — stem of the stylised "a" */}
          <rect x="31" y="6" width="8.5" height="29" rx="4.25" fill={fillColor} />

          {/* Inner bowl arc curving into the pillar */}
          <path
            d="M27.5 12.2C21.2 12.2 16.5 16.1 16.5 21.5C16.5 26.9 21.2 30.8 27.5 30.8"
            stroke={fillColor}
            strokeWidth="3.4"
            strokeLinecap="round"
          />

          {/* Radiating sunburst rays framing the left arc */}
          <g stroke={fillColor} strokeWidth="2.6" strokeLinecap="round">
            <line x1="23.5" y1="5.2" x2="25.2" y2="9.1" />
            <line x1="15.2" y1="8.1" x2="18.3" y2="11.4" />
            <line x1="9.2" y1="14.2" x2="13.2" y2="16.2" />
            <line x1="6.8" y1="21.5" x2="11.4" y2="21.5" />
            <line x1="9.2" y1="28.8" x2="13.2" y2="26.8" />
            <line x1="15.2" y1="34.9" x2="18.3" y2="31.6" />
            <line x1="23.5" y1="37.8" x2="25.2" y2="33.9" />
          </g>
        </svg>
      )}

      {layout !== "mark" && (
        <span
          className={cn(
            "font-heading font-extrabold leading-none tracking-[-0.04em] lowercase",
            dimensions.wordmark,
            variant === "blush" ? "text-blush" : "text-burgundy"
          )}
        >
          afrilo
        </span>
      )}
    </span>
  );
}
