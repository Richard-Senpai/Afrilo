/**
 * Product, variant, category, and collection domain types for Afrilo.
 */

export type TextileType = "adire" | "mudcloth" | "batik" | "woven";

export interface ProductVariant {
  id: string;
  productId: string;
  size: string;
  color: string;
  colorHex: string;
  sku: string;
  stock: number;
  priceOverrideNgn?: number;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  blurDataUrl?: string;
  isPrimary?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  careInstructions?: string;
  textile: TextileType;
  categorySlug: string;
  collectionSlug: string;
  priceNgn: number;
  compareAtPriceNgn?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  isFeatured: boolean;
  isNewArrival: boolean;
  isHidden: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  heroImageUrl: string;
}

export type ProductSortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc";

export interface ProductFilterParams {
  query?: string;
  category?: string;
  collection?: string;
  size?: string;
  color?: string;
  minPriceNgn?: number;
  maxPriceNgn?: number;
  sort?: ProductSortOption;
  page?: number;
  pageSize?: number;
}
