/**
 * Server-side Logout endpoint (POST /api/auth/logout).
 */

import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/config/env";
import { createSupabaseServerClient } from "@/lib/db/supabase-client";

export async function POST() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true });
  }

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  return NextResponse.json({ ok: true });
}
