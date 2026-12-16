/**
 * Guest-to-Account Cart Merge endpoint (POST /api/cart/merge).
 * Validates incoming guest cart items with Zod and merges them into Supabase cart_items.
 */

import { NextResponse } from "next/server";
import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { cartMergeSchema } from "@/lib/validation/schemas";
import { isSupabaseConfigured } from "@/config/env";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  try {
    const session = await authGuard.requireCustomer();
    const body = (await request.json()) as unknown;
    const parsed = cartMergeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid cart items.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const merged = await supabaseUserRepository.mergeGuestCart(
      session.userId,
      parsed.data.items
    );

    return NextResponse.json({ items: merged });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unauthorized";
    const status = message.startsWith("AUTH_REQUIRED") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
