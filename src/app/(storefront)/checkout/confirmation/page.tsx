/**
 * Server-Verified Order Confirmation Page (/checkout/confirmation?ref=...).
 * Only renders an order that actually exists in Supabase for the signed-in user
 * after server-side Paystack verification.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Check } from "lucide-react";
import { authGuard } from "@/lib/auth";
import { supabaseOrderRepository } from "@/lib/db";
import { Badge, Container, buttonClasses } from "@/components/ui";
import { ClearCartOnMount } from "@/components/checkout/ClearCartOnMount";
import { formatNaira } from "@/lib/utils/currency";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Order Confirmed" };

interface ConfirmationPageProps {
  searchParams: Promise<{ ref?: string }>;
}

export default async function CheckoutConfirmationPage({
  searchParams,
}: ConfirmationPageProps) {
  const session = await authGuard.getCurrentSession();
  if (!session) {
    redirect("/login?next=/account/orders");
  }

  const { ref } = await searchParams;
  const order = ref
    ? await supabaseOrderRepository.getByReferenceForUser(ref, session.userId)
    : null;

  if (!order) {
    return (
      <div className="py-16">
        <Container size="narrow" className="text-center">
          <h1 className="font-heading text-3xl font-extrabold text-burgundy">
            Verifying your payment...
          </h1>
          <p className="mt-3 text-sm text-black/70">
            We couldn&apos;t find a finalized order for that reference yet. Check
            your order history in a moment or contact our atelier.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/account/orders"
              className={buttonClasses({ variant: "primary" })}
            >
              View My Orders
            </Link>
            <Link
              href="/shop"
              className={buttonClasses({ variant: "outline" })}
            >
              Back to Shop
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-20">
      <ClearCartOnMount />
      <Container size="narrow">
        <div className="rounded-[var(--radius-editorial)] border border-[var(--border-subtle)] bg-white p-8 sm:p-12">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-burgundy text-blush">
              <Check className="h-8 w-8" />
            </span>
            <Badge variant="blush" className="mt-5">
              Payment Verified
            </Badge>
            <h1 className="mt-3 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
              Thank you for your Afrilo order
            </h1>
            <p className="mt-2 max-w-md text-sm text-black/70">
              Order <strong>{order.orderNumber}</strong> is confirmed and an
              itemized receipt has been sent to <strong>{session.email}</strong>.
            </p>
          </div>

          <div className="mt-8 rounded-[var(--radius-card)] bg-blush/55 p-6 text-sm">
            <div className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-black/65">Payment Reference</span>
              <span className="font-mono text-xs font-semibold text-burgundy">
                {order.paymentReference}
              </span>
            </div>

            <ul className="mt-4 flex flex-col gap-3">
              {order.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-4">
                  <span>
                    <strong>{item.title}</strong> ({item.size} · {item.color}) ×{" "}
                    {item.quantity}
                  </span>
                  <span className="font-semibold text-burgundy">
                    {formatNaira(item.unitPriceNgn * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex justify-between border-t border-[var(--border-subtle)] pt-4 font-heading text-lg font-extrabold text-burgundy">
              <span>Total Paid</span>
              <span>{formatNaira(order.totalNgn)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`/account/orders/${order.id}`}
              className={buttonClasses({ variant: "primary" })}
            >
              View Order Details
            </Link>
            <Link
              href="/shop"
              className={buttonClasses({ variant: "outline" })}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
