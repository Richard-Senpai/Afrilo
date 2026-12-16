"use client";

/**
 * MobileBottomBar — thumb-friendly fixed mobile navigation with sticky burgundy Bag action.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, Home, ShoppingBag, User } from "lucide-react";
import { useCartContext } from "@/features/cart/CartContext";
import { cn } from "@/lib/utils/cn";

export function MobileBottomBar() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCartContext();

  const items = [
    { label: "Home", href: "/", icon: Home },
    { label: "Shop", href: "/shop", icon: Compass },
    { label: "Wishlist", href: "/wishlist", icon: Heart },
    { label: "Account", href: "/account", icon: User },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-white/95 px-3 py-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-1">
        {items.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-h-11 min-w-14 flex-col items-center justify-center gap-0.5 rounded-[var(--radius-control)] px-2 text-[10px] font-medium transition-colors",
                active ? "bg-blush text-burgundy" : "text-black/75 hover:text-burgundy"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              <span>{label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={openCart}
          aria-label={`Open shopping bag (${itemCount} items)`}
          className="flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[var(--radius-control)] bg-burgundy px-3.5 text-xs font-medium text-blush transition-colors hover:bg-[#640217]"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
          <span>Bag</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blush px-1 text-[10px] font-bold text-burgundy">
            {itemCount}
          </span>
        </button>
      </div>
    </nav>
  );
}
