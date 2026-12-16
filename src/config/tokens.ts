/**
 * Typed JavaScript mirror of src/styles/tokens.css for non-CSS contexts
 * (e.g. SVG attributes, structured metadata, canvas/chart theming).
 * Keep in strict sync with src/styles/tokens.css.
 */

export const BRAND_TOKENS = {
  colors: {
    burgundy: "#7C031D",
    blush: "#F9E2EA",
    mutedRose: "#B87080",
    black: "#000000",
    white: "#FFFFFF",
  },
  fonts: {
    heading: "var(--font-aileron), 'Helvetica Neue', Arial, sans-serif",
    body: "var(--font-poppins), system-ui, -apple-system, sans-serif",
  },
  radii: {
    sm: "0.5rem",
    control: "0.75rem",
    card: "1.25rem",
    editorial: "1.75rem",
    pill: "9999px",
  },
} as const;

export type BrandColorKey = keyof typeof BRAND_TOKENS.colors;
