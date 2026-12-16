/**
 * Customer Order History Page (/account/orders).
 */

import Link from "next/link";
import { Package } from "lucide-react";
import { authGuard } from "@/lib/auth";
import { supabaseOrderRepository } from "@/lib/db";
import { Badge, buttonClasses } from "@/components/ui";
import { formatNaira } from "@/lib/utils/currency";

export const metadata = { title: "My Orders" };

export default async function AccountOrdersPage() {
  const session = await authGuard.requireCustomer();
  const orders = await supabaseOrderRepository.listByUser(session.userId);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          Order History
        </h2>
        <p className="mt-1 text-sm text-black/65">
          View payment references, fulfillment progress, and itemized receipts.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center rounded-[var(--radius-card)] bg-blush/45 px-6 py-14 text-center">
          <Package className="mb-3 h-7 w-7 text-burgundy" strokeWidth={1.6} />
          <p className="font-heading text-lg font-bold text-burgundy">
            You haven&apos;t placed an order yet
          </p>
          <Link
            href="/shop"
            className={buttonClasses({ variant: "primary", className: "mt-5" })}
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 transition-colors hover:border-muted-rose sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="font-heading text-lg font-bold text-burgundy">
                    {order.orderNumber}
                  </p>
                  <Badge variant="blush">{order.status.replace("_", " ")}</Badge>
                </div>
                <p className="mt-1 text-xs text-black/60">
                  Placed on{" "}
                  {new Date(order.createdAt).toLocaleDateString("en-NG", {
                    dateStyle: "long",
                  })}{" "}
                  · {order.items.length}{" "}
                  {order.items.length === 1 ? "piece" : "pieces"}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-heading text-lg font-extrabold text-black">
                  {formatNaira(order.totalNgn)}
                </p>
                <p className="text-xs font-medium text-burgundy underline underline-offset-4">
                  View details
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
