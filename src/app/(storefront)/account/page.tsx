/**
 * Customer Dashboard Overview (/account).
 */

import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { authGuard } from "@/lib/auth";
import { supabaseOrderRepository, supabaseUserRepository } from "@/lib/db";
import { Badge, buttonClasses } from "@/components/ui";
import { formatNaira } from "@/lib/utils/currency";

export const metadata = { title: "Account Overview" };

export default async function AccountOverviewPage() {
  const session = await authGuard.requireCustomer();
  const [orders, addresses, wishlistIds] = await Promise.all([
    supabaseOrderRepository.listByUser(session.userId),
    supabaseUserRepository.listAddresses(session.userId),
    supabaseUserRepository.listWishlistIds(session.userId),
  ]);

  const recentOrders = orders.slice(0, 3);

  return (
    <div className="flex flex-col gap-10">
      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/account/orders"
          className="rounded-[var(--radius-card)] bg-blush p-6 transition-colors hover:border hover:border-muted-rose"
        >
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-burgundy/75">
            Orders
          </p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-burgundy">
            {orders.length}
          </p>
        </Link>
        <Link
          href="/account/addresses"
          className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 transition-colors hover:border-muted-rose"
        >
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-black/55">
            Saved Addresses
          </p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-burgundy">
            {addresses.length}
          </p>
        </Link>
        <Link
          href="/account/wishlist"
          className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 transition-colors hover:border-muted-rose"
        >
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-black/55">
            Wishlist Items
          </p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-burgundy">
            {wishlistIds.length}
          </p>
        </Link>
      </div>

      {/* Recent Orders */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            Recent Orders
          </h2>
          {orders.length > 0 && (
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-burgundy hover:text-black"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {recentOrders.length === 0 ? (
          <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white px-6 py-12 text-center">
            <Package className="mb-3 h-7 w-7 text-burgundy" strokeWidth={1.6} />
            <p className="font-heading text-lg font-bold text-burgundy">
              No orders placed yet
            </p>
            <p className="mt-1 text-sm text-black/65">
              When you complete an order, its status and tracking details will
              appear here.
            </p>
            <Link
              href="/shop"
              className={buttonClasses({ variant: "primary", className: "mt-5" })}
            >
              Explore the Collection
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {recentOrders.map((order) => (
              <Link
                key={order.id}
                href={`/account/orders/${order.id}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-5 transition-colors hover:border-muted-rose"
              >
                <div>
                  <p className="font-heading text-base font-bold text-burgundy">
                    {order.orderNumber}
                  </p>
                  <p className="mt-0.5 text-xs text-black/60">
                    {new Date(order.createdAt).toLocaleDateString("en-NG", {
                      dateStyle: "medium",
                    })}{" "}
                    · {order.items.length}{" "}
                    {order.items.length === 1 ? "item" : "items"}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="blush">{order.status.replace("_", " ")}</Badge>
                  <span className="font-heading text-base font-bold text-black">
                    {formatNaira(order.totalNgn)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
