"use client";

/**
 * ProductCard — editorial 3:4 product tile with hover secondary image swap,
 * wishlist heart toggle, stock status indicator, and inline Quick-Add size tray.
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, X } from "lucide-react";
import type { Product } from "@/types";
import { Badge } from "@/components/ui";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { formatNaira } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  const saved = isWishlisted(product.id);
  const primaryImg = product.images[0];
  const secondaryImg = product.images[1];
  const defaultColor = product.colors[0]?.name ?? "Burgundy";

  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const isSoldOut = totalStock === 0;
  const isLowStock = totalStock > 0 && totalStock <= 6;

  const handleQuickAdd = (size: string) => {
    const variant =
      product.variants.find(
        (v) => v.size === size && v.color === defaultColor && v.stock > 0
      ) ?? product.variants.find((v) => v.size === size && v.stock > 0);

    if (!variant) return;

    addItem({
      variantKey: variant.id,
      productId: product.id,
      variantId: variant.id,
      slug: product.slug,
      title: product.title,
      imageUrl: primaryImg?.url ?? "/images/editorial/adire-craft.jpg",
      size: variant.size,
      color: variant.color,
      unitPriceNgn: variant.priceOverrideNgn ?? product.priceNgn,
      quantity: 1,
      maxStock: variant.stock,
    });
    setQuickAddOpen(false);
  };

  return (
    <article className="group flex flex-col gap-3">
      {/* 3:4 Editorial Media Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-card)] border border-transparent bg-blush transition-colors duration-200 group-hover:border-muted-rose">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={product.title}
        >
          {primaryImg && (
            <Image
              src={primaryImg.url}
              alt={primaryImg.alt}
              fill
              priority={priority}
              placeholder={primaryImg.blurDataUrl ? "blur" : "empty"}
              blurDataURL={primaryImg.blurDataUrl}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                "object-cover transition-all duration-500 ease-out",
                secondaryImg
                  ? "group-hover:opacity-0"
                  : "group-hover:scale-[1.03]"
              )}
            />
          )}
          {secondaryImg && (
            <Image
              src={secondaryImg.url}
              alt={secondaryImg.alt}
              fill
              placeholder={secondaryImg.blurDataUrl ? "blur" : "empty"}
              blurDataURL={secondaryImg.blurDataUrl}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Top-Left Status Badge */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {isSoldOut ? (
            <Badge variant="dark">Sold Out</Badge>
          ) : product.isNewArrival ? (
            <Badge variant="burgundy">New</Badge>
          ) : isLowStock ? (
            <Badge variant="outline">Low Stock</Badge>
          ) : null}
        </div>

        {/* Top-Right Wishlist Heart Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            saved
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          aria-pressed={saved}
          className={cn(
            "absolute top-2.5 right-2.5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200",
            saved
              ? "border-burgundy bg-burgundy text-blush"
              : "border-[var(--border-subtle)] bg-white/90 text-black hover:border-muted-rose hover:bg-blush hover:text-burgundy"
          )}
        >
          <Heart
            className={cn("h-4 w-4", saved && "fill-current")}
            strokeWidth={1.75}
          />
        </button>

        {/* Bottom Quick-Add Trigger / Size Picker Tray */}
        {!isSoldOut && (
          <div className="absolute inset-x-2.5 bottom-2.5">
            {quickAddOpen ? (
              <div className="rounded-[var(--radius-control)] border border-muted-rose bg-white/95 p-2.5 backdrop-blur-md">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-burgundy">
                    Quick Add · Size
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickAddOpen(false)}
                    aria-label="Close quick add"
                    className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-black/60 hover:bg-blush hover:text-burgundy"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((size) => {
                    const hasStock = product.variants.some(
                      (v) => v.size === size && v.stock > 0
                    );
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!hasStock}
                        onClick={() => handleQuickAdd(size)}
                        className={cn(
                          "min-h-8 min-w-9 cursor-pointer rounded-[var(--radius-sm)] border px-2 text-[11px] font-medium transition-colors",
                          hasStock
                            ? "border-[var(--border-subtle)] bg-white text-black hover:border-burgundy hover:bg-burgundy hover:text-white"
                            : "cursor-not-allowed border-black/10 bg-black/5 text-black/35 line-through"
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setQuickAddOpen(true)}
                className="flex min-h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-white/92 px-3 text-xs font-medium text-burgundy opacity-100 backdrop-blur-sm transition-all duration-200 hover:border-burgundy hover:bg-burgundy hover:text-white md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                Quick Add
              </button>
            )}
          </div>
        )}
      </div>

      {/* Product Copy & Colour Dots */}
      <div className="flex flex-col gap-1 px-0.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="font-heading text-sm font-bold leading-snug text-black transition-colors hover:text-burgundy sm:text-base"
          >
            {product.title}
          </Link>
        </div>
        <p className="line-clamp-1 text-xs text-black/60">{product.subtitle}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-burgundy">
              {formatNaira(product.priceNgn)}
            </span>
            {product.compareAtPriceNgn && (
              <span className="text-xs text-black/45 line-through">
                {formatNaira(product.compareAtPriceNgn)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1" aria-label="Available colours">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                style={{ backgroundColor: color.hex }}
                className="h-3 w-3 rounded-full border border-black/25"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
