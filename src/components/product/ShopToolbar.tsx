"use client";

/**
 * ShopToolbar — search input, sort selector, active filter pills, result count,
 * and mobile slide-in Filter Drawer trigger.
 */

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { ShopFilterFacets } from "@/lib/db";
import type { ProductFilterParams, ProductSortOption } from "@/types";
import {
  buildShopUrl,
  countActiveFilters,
} from "@/features/products/shop-params";
import { Drawer, Select } from "@/components/ui";
import { FilterSidebar } from "./FilterSidebar";
import { formatNaira } from "@/lib/utils/currency";

const SORT_OPTIONS = [
  { label: "Sort: Featured", value: "featured" },
  { label: "Sort: Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

export interface ShopToolbarProps {
  facets: ShopFilterFacets;
  activeFilters: ProductFilterParams;
  totalResults: number;
}

export function ShopToolbar({
  facets,
  activeFilters,
  totalResults,
}: ShopToolbarProps) {
  const router = useRouter();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(activeFilters.query ?? "");

  const activeCount = countActiveFilters(activeFilters);

  const updateParams = (overrides: Partial<ProductFilterParams>) => {
    router.push(buildShopUrl(activeFilters, { ...overrides, page: 1 }));
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateParams({ query: searchValue.trim() || undefined });
  };

  const chips: { label: string; clear: () => void }[] = [];
  if (activeFilters.query) {
    chips.push({
      label: `Search: "${activeFilters.query}"`,
      clear: () => {
        setSearchValue("");
        updateParams({ query: undefined });
      },
    });
  }
  if (activeFilters.category) {
    const catName =
      facets.categories.find((c) => c.slug === activeFilters.category)?.name ??
      activeFilters.category;
    chips.push({
      label: catName,
      clear: () => updateParams({ category: undefined }),
    });
  }
  if (activeFilters.collection) {
    const colName =
      facets.collections.find((c) => c.slug === activeFilters.collection)
        ?.name ?? activeFilters.collection;
    chips.push({
      label: colName,
      clear: () => updateParams({ collection: undefined }),
    });
  }
  if (activeFilters.size) {
    chips.push({
      label: `Size: ${activeFilters.size}`,
      clear: () => updateParams({ size: undefined }),
    });
  }
  if (activeFilters.color) {
    chips.push({
      label: `Colour: ${activeFilters.color}`,
      clear: () => updateParams({ color: undefined }),
    });
  }
  if (
    typeof activeFilters.minPriceNgn === "number" ||
    typeof activeFilters.maxPriceNgn === "number"
  ) {
    const minText =
      typeof activeFilters.minPriceNgn === "number"
        ? formatNaira(activeFilters.minPriceNgn)
        : "₦0";
    const maxText =
      typeof activeFilters.maxPriceNgn === "number"
        ? formatNaira(activeFilters.maxPriceNgn)
        : "Any";
    chips.push({
      label: `${minText} – ${maxText}`,
      clear: () =>
        updateParams({ minPriceNgn: undefined, maxPriceNgn: undefined }),
    });
  }

  return (
    <div className="mb-8 flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search Form */}
        <form
          onSubmit={handleSearchSubmit}
          className="relative flex w-full sm:max-w-sm"
        >
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-black/45"
          />
          <input
            type="search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search adire, mudcloth, coats..."
            aria-label="Search shop"
            className="min-h-11 w-full rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-white py-2 pr-20 pl-10 text-sm text-black placeholder:text-black/45 transition-colors hover:border-muted-rose focus:border-burgundy focus:outline-none"
          />
          <button
            type="submit"
            className="absolute top-1.5 right-1.5 min-h-8 cursor-pointer rounded-[var(--radius-sm)] bg-blush px-3 text-xs font-medium text-burgundy transition-colors hover:bg-burgundy hover:text-white"
          >
            Find
          </button>
        </form>

        {/* Controls: Mobile Filter Button + Result Count + Sort */}
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border border-muted-rose bg-white px-4 text-xs font-medium text-burgundy transition-colors hover:bg-blush lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
            <span>Filters</span>
            {activeCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-bold text-blush">
                {activeCount}
              </span>
            )}
          </button>

          <p className="hidden text-xs font-medium uppercase tracking-[0.12em] text-black/55 md:block">
            {totalResults} {totalResults === 1 ? "piece" : "pieces"}
          </p>

          <div className="w-48 shrink-0">
            <Select
              aria-label="Sort products"
              value={activeFilters.sort ?? "featured"}
              onChange={(e) =>
                updateParams({ sort: e.target.value as ProductSortOption })
              }
              options={SORT_OPTIONS}
            />
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-[var(--radius-pill)] border border-muted-rose bg-blush/70 px-3 text-xs font-medium text-burgundy transition-colors hover:bg-burgundy hover:text-white"
            >
              <span>{chip.label}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSearchValue("");
              router.push("/shop");
            }}
            className="ml-1 cursor-pointer text-xs font-medium text-black/65 underline underline-offset-4 hover:text-burgundy"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Slide-in Mobile Filter Drawer */}
      <Drawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Collection"
        side="left"
      >
        <FilterSidebar
          facets={facets}
          activeFilters={activeFilters}
          onNavigate={() => setMobileFiltersOpen(false)}
        />
      </Drawer>
    </div>
  );
}
