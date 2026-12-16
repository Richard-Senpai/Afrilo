"use client";

/**
 * WishlistView — renders guest-persisted saved products with quick-add and remove controls.
 */

import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import {
  Button,
  ProductCardSkeleton,
  buttonClasses,
} from "@/components/ui";
import { ProductGrid } from "./ProductGrid";
import { useWishlist } from "@/hooks/useWishlist";

export interface WishlistViewProps {
  allProducts: Product[];
}

export function WishlistView({ allProducts }: WishlistViewProps) {
  const { ids, hydrated, clearWishlist } = useWishlist();

  if (!hydrated) {
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
        <ProductCardSkeleton />
      </div>
    );
  }

  const savedProducts = ids
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  if (savedProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[var(--radius-editorial)] bg-blush/55 px-6 py-20 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-burgundy">
          <Heart className="h-7 w-7" strokeWidth={1.6} />
        </div>
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          Your wishlist is empty
        </h2>
        <p className="mt-2 max-w-md text-sm text-black/70">
          Tap the heart icon on any piece to save it here. Saved pieces persist
          on this device and will sync automatically when you sign in at checkout.
        </p>
        <Link
          href="/shop"
          className={buttonClasses({ variant: "primary", className: "mt-6" })}
        >
          Explore the Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-black/70">
          <strong className="text-burgundy">{savedProducts.length}</strong>{" "}
          saved {savedProducts.length === 1 ? "piece" : "pieces"} · saved
          locally for guests and ready to sync on login.
        </p>
        <Button variant="outline" size="sm" onClick={clearWishlist}>
          Clear Wishlist
        </Button>
      </div>

      <ProductGrid products={savedProducts} columns={4} priorityCount={4} />
    </div>
  );
}
