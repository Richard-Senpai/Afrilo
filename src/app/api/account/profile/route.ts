/**
 * Customer Profile API (GET, PATCH /api/account/profile).
 * Validated with Zod; RLS prevents customers from modifying their role.
 */

import { NextResponse } from "next/server";
import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { profileUpdateSchema } from "@/lib/validation/schemas";
import { isSupabaseConfigured } from "@/config/env";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  try {
    const session = await authGuard.requireCustomer();
    const profile = await supabaseUserRepository.getProfile(session.userId);
    return NextResponse.json({ profile });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PATCH(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }
  try {
    const session = await authGuard.requireCustomer();
    const body = (await request.json()) as unknown;
    const parsed = profileUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid profile data." },
        { status: 400 }
      );
    }

    const profile = await supabaseUserRepository.updateProfile(session.userId, {
      fullName: parsed.data.fullName,
      phone: parsed.data.phone || undefined,
    });

    return NextResponse.json({ profile });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update profile.";
    const status = message.startsWith("AUTH_REQUIRED") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
