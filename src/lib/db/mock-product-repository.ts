/**
 * MockProductRepository — implements ProductRepository over the 24 seeded products.
 * Drop-in replaceable with SupabaseProductRepository in Phase 3 without UI changes.
 */

import type {
  Category,
  Collection,
  Product,
  ProductFilterParams,
} from "@/types";
import type {
  PaginatedResult,
  ProductRepository,
  ShopFilterFacets,
} from "./interface";
import {
  SEED_CATEGORIES,
  SEED_COLLECTIONS,
  SEED_PRODUCTS,
} from "./seed-data";

const SIZE_ORDER = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "2XL",
  "3XL",
  "4XL",
  "4-6Y",
  "7-9Y",
  "10-12Y",
  "13-15Y",
];

export class MockProductRepository implements ProductRepository {
  private readonly products: Product[] = SEED_PRODUCTS.filter(
    (p) => !p.isHidden
  );

  async list(
    filters: ProductFilterParams = {}
  ): Promise<PaginatedResult<Product>> {
    const {
      query,
      category,
      collection,
      size,
      color,
      minPriceNgn,
      maxPriceNgn,
      sort = "featured",
      page = 1,
      pageSize = 12,
    } = filters;

    let result = [...this.products];

    if (query && query.trim().length > 0) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.textile.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q) ||
          p.collectionSlug.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }

    if (category) {
      result = result.filter((p) => p.categorySlug === category);
    }

    if (collection) {
      result = result.filter((p) => p.collectionSlug === collection);
    }

    if (size) {
      const targetSize = size.toLowerCase();
      result = result.filter((p) =>
        p.sizes.some((s) => s.toLowerCase() === targetSize)
      );
    }

    if (color) {
      const targetColor = color.toLowerCase();
      result = result.filter((p) =>
        p.colors.some((c) => c.name.toLowerCase() === targetColor)
      );
    }

    if (typeof minPriceNgn === "number" && !Number.isNaN(minPriceNgn)) {
      result = result.filter((p) => p.priceNgn >= minPriceNgn);
    }

    if (typeof maxPriceNgn === "number" && !Number.isNaN(maxPriceNgn)) {
      result = result.filter((p) => p.priceNgn <= maxPriceNgn);
    }

    switch (sort) {
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "price-asc":
        result.sort((a, b) => a.priceNgn - b.priceNgn);
        break;
      case "price-desc":
        result.sort((a, b) => b.priceNgn - a.priceNgn);
        break;
      case "featured":
      default:
        result.sort((a, b) => {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
        break;
    }

    const total = result.length;
    const safePageSize = Math.max(1, pageSize);
    const totalPages = Math.max(1, Math.ceil(total / safePageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * safePageSize;
    const items = result.slice(start, start + safePageSize);

    return {
      items,
      total,
      page: safePage,
      pageSize: safePageSize,
      hasMore: start + items.length < total,
    };
  }

  async getBySlug(slug: string): Promise<Product | null> {
    return this.products.find((p) => p.slug === slug) ?? null;
  }

  async getByIds(ids: string[]): Promise<Product[]> {
    const idSet = new Set(ids);
    return this.products.filter((p) => idSet.has(p.id));
  }

  async getRelated(product: Product, limit = 4): Promise<Product[]> {
    const candidates = this.products.filter((p) => p.id !== product.id);
    candidates.sort((a, b) => {
      const score = (item: Product) =>
        (item.collectionSlug === product.collectionSlug ? 2 : 0) +
        (item.categorySlug === product.categorySlug ? 2 : 0) +
        (item.textile === product.textile ? 1 : 0);
      return score(b) - score(a);
    });
    return candidates.slice(0, limit);
  }

  async listCategories(): Promise<Category[]> {
    return SEED_CATEGORIES;
  }

  async listCollections(): Promise<Collection[]> {
    return SEED_COLLECTIONS;
  }

  async getFilterFacets(): Promise<ShopFilterFacets> {
    const sizeSet = new Set<string>();
    const colorMap = new Map<string, string>();
    let minPriceNgn = Number.POSITIVE_INFINITY;
    let maxPriceNgn = 0;

    for (const product of this.products) {
      product.sizes.forEach((s) => sizeSet.add(s));
      product.colors.forEach((c) => colorMap.set(c.name, c.hex));
      if (product.priceNgn < minPriceNgn) minPriceNgn = product.priceNgn;
      if (product.priceNgn > maxPriceNgn) maxPriceNgn = product.priceNgn;
    }

    const sizes = Array.from(sizeSet).sort((a, b) => {
      const ia = SIZE_ORDER.indexOf(a);
      const ib = SIZE_ORDER.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

    const colors = Array.from(colorMap.entries()).map(([name, hex]) => ({
      name,
      hex,
    }));

    return {
      categories: SEED_CATEGORIES,
      collections: SEED_COLLECTIONS,
      sizes,
      colors,
      minPriceNgn: Number.isFinite(minPriceNgn) ? minPriceNgn : 0,
      maxPriceNgn,
    };
  }
}

const mockProductRepository = new MockProductRepository();

export function getProductRepository(): ProductRepository {
  return mockProductRepository;
}
