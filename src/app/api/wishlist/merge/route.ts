/**
 * Guest-to-Account Wishlist Merge & Toggle endpoint (/api/wishlist/merge).
 */

import { NextResponse } from "next/server";
import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { wishlistMergeSchema } from "@/lib/validation/schemas";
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
    const parsed = wishlistMergeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid wishlist payload." },
        { status: 400 }
      );
    }

    const mergedIds = await supabaseUserRepository.mergeWishlistIds(
      session.userId,
      parsed.data.productIds
    );

    return NextResponse.json({ productIds: mergedIds });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unauthorized";
    const status = message.startsWith("AUTH_REQUIRED") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
