import { isSupabaseConfigured } from "@/config/env";
import type { ProductRepository } from "./interface";
import { MockProductRepository } from "./mock-product-repository";
import { SupabaseProductRepository } from "./supabase-product-repository";

export * from "./interface";
export { createSupabaseBrowserClient } from "./supabase-browser";
export {
  createSupabasePublicClient,
  createSupabaseServerClient,
  createSupabaseServiceClient,
} from "./supabase-client";
export { MockProductRepository } from "./mock-product-repository";
export { SupabaseProductRepository } from "./supabase-product-repository";
export {
  SupabaseOrderRepository,
  supabaseOrderRepository,
} from "./supabase-order-repository";
export {
  SupabaseUserRepository,
  supabaseUserRepository,
} from "./supabase-user-repository";

const mockRepo = new MockProductRepository();
const supabaseRepo = new SupabaseProductRepository();

/**
 * Returns real SupabaseProductRepository when Supabase env vars are set in .env.local;
 * safely falls back to MockProductRepository during offline/unconfigured local preview.
 */
export function getProductRepository(): ProductRepository {
  return isSupabaseConfigured() ? supabaseRepo : mockRepo;
}
