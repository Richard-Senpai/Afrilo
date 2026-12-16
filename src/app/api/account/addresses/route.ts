/**
 * Customer Saved Addresses API (GET, POST /api/account/addresses).
 */

import { NextResponse } from "next/server";
import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { addressSchema } from "@/lib/validation/schemas";
import { isSupabaseConfigured } from "@/config/env";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  try {
    const session = await authGuard.requireCustomer();
    const addresses = await supabaseUserRepository.listAddresses(session.userId);
    return NextResponse.json({ addresses });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  try {
    const session = await authGuard.requireCustomer();
    const body = (await request.json()) as unknown;
    const parsed = addressSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid address fields." },
        { status: 400 }
      );
    }

    const address = await supabaseUserRepository.createAddress(session.userId, {
      label: parsed.data.label,
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      line1: parsed.data.line1,
      line2: parsed.data.line2 || undefined,
      city: parsed.data.city,
      state: parsed.data.state,
      country: parsed.data.country,
      postalCode: parsed.data.postalCode || undefined,
      isDefault: parsed.data.isDefault,
    });

    return NextResponse.json({ address }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save address.";
    const status = message.startsWith("AUTH_REQUIRED") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
