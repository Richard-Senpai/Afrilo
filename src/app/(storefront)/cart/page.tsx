/**
 * Full Shopping Bag Page (/cart).
 */

import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review your Afrilo bag before proceeding to Paystack checkout.",
};

export default function CartPage() {
  return (
    <div className="py-10 lg:py-16">
      <Container>
        <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
            Your Selection
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
            Shopping Bag
          </h1>
        </header>

        <CartPageClient />
      </Container>
    </div>
  );
}
