/**
 * Root layout for Afrilo.
 * Attaches self-hosted Aileron and Google Poppins (swap) font variables,
 * global design tokens, and the persistent CartProvider.
 */

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { aileron, poppins } from "@/config/fonts";
import { SITE_CONFIG } from "@/config/site";
import { CartProvider } from "@/features/cart/CartContext";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.displayName} — ${SITE_CONFIG.brandLine}`,
    template: `%s | ${SITE_CONFIG.displayName}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${aileron.variable} ${poppins.variable}`}>
      <body className="min-h-dvh bg-white font-body text-black antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
