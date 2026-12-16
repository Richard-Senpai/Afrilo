/**
 * SupabaseProductRepository — real Postgres implementation of ProductRepository.
 * Automatically active whenever Supabase env vars are configured in .env.local.
 */

import type {
  Category,
  Collection,
  Product,
  ProductFilterParams,
  ProductImage,
  ProductVariant,
  TextileType,
} from "@/types";
import type {
  PaginatedResult,
  ProductRepository,
  ShopFilterFacets,
} from "./interface";
import { createSupabasePublicClient } from "./supabase-client";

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

interface RawProductRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  care_instructions: string | null;
  textile: TextileType;
  price_ngn: number;
  compare_at_price_ngn: number | null;
  images: ProductImage[] | null;
  is_featured: boolean;
  is_new_arrival: boolean;
  is_hidden: boolean;
  created_at: string;
  categories: { slug: string } | { slug: string }[] | null;
  collections: { slug: string } | { slug: string }[] | null;
  product_variants:
    | {
        id: string;
        product_id: string;
        size: string;
        color: string;
        color_hex: string;
        sku: string;
        stock: number;
        price_override_ngn: number | null;
      }[]
    | null;
}

function unwrapSlug(
  rel: { slug: string } | { slug: string }[] | null
): string {
  if (!rel) return "";
  return Array.isArray(rel) ? (rel[0]?.slug ?? "") : rel.slug;
}

function mapProduct(row: RawProductRow): Product {
  const variants: ProductVariant[] = (row.product_variants ?? []).map((v) => ({
    id: v.id,
    productId: v.product_id,
    size: v.size,
    color: v.color,
    colorHex: v.color_hex,
    sku: v.sku,
    stock: v.stock,
    priceOverrideNgn: v.price_override_ngn ?? undefined,
  }));

  const sizeSet = new Set<string>();
  const colorMap = new Map<string, string>();
  for (const v of variants) {
    sizeSet.add(v.size);
    colorMap.set(v.color, v.colorHex);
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
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    careInstructions: row.care_instructions ?? undefined,
    textile: row.textile,
    categorySlug: unwrapSlug(row.categories),
    collectionSlug: unwrapSlug(row.collections),
    priceNgn: row.price_ngn,
    compareAtPriceNgn: row.compare_at_price_ngn ?? undefined,
    images: Array.isArray(row.images) ? row.images : [],
    variants,
    sizes,
    colors,
    isFeatured: row.is_featured,
    isNewArrival: row.is_new_arrival,
    isHidden: row.is_hidden,
    createdAt: row.created_at,
  };
}

const PRODUCT_SELECT = `
  id, slug, title, subtitle, description, care_instructions, textile,
  price_ngn, compare_at_price_ngn, images, is_featured, is_new_arrival,
  is_hidden, created_at,
  categories ( slug ),
  collections ( slug ),
  product_variants ( id, product_id, size, color, color_hex, sku, stock, price_override_ngn )
`;

export class SupabaseProductRepository implements ProductRepository {
  private get client() {
    return createSupabasePublicClient();
  }

  private async fetchAllVisible(): Promise<Product[]> {
    const { data, error } = await this.client
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("is_hidden", false);

    if (error) {
      throw new Error(`Supabase product query failed: ${error.message}`);
    }

    return ((data ?? []) as unknown as RawProductRow[]).map(mapProduct);
  }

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

    let result = await this.fetchAllVisible();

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

    if (category) result = result.filter((p) => p.categorySlug === category);
    if (collection) result = result.filter((p) => p.collectionSlug === collection);
    if (size) {
      const target = size.toLowerCase();
      result = result.filter((p) =>
        p.sizes.some((s) => s.toLowerCase() === target)
      );
    }
    if (color) {
      const target = color.toLowerCase();
      result = result.filter((p) =>
        p.colors.some((c) => c.name.toLowerCase() === target)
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
    const { data, error } = await this.client
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("slug", slug)
      .eq("is_hidden", false)
      .maybeSingle();

    if (error || !data) return null;
    return mapProduct(data as unknown as RawProductRow);
  }

  async getByIds(ids: string[]): Promise<Product[]> {
    if (ids.length === 0) return [];
    const { data, error } = await this.client
      .from("products")
      .select(PRODUCT_SELECT)
      .in("id", ids)
      .eq("is_hidden", false);

    if (error || !data) return [];
    return (data as unknown as RawProductRow[]).map(mapProduct);
  }

  async getRelated(product: Product, limit = 4): Promise<Product[]> {
    const all = await this.fetchAllVisible();
    const candidates = all.filter((p) => p.id !== product.id);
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
    const { data, error } = await this.client
      .from("categories")
      .select("id, slug, name, description")
      .order("name", { ascending: true });

    if (error) throw new Error(error.message);
    return (data ?? []).map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      description: c.description ?? undefined,
    }));
  }

  async listCollections(): Promise<Collection[]> {
    const { data, error } = await this.client
      .from("collections")
      .select("id, slug, name, tagline, hero_image_url")
      .order("name", { ascending: true });

    if (error) throw new Error(error.message);
    return (data ?? []).map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      tagline: c.tagline,
      heroImageUrl: c.hero_image_url,
    }));
  }

  async getFilterFacets(): Promise<ShopFilterFacets> {
    const [categories, collections, products] = await Promise.all([
      this.listCategories(),
      this.listCollections(),
      this.fetchAllVisible(),
    ]);

    const sizeSet = new Set<string>();
    const colorMap = new Map<string, string>();
    let minPriceNgn = Number.POSITIVE_INFINITY;
    let maxPriceNgn = 0;

    for (const p of products) {
      p.sizes.forEach((s) => sizeSet.add(s));
      p.colors.forEach((c) => colorMap.set(c.name, c.hex));
      if (p.priceNgn < minPriceNgn) minPriceNgn = p.priceNgn;
      if (p.priceNgn > maxPriceNgn) maxPriceNgn = p.priceNgn;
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
      categories,
      collections,
      sizes,
      colors,
      minPriceNgn: Number.isFinite(minPriceNgn) ? minPriceNgn : 0,
      maxPriceNgn,
    };
  }
}
