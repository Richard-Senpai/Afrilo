/**
 * URL search parameter parsing and serialization for /shop.
 * Keeps all filter, search, sort, and pagination state in the URL
 * so links are shareable and browser back/forward navigation works cleanly.
 */

import type { ProductFilterParams, ProductSortOption } from "@/types";

export const SHOP_PAGE_SIZE = 12;

export type RawSearchParams = Record<string, string | string[] | undefined>;

const VALID_SORTS: ProductSortOption[] = [
  "featured",
  "newest",
  "price-asc",
  "price-desc",
];

function firstValue(v: string | string[] | undefined): string | undefined {
  if (Array.isArray(v)) return v[0];
  return v;
}

export function parseShopSearchParams(
  raw: RawSearchParams
): ProductFilterParams {
  const query = firstValue(raw.q)?.trim() || undefined;
  const category = firstValue(raw.category)?.trim() || undefined;
  const collection = firstValue(raw.collection)?.trim() || undefined;
  const size = firstValue(raw.size)?.trim() || undefined;
  const color = firstValue(raw.color)?.trim() || undefined;

  const minRaw = firstValue(raw.minPrice);
  const maxRaw = firstValue(raw.maxPrice);
  const minPriceNgn =
    minRaw && !Number.isNaN(Number(minRaw)) ? Number(minRaw) : undefined;
  const maxPriceNgn =
    maxRaw && !Number.isNaN(Number(maxRaw)) ? Number(maxRaw) : undefined;

  const sortRaw = firstValue(raw.sort) as ProductSortOption | undefined;
  const sort: ProductSortOption =
    sortRaw && VALID_SORTS.includes(sortRaw) ? sortRaw : "featured";

  const pageRaw = Number(firstValue(raw.page) ?? "1");
  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.floor(pageRaw) : 1;

  return {
    query,
    category,
    collection,
    size,
    color,
    minPriceNgn,
    maxPriceNgn,
    sort,
    page,
    pageSize: SHOP_PAGE_SIZE,
  };
}

export function buildShopUrl(
  current: ProductFilterParams,
  overrides: Partial<ProductFilterParams>
): string {
  const merged: ProductFilterParams = {
    ...current,
    ...overrides,
  };

  const params = new URLSearchParams();
  if (merged.query) params.set("q", merged.query);
  if (merged.category) params.set("category", merged.category);
  if (merged.collection) params.set("collection", merged.collection);
  if (merged.size) params.set("size", merged.size);
  if (merged.color) params.set("color", merged.color);
  if (typeof merged.minPriceNgn === "number") {
    params.set("minPrice", String(merged.minPriceNgn));
  }
  if (typeof merged.maxPriceNgn === "number") {
    params.set("maxPrice", String(merged.maxPriceNgn));
  }
  if (merged.sort && merged.sort !== "featured") {
    params.set("sort", merged.sort);
  }
  if (merged.page && merged.page > 1) {
    params.set("page", String(merged.page));
  }

  const qs = params.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export function countActiveFilters(filters: ProductFilterParams): number {
  let count = 0;
  if (filters.category) count += 1;
  if (filters.collection) count += 1;
  if (filters.size) count += 1;
  if (filters.color) count += 1;
  if (typeof filters.minPriceNgn === "number") count += 1;
  if (typeof filters.maxPriceNgn === "number") count += 1;
  if (filters.query) count += 1;
  return count;
}
