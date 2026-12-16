/**
 * Typed environment variable accessors for Afrilo.
 * Secrets are read exclusively from process.env (.env.local) and NEVER hardcoded.
 * Paystack defaults strictly to TEST mode unless NEXT_PUBLIC_PAYSTACK_MODE="live".
 */

import type { PaymentMode } from "@/types/payment";

export function getPublicEnv() {
  const paystackMode: PaymentMode =
    process.env.NEXT_PUBLIC_PAYSTACK_MODE === "live" ? "live" : "test";

  return {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    paystackMode,
    paystackPublicKey: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ?? "",
  };
}

export function getServerEnv() {
  const pub = getPublicEnv();
  return {
    ...pub,
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
    paystackSecretKey: process.env.PAYSTACK_SECRET_KEY ?? "",
    paystackWebhookSecret: process.env.PAYSTACK_WEBHOOK_SECRET ?? "",
  };
}

export function isSupabaseConfigured(): boolean {
  const { supabaseUrl, supabaseAnonKey } = getPublicEnv();
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes("your-project-ref")
  );
}
