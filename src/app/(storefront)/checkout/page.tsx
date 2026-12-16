/**
 * Account-Gated Checkout Page (/checkout).
 * Redirects unauthenticated guests to /login?next=/checkout with their bag intact.
 */

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { authGuard } from "@/lib/auth";
import { supabaseUserRepository } from "@/lib/db";
import { Container } from "@/components/ui";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Afrilo order securely with Paystack (NGN).",
};

interface CheckoutPageProps {
  searchParams: Promise<{ paymentError?: string }>;
}

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const session = await authGuard.getCurrentSession();
  if (!session) {
    redirect("/login?next=/checkout");
  }

  const [addresses, params] = await Promise.all([
    supabaseUserRepository.listAddresses(session.userId),
    searchParams,
  ]);

  return (
    <div className="py-10 lg:py-16">
      <Container>
        <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
            Secure Checkout
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
            Complete Your Order
          </h1>
        </header>

        <CheckoutClient
          userEmail={session.email}
          userFullName={session.profile?.fullName ?? ""}
          savedAddresses={addresses}
          initialPaymentError={params.paymentError}
        />
      </Container>
    </div>
  );
}
