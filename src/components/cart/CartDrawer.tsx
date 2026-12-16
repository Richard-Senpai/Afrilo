"use client";

/**
 * CartDrawer — slide-in shopping bag drawer accessible from Header and MobileBottomBar.
 */

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Drawer, buttonClasses } from "@/components/ui";
import { useCartContext } from "@/features/cart/CartContext";
import { formatNaira } from "@/lib/utils/currency";

export function CartDrawer() {
  const { items, isOpen, closeCart, itemCount, subtotal, updateQuantity, removeItem } =
    useCartContext();

  return (
    <Drawer
      isOpen={isOpen}
      onClose={closeCart}
      title={`Your Bag (${itemCount})`}
      side="right"
      footer={
        items.length > 0 ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-black/70">Subtotal</span>
              <span className="font-heading text-lg font-bold text-burgundy">
                {formatNaira(subtotal)}
              </span>
            </div>
            <p className="text-xs text-black/55">
              Shipping and Paystack checkout calculated at the next step. Account sign-in is required to complete your order.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <Link
                href="/cart"
                onClick={closeCart}
                className={buttonClasses({ variant: "outline", fullWidth: true })}
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className={buttonClasses({ variant: "primary", fullWidth: true })}
              >
                Checkout
              </Link>
            </div>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blush text-burgundy">
            <ShoppingBag className="h-7 w-7" strokeWidth={1.6} />
          </div>
          <h3 className="font-heading text-xl font-bold text-burgundy">
            Your bag is empty
          </h3>
          <p className="mt-2 max-w-xs text-sm text-black/65">
            Explore hand-dyed adire, tailored mudcloth, and sculpted batik crafted for all sizes and all ages.
          </p>
          <Link
            href="/shop"
            onClick={closeCart}
            className={buttonClasses({ variant: "primary", className: "mt-6" })}
          >
            Explore the Collection
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col divide-y divide-[var(--border-subtle)]">
          {items.map((item) => (
            <li key={item.variantKey} className="flex gap-4 py-4 first:pt-0">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[var(--radius-control)] bg-blush">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="font-heading text-sm font-bold text-black hover:text-burgundy"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-black/60">
                      {item.size} · {item.color}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => removeItem(item.variantKey)}
                    className="cursor-pointer p-1 text-black/50 transition-colors hover:text-burgundy"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--border-subtle)]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        updateQuantity(item.variantKey, item.quantity - 1)
                      }
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-black hover:bg-blush hover:text-burgundy"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-7 text-center text-xs font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        updateQuantity(item.variantKey, item.quantity + 1)
                      }
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-black hover:bg-blush hover:text-burgundy"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="text-sm font-semibold text-burgundy">
                    {formatNaira(item.unitPriceNgn * item.quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
