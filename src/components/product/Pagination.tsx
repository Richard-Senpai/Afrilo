/**
 * Pagination — URL-synced link-based pagination preserving all active shop filters.
 */

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductFilterParams } from "@/types";
import { buildShopUrl } from "@/features/products/shop-params";
import { cn } from "@/lib/utils/cn";

export interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  activeFilters: ProductFilterParams;
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  activeFilters,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / pageSize);
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Shop pagination"
      className="mt-12 flex items-center justify-center gap-2 border-t border-[var(--border-subtle)] pt-8"
    >
      {currentPage > 1 ? (
        <Link
          href={buildShopUrl(activeFilters, { page: currentPage - 1 })}
          className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-4 text-xs font-medium text-black transition-colors hover:border-muted-rose hover:bg-blush hover:text-burgundy"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Link>
      ) : (
        <span className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] border border-black/10 px-4 text-xs font-medium text-black/35">
          <ChevronLeft className="h-4 w-4" />
          Previous
        </span>
      )}

      <div className="flex items-center gap-1.5">
        {pages.map((page) => (
          <Link
            key={page}
            href={buildShopUrl(activeFilters, { page })}
            aria-current={page === currentPage ? "page" : undefined}
            className={cn(
              "inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border text-sm font-medium transition-colors",
              page === currentPage
                ? "border-burgundy bg-burgundy text-blush"
                : "border-[var(--border-subtle)] bg-white text-black hover:border-muted-rose hover:bg-blush hover:text-burgundy"
            )}
          >
            {page}
          </Link>
        ))}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={buildShopUrl(activeFilters, { page: currentPage + 1 })}
          className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-4 text-xs font-medium text-black transition-colors hover:border-muted-rose hover:bg-blush hover:text-burgundy"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] border border-black/10 px-4 text-xs font-medium text-black/35">
          Next
          <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}
