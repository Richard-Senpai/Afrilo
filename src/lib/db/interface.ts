/**
 * Database abstraction interfaces.
 * All feature and service modules talk to these contracts so Supabase
 * stays encapsulated inside src/lib/db.
 */

import type {
  Category,
  Collection,
  Order,
  OrderStatus,
  Product,
  ProductFilterParams,
  SavedAddress,
  UserInteractionEvent,
  UserProfile,
} from "@/types";

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ShopFilterFacets {
  categories: Category[];
  collections: Collection[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  minPriceNgn: number;
  maxPriceNgn: number;
}

export interface ProductRepository {
  list(filters?: ProductFilterParams): Promise<PaginatedResult<Product>>;
  getBySlug(slug: string): Promise<Product | null>;
  getByIds(ids: string[]): Promise<Product[]>;
  getRelated(product: Product, limit?: number): Promise<Product[]>;
  listCategories(): Promise<Category[]>;
  listCollections(): Promise<Collection[]>;
  getFilterFacets(): Promise<ShopFilterFacets>;
}

export interface OrderRepository {
  listByUser(userId: string): Promise<Order[]>;
  listAll(status?: OrderStatus): Promise<Order[]>;
  getById(orderId: string): Promise<Order | null>;
  updateStatus(orderId: string, status: OrderStatus): Promise<Order>;
}

export interface UserRepository {
  getProfile(userId: string): Promise<UserProfile | null>;
  listAddresses(userId: string): Promise<SavedAddress[]>;
  recordEvent(event: Omit<UserInteractionEvent, "id" | "createdAt">): Promise<void>;
}
