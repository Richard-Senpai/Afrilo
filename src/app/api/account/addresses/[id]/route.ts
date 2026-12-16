/**
 * Single Saved Address API (PATCH, DELETE /api/account/addresses/[id]).
 */

import { NextResponse } from "next/server";
import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { addressSchema } from "@/lib/validation/schemas";
import { isSupabaseConfigured } from "@/config/env";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: RouteContext) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  try {
    const session = await authGuard.requireCustomer();
    const { id } = await params;
    const body = (await request.json()) as unknown;
    const parsed = addressSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid address fields." },
        { status: 400 }
      );
    }

    const address = await supabaseUserRepository.updateAddress(
      session.userId,
      id,
      {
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
      }
    );

    return NextResponse.json({ address });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update address.";
    const status = message.startsWith("AUTH_REQUIRED") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  try {
    const session = await authGuard.requireCustomer();
    const { id } = await params;
    await supabaseUserRepository.deleteAddress(session.userId, id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete address.";
    const status = message.startsWith("AUTH_REQUIRED") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
