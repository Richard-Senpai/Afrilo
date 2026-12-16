/**
 * SupabaseOrderRepository — RLS-enforced customer order queries & service-role lookups.
 */

import type { Order, OrderItem, OrderStatus, ShippingAddress } from "@/types";
import type { OrderRepository } from "./interface";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
} from "./supabase-client";

interface RawOrderRow {
  id: string;
  order_number: string;
  user_id: string;
  status: OrderStatus;
  subtotal_ngn: number;
  shipping_ngn: number;
  total_ngn: number;
  currency: "NGN";
  payment_provider: string;
  payment_reference: string | null;
  shipping_address: ShippingAddress;
  created_at: string;
  updated_at: string;
  order_items:
    | {
        id: string;
        product_id: string | null;
        variant_id: string | null;
        title: string;
        size: string;
        color: string;
        image_url: string;
        unit_price_ngn: number;
        quantity: number;
      }[]
    | null;
}

const ORDER_SELECT = `
  id, order_number, user_id, status, subtotal_ngn, shipping_ngn, total_ngn,
  currency, payment_provider, payment_reference, shipping_address,
  created_at, updated_at,
  order_items (
    id, product_id, variant_id, title, size, color, image_url, unit_price_ngn, quantity
  )
`;

function mapOrder(row: RawOrderRow): Order {
  const items: OrderItem[] = (row.order_items ?? []).map((item) => ({
    id: item.id,
    productId: item.product_id ?? "",
    variantId: item.variant_id ?? "",
    title: item.title,
    size: item.size,
    color: item.color,
    imageUrl: item.image_url,
    unitPriceNgn: item.unit_price_ngn,
    quantity: item.quantity,
  }));

  return {
    id: row.id,
    orderNumber: row.order_number,
    userId: row.user_id,
    status: row.status,
    subtotalNgn: row.subtotal_ngn,
    shippingNgn: row.shipping_ngn,
    totalNgn: row.total_ngn,
    currency: row.currency,
    paymentProvider: row.payment_provider,
    paymentReference: row.payment_reference ?? undefined,
    shippingAddress: row.shipping_address,
    items,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class SupabaseOrderRepository implements OrderRepository {
  async listByUser(userId: string): Promise<Order[]> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("orders")
      .select(ORDER_SELECT)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return ((data ?? []) as unknown as RawOrderRow[]).map(mapOrder);
  }

  async listAll(status?: OrderStatus): Promise<Order[]> {
    const supabase = await createSupabaseServerClient();
    let query = supabase
      .from("orders")
      .select(ORDER_SELECT)
      .order("created_at", { ascending: false });

    if (status) query = query.eq("status", status);
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return ((data ?? []) as unknown as RawOrderRow[]).map(mapOrder);
  }

  async getById(orderId: string): Promise<Order | null> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("orders")
      .select(ORDER_SELECT)
      .eq("id", orderId)
      .maybeSingle();

    if (error || !data) return null;
    return mapOrder(data as unknown as RawOrderRow);
  }

  async getByReferenceForUser(
    reference: string,
    userId: string
  ): Promise<Order | null> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("orders")
      .select(ORDER_SELECT)
      .eq("payment_reference", reference)
      .eq("user_id", userId)
      .maybeSingle();

    if (error || !data) return null;
    return mapOrder(data as unknown as RawOrderRow);
  }

  async getByIdWithServiceRole(orderId: string): Promise<Order | null> {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("orders")
      .select(ORDER_SELECT)
      .eq("id", orderId)
      .maybeSingle();

    if (error || !data) return null;
    return mapOrder(data as unknown as RawOrderRow);
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<Order> {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("orders")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", orderId)
      .select(ORDER_SELECT)
      .single();

    if (error || !data) {
      throw new Error(error?.message ?? "Failed to update order status");
    }
    return mapOrder(data as unknown as RawOrderRow);
  }
}

export const supabaseOrderRepository = new SupabaseOrderRepository();
