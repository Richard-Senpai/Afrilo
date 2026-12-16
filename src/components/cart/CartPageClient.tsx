"use client";

/**
 * CartPageClient — full shopping bag view with stock-aware quantity controls,
 * shipping threshold indicator, and checkout handoff.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Badge, buttonClasses } from "@/components/ui";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { formatNaira } from "@/lib/utils/currency";

const FREE_LAGOS_THRESHOLD = 150000;

export function CartPageClient() {
  const { items, subtotal, itemCount, updateQuantity, removeItem } = useCart();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[var(--radius-editorial)] bg-blush/55 px-6 py-20 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-burgundy">
          <ShoppingBag className="h-7 w-7" strokeWidth={1.6} />
        </div>
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          Your shopping bag is empty
        </h2>
        <p className="mt-2 max-w-md text-sm text-black/70">
          Browse adire coats, tailored mudcloth sets, and wax-resist batik pieces
          crafted for all sizes and all ages.
        </p>
        <Link
          href="/shop"
          className={buttonClasses({ variant: "primary", className: "mt-6" })}
        >
          Explore the Collection
        </Link>
      </div>
    );
  }

  const remainingForFreeLagos = Math.max(0, FREE_LAGOS_THRESHOLD - subtotal);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      {/* Items List */}
      <div className="flex flex-col gap-4 lg:col-span-8">
        <div className="rounded-[var(--radius-control)] bg-blush/65 px-5 py-3.5 text-xs font-medium text-burgundy">
          {remainingForFreeLagos === 0
            ? "Your bag qualifies for complimentary Lagos Express delivery."
            : `Add ${formatNaira(remainingForFreeLagos)} more for complimentary Lagos Express delivery.`}
        </div>

        <ul className="divide-y divide-[var(--border-subtle)] rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white px-6">
          {items.map((item) => (
            <li
              key={item.variantKey}
              className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative h-28 w-22 shrink-0 overflow-hidden rounded-[var(--radius-control)] bg-blush"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="88px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col gap-1">
                <Link
                  href={`/product/${item.slug}`}
                  className="font-heading text-base font-bold text-black hover:text-burgundy"
                >
                  {item.title}
                </Link>
                <p className="text-xs text-black/60">
                  Size {item.size} · {item.color}
                </p>
                <p className="mt-1 text-sm font-semibold text-burgundy">
                  {formatNaira(item.unitPriceNgn)} each
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <div className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    aria-label={`Decrease quantity for ${item.title}`}
                    onClick={() =>
                      updateQuantity(item.variantKey, item.quantity - 1)
                    }
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-black hover:bg-blush hover:text-burgundy"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity for ${item.title}`}
                    disabled={item.quantity >= item.maxStock}
                    onClick={() =>
                      updateQuantity(item.variantKey, item.quantity + 1)
                    }
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-black hover:bg-blush hover:text-burgundy disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-heading text-base font-extrabold text-black">
                    {formatNaira(item.unitPriceNgn * item.quantity)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => removeItem(item.variantKey)}
                    className="cursor-pointer p-1.5 text-black/50 hover:text-burgundy"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Order Summary */}
      <aside className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 lg:sticky lg:top-24 lg:col-span-4 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-burgundy">
            Order Summary
          </h2>
          <Badge variant="blush">{itemCount} items</Badge>
        </div>

        <dl className="flex flex-col gap-3 border-y border-[var(--border-subtle)] py-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-black/65">Subtotal</dt>
            <dd className="font-semibold text-black">{formatNaira(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-black/65">Delivery</dt>
            <dd className="text-xs text-black/60">Calculated at checkout</dd>
          </div>
        </dl>

        <Link
          href="/checkout"
          className={buttonClasses({ variant: "primary", size: "lg", fullWidth: true })}
        >
          Proceed to Checkout
          <ArrowRight className="h-4 w-4" />
        </Link>

        {!user && (
          <p className="text-xs leading-relaxed text-black/60">
            Account sign-in is required at checkout so we can send order tracking
            updates—your bag stays intact when you sign in or register.
          </p>
        )}

        <Link
          href="/shop"
          className="text-center text-xs font-medium text-burgundy underline underline-offset-4 hover:text-black"
        >
          Continue Shopping
        </Link>
      </aside>
    </div>
  );
}
