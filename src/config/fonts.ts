/**
 * Font loading configuration for Afrilo.
 * - Aileron (headings): self-hosted .woff2 weights in /public/fonts via next/font/local.
 * - Poppins (body): loaded with font-display: swap via next/font/google.
 */

import localFont from "next/font/local";
import { Poppins } from "next/font/google";

export const aileron = localFont({
  src: [
    {
      path: "../../public/fonts/aileron-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/aileron-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/aileron-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/aileron-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-aileron",
  display: "swap",
  preload: true,
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});
