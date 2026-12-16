/**
 * Wishlist Page (/wishlist) — shows guest-saved items from localStorage,
 * hydrated against catalog products from product-service.
 */

import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { WishlistView } from "@/components/product/WishlistView";
import { listProducts } from "@/services/product-service";

export const metadata: Metadata = {
  title: "Wishlist",
  description:
    "View and manage your saved Afrilo pieces crafted in adire, mudcloth, and batik.",
};

export default async function WishlistPage() {
  const { items } = await listProducts({ page: 1, pageSize: 100 });

  return (
    <div className="py-10 lg:py-16">
      <Container>
        <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
            Saved Edit
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
            Your Wishlist
          </h1>
          <p className="mt-3 max-w-xl text-sm text-black/70 sm:text-base">
            Keep track of the silhouettes, colours, and heritage textiles you love.
          </p>
        </header>

        <WishlistView allProducts={items} />
      </Container>
    </div>
  );
}
