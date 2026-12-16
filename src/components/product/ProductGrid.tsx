/**
 * ProductGrid — responsive 2/3/4-column editorial catalog grid with empty state.
 */

import Link from "next/link";
import type { Product } from "@/types";
import { buttonClasses } from "@/components/ui";
import { ProductCard } from "./ProductCard";

export interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionHref?: string;
  emptyActionLabel?: string;
  priorityCount?: number;
}

export function ProductGrid({
  products,
  columns = 4,
  emptyTitle = "No pieces match these filters",
  emptyDescription = "Try widening your price range, clearing a filter, or exploring the full Afrilo archive.",
  emptyActionHref = "/shop",
  emptyActionLabel = "Reset All Filters",
  priorityCount = 4,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-blush/40 px-6 py-16 text-center">
        <h3 className="font-heading text-2xl font-bold text-burgundy">
          {emptyTitle}
        </h3>
        <p className="mt-2 max-w-md text-sm text-black/70">
          {emptyDescription}
        </p>
        <Link
          href={emptyActionHref}
          className={buttonClasses({ variant: "primary", className: "mt-6" })}
        >
          {emptyActionLabel}
        </Link>
      </div>
    );
  }

  return (
    <div
      className={
        columns === 3
          ? "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3"
          : "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4"
      }
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < priorityCount}
        />
      ))}
    </div>
  );
}
