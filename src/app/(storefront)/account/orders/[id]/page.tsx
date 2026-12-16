/**
 * Customer Order Detail Page (/account/orders/[id]).
 * Protected by RLS so customers can strictly view only their own orders.
 */

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { authGuard } from "@/lib/auth";
import { supabaseOrderRepository } from "@/lib/db";
import { Badge } from "@/components/ui";
import { formatNaira } from "@/lib/utils/currency";

interface OrderDetailProps {
  params: Promise<{ id: string }>;
}

export const metadata = { title: "Order Details" };

export default async function AccountOrderDetailPage({
  params,
}: OrderDetailProps) {
  const session = await authGuard.requireCustomer();
  const { id } = await params;
  const order = await supabaseOrderRepository.getById(id);

  if (!order || order.userId !== session.userId) {
    notFound();
  }

  const addr = order.shippingAddress;

  return (
    <div className="flex flex-col gap-8">
      <Link
        href="/account/orders"
        className="inline-flex w-fit items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-burgundy hover:text-black"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Orders
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <div>
          <h2 className="font-heading text-2xl font-extrabold text-burgundy sm:text-3xl">
            {order.orderNumber}
          </h2>
          <p className="mt-1 text-xs text-black/60">
            Placed{" "}
            {new Date(order.createdAt).toLocaleString("en-NG", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
            {order.paymentReference ? ` · Ref: ${order.paymentReference}` : ""}
          </p>
        </div>
        <Badge variant="burgundy">{order.status.replace("_", " ")}</Badge>
      </div>

      {/* Line Items */}
      <ul className="divide-y divide-[var(--border-subtle)] rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white px-6">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-5">
            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-[var(--radius-control)] bg-blush">
              {item.imageUrl && (
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex-1">
              <p className="font-heading text-sm font-bold text-black">
                {item.title}
              </p>
              <p className="mt-0.5 text-xs text-black/60">
                Size {item.size} · {item.color} · Qty {item.quantity}
              </p>
            </div>
            <p className="font-heading text-sm font-bold text-burgundy">
              {formatNaira(item.unitPriceNgn * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      {/* Totals & Delivery Address */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[var(--radius-card)] bg-blush/50 p-6 text-sm">
          <h3 className="font-heading text-base font-bold text-burgundy">
            Delivery Address
          </h3>
          <p className="mt-3 leading-relaxed text-black/80">
            <strong>{addr.fullName}</strong>
            <br />
            {addr.line1}
            {addr.line2 ? `, ${addr.line2}` : ""}
            <br />
            {addr.city}, {addr.state}, {addr.country}
            {addr.postalCode ? ` ${addr.postalCode}` : ""}
            <br />
            {addr.phone}
          </p>
        </div>

        <div className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 text-sm">
          <h3 className="font-heading text-base font-bold text-burgundy">
            Payment Summary
          </h3>
          <dl className="mt-3 flex flex-col gap-2">
            <div className="flex justify-between">
              <dt className="text-black/65">Subtotal</dt>
              <dd>{formatNaira(order.subtotalNgn)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-black/65">Shipping</dt>
              <dd>
                {order.shippingNgn === 0
                  ? "Complimentary"
                  : formatNaira(order.shippingNgn)}
              </dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-[var(--border-subtle)] pt-3 font-heading text-base font-extrabold text-burgundy">
              <dt>Total Paid</dt>
              <dd>{formatNaira(order.totalNgn)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
