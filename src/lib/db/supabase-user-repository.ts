/**
 * SupabaseUserRepository — RLS-protected customer profile, addresses, wishlist,
 * and cart sync operations.
 */

import type {
  CartItem,
  SavedAddress,
  UserInteractionEvent,
  UserProfile,
} from "@/types";
import type { UserRepository } from "./interface";
import { createSupabaseServerClient } from "./supabase-client";

export class SupabaseUserRepository implements UserRepository {
  async getProfile(userId: string): Promise<UserProfile | null> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("profiles")
      .select("id, email, full_name, phone, role, created_at")
      .eq("id", userId)
      .maybeSingle();

    if (error || !data) return null;
    return {
      id: data.id,
      email: data.email,
      fullName: data.full_name,
      phone: data.phone ?? undefined,
      role: data.role === "admin" ? "admin" : "customer",
      createdAt: data.created_at,
    };
  }

  async updateProfile(
    userId: string,
    updates: { fullName: string; phone?: string }
  ): Promise<UserProfile> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("profiles")
      .update({
        full_name: updates.fullName,
        phone: updates.phone || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId)
      .select("id, email, full_name, phone, role, created_at")
      .single();

    if (error || !data) {
      throw new Error(error?.message ?? "Could not update profile.");
    }

    return {
      id: data.id,
      email: data.email,
      fullName: data.full_name,
      phone: data.phone ?? undefined,
      role: data.role === "admin" ? "admin" : "customer",
      createdAt: data.created_at,
    };
  }

  async listAddresses(userId: string): Promise<SavedAddress[]> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("addresses")
      .select("*")
      .eq("user_id", userId)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      userId: row.user_id,
      label: row.label,
      fullName: row.full_name,
      phone: row.phone,
      line1: row.line1,
      line2: row.line2 ?? undefined,
      city: row.city,
      state: row.state,
      country: row.country,
      postalCode: row.postal_code ?? undefined,
      isDefault: row.is_default,
    }));
  }

  async createAddress(
    userId: string,
    input: Omit<SavedAddress, "id" | "userId">
  ): Promise<SavedAddress> {
    const supabase = await createSupabaseServerClient();
    if (input.isDefault) {
      await supabase
        .from("addresses")
        .update({ is_default: false })
        .eq("user_id", userId);
    }

    const { data, error } = await supabase
      .from("addresses")
      .insert({
        user_id: userId,
        label: input.label,
        full_name: input.fullName,
        phone: input.phone,
        line1: input.line1,
        line2: input.line2 || null,
        city: input.city,
        state: input.state,
        country: input.country,
        postal_code: input.postalCode || null,
        is_default: input.isDefault,
      })
      .select("*")
      .single();

    if (error || !data) {
      throw new Error(error?.message ?? "Failed to save address.");
    }

    return {
      id: data.id,
      userId: data.user_id,
      label: data.label,
      fullName: data.full_name,
      phone: data.phone,
      line1: data.line1,
      line2: data.line2 ?? undefined,
      city: data.city,
      state: data.state,
      country: data.country,
      postalCode: data.postal_code ?? undefined,
      isDefault: data.is_default,
    };
  }

  async updateAddress(
    userId: string,
    addressId: string,
    input: Omit<SavedAddress, "id" | "userId">
  ): Promise<SavedAddress> {
    const supabase = await createSupabaseServerClient();
    if (input.isDefault) {
      await supabase
        .from("addresses")
        .update({ is_default: false })
        .eq("user_id", userId);
    }

    const { data, error } = await supabase
      .from("addresses")
      .update({
        label: input.label,
        full_name: input.fullName,
        phone: input.phone,
        line1: input.line1,
        line2: input.line2 || null,
        city: input.city,
        state: input.state,
        country: input.country,
        postal_code: input.postalCode || null,
        is_default: input.isDefault,
      })
      .eq("id", addressId)
      .eq("user_id", userId)
      .select("*")
      .single();

    if (error || !data) {
      throw new Error(error?.message ?? "Failed to update address.");
    }

    return {
      id: data.id,
      userId: data.user_id,
      label: data.label,
      fullName: data.full_name,
      phone: data.phone,
      line1: data.line1,
      line2: data.line2 ?? undefined,
      city: data.city,
      state: data.state,
      country: data.country,
      postalCode: data.postal_code ?? undefined,
      isDefault: data.is_default,
    };
  }

  async deleteAddress(userId: string, addressId: string): Promise<void> {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase
      .from("addresses")
      .delete()
      .eq("id", addressId)
      .eq("user_id", userId);

    if (error) throw new Error(error.message);
  }

  async listWishlistIds(userId: string): Promise<string[]> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("wishlists")
      .select("product_id")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => row.product_id as string);
  }

  async mergeWishlistIds(userId: string, productIds: string[]): Promise<string[]> {
    const supabase = await createSupabaseServerClient();
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const validIds = productIds.filter((id) => uuidRegex.test(id));

    if (validIds.length > 0) {
      await supabase
        .from("wishlists")
        .upsert(
          validIds.map((product_id) => ({ user_id: userId, product_id })),
          { onConflict: "user_id,product_id", ignoreDuplicates: true }
        );
    }

    return this.listWishlistIds(userId);
  }

  async toggleWishlistItem(
    userId: string,
    productId: string,
    add: boolean
  ): Promise<void> {
    const supabase = await createSupabaseServerClient();
    if (add) {
      await supabase
        .from("wishlists")
        .upsert(
          { user_id: userId, product_id: productId },
          { onConflict: "user_id,product_id", ignoreDuplicates: true }
        );
    } else {
      await supabase
        .from("wishlists")
        .delete()
        .eq("user_id", userId)
        .eq("product_id", productId);
    }
  }

  async listSyncedCart(userId: string): Promise<CartItem[]> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("cart_items")
      .select(
        `
        quantity,
        product_id,
        variant_id,
        products ( slug, title, price_ngn, images ),
        product_variants ( size, color, stock, price_override_ngn )
      `
      )
      .eq("user_id", userId);

    if (error || !data) return [];

    const items: CartItem[] = [];
    for (const raw of data as unknown as Array<{
      quantity: number;
      product_id: string;
      variant_id: string;
      products:
        | {
            slug: string;
            title: string;
            price_ngn: number;
            images: { url: string }[] | null;
          }
        | null;
      product_variants:
        | {
            size: string;
            color: string;
            stock: number;
            price_override_ngn: number | null;
          }
        | null;
    }>) {
      if (!raw.products || !raw.product_variants) continue;
      if (raw.product_variants.stock <= 0) continue;

      items.push({
        variantKey: raw.variant_id,
        productId: raw.product_id,
        variantId: raw.variant_id,
        slug: raw.products.slug,
        title: raw.products.title,
        imageUrl:
          raw.products.images?.[0]?.url ?? "/images/editorial/adire-craft.jpg",
        size: raw.product_variants.size,
        color: raw.product_variants.color,
        unitPriceNgn:
          raw.product_variants.price_override_ngn ?? raw.products.price_ngn,
        quantity: Math.min(raw.quantity, raw.product_variants.stock),
        maxStock: raw.product_variants.stock,
      });
    }
    return items;
  }

  async mergeGuestCart(
    userId: string,
    guestItems: { productId: string; variantId: string; quantity: number }[]
  ): Promise<CartItem[]> {
    const supabase = await createSupabaseServerClient();
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    const { data: existingRows } = await supabase
      .from("cart_items")
      .select("variant_id, quantity")
      .eq("user_id", userId);

    const existingMap = new Map<string, number>();
    for (const row of existingRows ?? []) {
      existingMap.set(row.variant_id as string, row.quantity as number);
    }

    for (const item of guestItems) {
      if (!uuidRegex.test(item.productId) || !uuidRegex.test(item.variantId)) {
        continue;
      }
      const nextQty = Math.min(
        20,
        (existingMap.get(item.variantId) ?? 0) + item.quantity
      );
      await supabase.from("cart_items").upsert(
        {
          user_id: userId,
          product_id: item.productId,
          variant_id: item.variantId,
          quantity: nextQty,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,variant_id" }
      );
    }

    return this.listSyncedCart(userId);
  }

  async recordEvent(
    event: Omit<UserInteractionEvent, "id" | "createdAt">
  ): Promise<void> {
    const supabase = await createSupabaseServerClient();
    await supabase.from("user_events").insert({
      user_id: event.userId,
      product_id: event.productId,
      event_type: event.eventType,
      category_slug: event.categorySlug ?? null,
      size: event.size ?? null,
      color: event.color ?? null,
    });
  }
}

export const supabaseUserRepository = new SupabaseUserRepository();
