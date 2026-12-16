"use client";

/**
 * FilterSidebar — shared URL-synced filter panel rendered inside both the
 * sticky desktop sidebar and the slide-in mobile Drawer on /shop.
 */

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { ShopFilterFacets } from "@/lib/db";
import type { ProductFilterParams } from "@/types";
import { buildShopUrl } from "@/features/products/shop-params";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils/cn";

const PRICE_PRESETS = [
  { label: "Under ₦100,000", min: undefined, max: 100000 },
  { label: "₦100,000 – ₦175,000", min: 100000, max: 175000 },
  { label: "Over ₦175,000", min: 175000, max: undefined },
];

export interface FilterSidebarProps {
  facets: ShopFilterFacets;
  activeFilters: ProductFilterParams;
  onNavigate?: () => void;
}

export function FilterSidebar({
  facets,
  activeFilters,
  onNavigate,
}: FilterSidebarProps) {
  const router = useRouter();
  const [minInput, setMinInput] = useState(
    activeFilters.minPriceNgn ? String(activeFilters.minPriceNgn) : ""
  );
  const [maxInput, setMaxInput] = useState(
    activeFilters.maxPriceNgn ? String(activeFilters.maxPriceNgn) : ""
  );

  const applyFilter = (overrides: Partial<ProductFilterParams>) => {
    const nextUrl = buildShopUrl(activeFilters, { ...overrides, page: 1 });
    router.push(nextUrl);
    onNavigate?.();
  };

  const handlePriceSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const min = minInput.trim() ? Number(minInput) : undefined;
    const max = maxInput.trim() ? Number(maxInput) : undefined;
    applyFilter({
      minPriceNgn: typeof min === "number" && !Number.isNaN(min) ? min : undefined,
      maxPriceNgn: typeof max === "number" && !Number.isNaN(max) ? max : undefined,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Categories */}
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-1 font-heading text-xs font-bold uppercase tracking-[0.16em] text-burgundy">
          Category
        </legend>
        <button
          type="button"
          onClick={() => applyFilter({ category: undefined })}
          className={cn(
            "flex min-h-9 cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 text-left text-sm transition-colors",
            !activeFilters.category
              ? "bg-blush font-medium text-burgundy"
              : "text-black/75 hover:bg-blush/50 hover:text-burgundy"
          )}
        >
          <span>All Categories</span>
        </button>
        {facets.categories.map((cat) => {
          const selected = activeFilters.category === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() =>
                applyFilter({ category: selected ? undefined : cat.slug })
              }
              className={cn(
                "flex min-h-9 cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 text-left text-sm transition-colors",
                selected
                  ? "bg-blush font-medium text-burgundy"
                  : "text-black/75 hover:bg-blush/50 hover:text-burgundy"
              )}
            >
              <span>{cat.name}</span>
            </button>
          );
        })}
      </fieldset>

      {/* Heritage Collections */}
      <fieldset className="flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-6">
        <legend className="mb-1 font-heading text-xs font-bold uppercase tracking-[0.16em] text-burgundy">
          Collection
        </legend>
        <div className="flex flex-wrap gap-2">
          {facets.collections.map((col) => {
            const selected = activeFilters.collection === col.slug;
            return (
              <button
                key={col.slug}
                type="button"
                onClick={() =>
                  applyFilter({ collection: selected ? undefined : col.slug })
                }
                className={cn(
                  "min-h-9 cursor-pointer rounded-[var(--radius-pill)] border px-3.5 text-xs font-medium transition-colors",
                  selected
                    ? "border-burgundy bg-burgundy text-blush"
                    : "border-[var(--border-subtle)] bg-white text-black/80 hover:border-muted-rose hover:bg-blush/60 hover:text-burgundy"
                )}
              >
                {col.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Sizes (Adult + Youth) */}
      <fieldset className="flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-6">
        <legend className="mb-1 font-heading text-xs font-bold uppercase tracking-[0.16em] text-burgundy">
          Size (All Ages)
        </legend>
        <div className="grid grid-cols-4 gap-2">
          {facets.sizes.map((size) => {
            const selected =
              activeFilters.size?.toLowerCase() === size.toLowerCase();
            return (
              <button
                key={size}
                type="button"
                onClick={() =>
                  applyFilter({ size: selected ? undefined : size })
                }
                className={cn(
                  "min-h-9 cursor-pointer rounded-[var(--radius-sm)] border px-1.5 text-xs font-medium transition-colors",
                  selected
                    ? "border-burgundy bg-burgundy text-white"
                    : "border-[var(--border-subtle)] bg-white text-black/80 hover:border-muted-rose hover:bg-blush/60"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Colours */}
      <fieldset className="flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-6">
        <legend className="mb-1 font-heading text-xs font-bold uppercase tracking-[0.16em] text-burgundy">
          Colour
        </legend>
        <div className="flex flex-wrap gap-2">
          {facets.colors.map((color) => {
            const selected =
              activeFilters.color?.toLowerCase() === color.name.toLowerCase();
            return (
              <button
                key={color.name}
                type="button"
                onClick={() =>
                  applyFilter({ color: selected ? undefined : color.name })
                }
                className={cn(
                  "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] border px-3 text-xs font-medium transition-colors",
                  selected
                    ? "border-burgundy bg-blush text-burgundy"
                    : "border-[var(--border-subtle)] bg-white text-black/80 hover:border-muted-rose"
                )}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: color.hex }}
                  className="h-3.5 w-3.5 rounded-full border border-black/25"
                />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Price (NGN) */}
      <fieldset className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6">
        <legend className="mb-1 font-heading text-xs font-bold uppercase tracking-[0.16em] text-burgundy">
          Price (₦ NGN)
        </legend>
        <div className="flex flex-col gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const selected =
              activeFilters.minPriceNgn === preset.min &&
              activeFilters.maxPriceNgn === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setMinInput(preset.min ? String(preset.min) : "");
                  setMaxInput(preset.max ? String(preset.max) : "");
                  applyFilter(
                    selected
                      ? { minPriceNgn: undefined, maxPriceNgn: undefined }
                      : { minPriceNgn: preset.min, maxPriceNgn: preset.max }
                  );
                }}
                className={cn(
                  "flex min-h-9 cursor-pointer items-center rounded-[var(--radius-sm)] px-2.5 text-left text-xs font-medium transition-colors",
                  selected
                    ? "bg-blush text-burgundy"
                    : "text-black/75 hover:bg-blush/50 hover:text-burgundy"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handlePriceSubmit} className="mt-1 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min={0}
              step={5000}
              value={minInput}
              onChange={(e) => setMinInput(e.target.value)}
              placeholder="Min ₦"
              aria-label="Minimum price in Naira"
              className="min-h-10 w-full rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-white px-3 text-xs text-black placeholder:text-black/45 focus:border-burgundy focus:outline-none"
            />
            <input
              type="number"
              min={0}
              step={5000}
              value={maxInput}
              onChange={(e) => setMaxInput(e.target.value)}
              placeholder="Max ₦"
              aria-label="Maximum price in Naira"
              className="min-h-10 w-full rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-white px-3 text-xs text-black placeholder:text-black/45 focus:border-burgundy focus:outline-none"
            />
          </div>
          <Button type="submit" variant="outline" size="sm" fullWidth>
            Apply Price
          </Button>
        </form>
      </fieldset>
    </div>
  );
}
