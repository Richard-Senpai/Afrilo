/**
 * Storefront layout shell wrapping all public shopping routes with
 * Header, Footer, MobileBottomBar, and CartDrawer.
 */

import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { CartDrawer } from "@/components/cart/CartDrawer";

export default function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileBottomBar />
      <CartDrawer />
    </div>
  );
}
