/**
 * Supabase Auth server session reader and RBAC guards.
 * Role checks always verify the server-side `profiles.role` column protected by RLS.
 */

import { isSupabaseConfigured } from "@/config/env";
import { createSupabaseServerClient } from "@/lib/db/supabase-client";
import type { AuthGuard, AuthSession } from "./interface";
import type { UserProfile, UserRole } from "@/types";

export class SupabaseAuthGuard implements AuthGuard {
  async getCurrentSession(): Promise<AuthSession | null> {
    if (!isSupabaseConfigured()) return null;

    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) return null;

    const { data: profileRow } = await supabase
      .from("profiles")
      .select("id, email, full_name, phone, role, created_at")
      .eq("id", user.id)
      .single();

    const role: UserRole =
      profileRow?.role === "admin" ? "admin" : "customer";

    const profile: UserProfile | null = profileRow
      ? {
          id: profileRow.id,
          email: profileRow.email ?? user.email ?? "",
          fullName: profileRow.full_name ?? "",
          phone: profileRow.phone ?? undefined,
          role,
          createdAt: profileRow.created_at,
        }
      : null;

    return {
      userId: user.id,
      email: user.email ?? "",
      role,
      profile,
    };
  }

  async requireCustomer(): Promise<AuthSession> {
    const session = await this.getCurrentSession();
    if (!session) {
      throw new Error("AUTH_REQUIRED: Please sign in to continue.");
    }
    return session;
  }

  async requireAdmin(): Promise<AuthSession> {
    const session = await this.getCurrentSession();
    if (!session || session.role !== "admin") {
      throw new Error("FORBIDDEN: Admin privileges required.");
    }
    return session;
  }
}

export const authGuard: AuthGuard = new SupabaseAuthGuard();
