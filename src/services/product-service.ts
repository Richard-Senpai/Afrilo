/**
 * Product service — single storefront entry point for reading catalog data.
 * Delegates exclusively to src/lib/db's ProductRepository so switching from
 * seeded mock data to Supabase in Phase 3 requires zero storefront UI edits.
 */

import { getProductRepository, type PaginatedResult, type ShopFilterFacets } from "@/lib/db";
import type {
  Category,
  Collection,
  Product,
  ProductFilterParams,
} from "@/types";

export async function listProducts(
  filters?: ProductFilterParams
): Promise<PaginatedResult<Product>> {
  return getProductRepository().list(filters);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return getProductRepository().getBySlug(slug);
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  return getProductRepository().getByIds(ids);
}

export async function getRelatedProducts(
  product: Product,
  limit = 4
): Promise<Product[]> {
  return getProductRepository().getRelated(product, limit);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const { items } = await getProductRepository().list({
    sort: "featured",
    page: 1,
    pageSize: limit,
  });
  return items;
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  const { items } = await getProductRepository().list({
    sort: "newest",
    page: 1,
    pageSize: limit,
  });
  return items;
}

export async function listCategories(): Promise<Category[]> {
  return getProductRepository().listCategories();
}

export async function listCollections(): Promise<Collection[]> {
  return getProductRepository().listCollections();
}

export async function getShopFacets(): Promise<ShopFilterFacets> {
  return getProductRepository().getFilterFacets();
}

/** Computes total available stock across all variants of a product. */
export function getProductTotalStock(product: Product): number {
  return product.variants.reduce((sum, v) => sum + v.stock, 0);
}
