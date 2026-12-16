"use client";

/**
 * Header — sticky editorial storefront navigation with announcement bar,
 * desktop links, centered Afrilo wordmark/emblem, search, wishlist, account,
 * slide-in mobile navigation drawer, and live cart trigger.
 */

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Container, Drawer } from "@/components/ui";
import { BrandLogo } from "./BrandLogo";
import { SearchOverlay } from "./SearchOverlay";
import { PRIMARY_NAV } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { useCartContext } from "@/features/cart/CartContext";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCartContext();
  const { count: wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Editorial Announcement Bar — Burgundy surface with Blush text */}
      <div className="bg-burgundy text-blush">
        <Container className="flex min-h-9 items-center justify-center py-1.5 text-center">
          <p className="text-[11px] font-medium tracking-[0.12em] uppercase sm:text-xs">
            {SITE_CONFIG.announcement}
          </p>
        </Container>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-white/95 backdrop-blur-md">
        <Container className="grid h-[var(--header-height)] grid-cols-3 items-center">
          {/* Left: Mobile Menu Trigger + Desktop Nav */}
          <div className="flex items-center gap-1 lg:gap-7">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-black transition-colors hover:bg-blush hover:text-burgundy lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              {PRIMARY_NAV.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                      isActive
                        ? "text-burgundy"
                        : "text-black/80 hover:text-burgundy"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Brand Logo (Burgundy on White) */}
          <div className="flex justify-center">
            <Link
              href="/"
              aria-label="Afrilo Home"
              className="inline-flex items-center py-1 transition-opacity hover:opacity-85"
            >
              <BrandLogo variant="burgundy" layout="lockup" size="md" />
            </Link>
          </div>

          {/* Right: Search, Wishlist, Account, Cart */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-black transition-colors hover:bg-blush hover:text-burgundy"
            >
              <Search className="h-5 w-5" strokeWidth={1.7} />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative hidden h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-black transition-colors hover:bg-blush hover:text-burgundy sm:inline-flex"
            >
              <Heart className="h-5 w-5" strokeWidth={1.7} />
              {wishlistCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] font-bold text-blush"
                >
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden h-11 w-11 items-center justify-center rounded-[var(--radius-control)] text-black transition-colors hover:bg-blush hover:text-burgundy sm:inline-flex"
            >
              <User className="h-5 w-5" strokeWidth={1.7} />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag (${itemCount} items)`}
              className="relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-3 text-black transition-colors hover:bg-blush hover:text-burgundy"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.7} />
              <span className="hidden text-xs font-medium uppercase tracking-[0.12em] md:inline">
                Bag
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1.5 text-[10px] font-semibold text-blush"
              >
                {itemCount}
              </span>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Slide-in Drawer */}
      <Drawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="Menu"
        side="left"
        footer={
          <div className="space-y-1 text-xs text-black/65">
            <p className="font-heading font-bold text-burgundy">
              {SITE_CONFIG.brandLine}
            </p>
            <p>{SITE_CONFIG.tagline}</p>
          </div>
        }
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-12 items-center rounded-[var(--radius-control)] px-3 font-heading text-lg font-bold text-black transition-colors hover:bg-blush hover:text-burgundy"
            >
              {item.label}
            </Link>
          ))}

          <div className="my-4 border-t border-[var(--border-subtle)]" />

          {[
            { label: "My Account", href: "/account" },
            { label: "Wishlist", href: "/wishlist" },
            { label: "Shipping & Returns", href: "/shipping-returns" },
            { label: "FAQ", href: "/faq" },
            { label: "Contact", href: "/contact" },
            { label: "Design System", href: "/design-system" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-sm text-black/80 transition-colors hover:bg-blush hover:text-burgundy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Drawer>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
