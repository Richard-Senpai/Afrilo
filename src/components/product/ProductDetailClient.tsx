"use client";

/**
 * ProductDetailClient — interactive colour/size pickers, live stock status,
 * Add to Bag, Wishlist toggle, Size Guide trigger, and care/shipping accordion.
 */

import { useMemo, useState } from "react";
import { Check, Heart, Ruler, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { Badge, Button } from "@/components/ui";
import { Accordion } from "@/components/editorial/Accordion";
import { SizeGuideModal } from "./SizeGuideModal";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { formatNaira } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";

export interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Burgundy"
  );
  const [selectedSize, setSelectedSize] = useState<string>(() => {
    const firstInStock = product.variants.find(
      (v) => v.color === (product.colors[0]?.name ?? "Burgundy") && v.stock > 0
    );
    return firstInStock?.size ?? product.sizes[0] ?? "";
  });
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const saved = isWishlisted(product.id);

  const selectedVariant = useMemo(
    () =>
      product.variants.find(
        (v) => v.color === selectedColor && v.size === selectedSize
      ),
    [product.variants, selectedColor, selectedSize]
  );

  const stock = selectedVariant?.stock ?? 0;
  const totalStock = useMemo(
    () => product.variants.reduce((sum, v) => sum + v.stock, 0),
    [product.variants]
  );

  const stockStatus =
    stock === 0
      ? { label: "Out of Stock", tone: "dark" as const }
      : stock <= 3
        ? { label: `Low Stock — Only ${stock} left`, tone: "outline" as const }
        : { label: "In Stock — Ready to Ship", tone: "blush" as const };

  const handleAddToBag = () => {
    if (!selectedVariant || selectedVariant.stock <= 0) return;

    addItem({
      variantKey: selectedVariant.id,
      productId: product.id,
      variantId: selectedVariant.id,
      slug: product.slug,
      title: product.title,
      imageUrl: product.images[0]?.url ?? "/images/editorial/adire-craft.jpg",
      size: selectedVariant.size,
      color: selectedVariant.color,
      unitPriceNgn: selectedVariant.priceOverrideNgn ?? product.priceNgn,
      quantity: 1,
      maxStock: selectedVariant.stock,
    });

    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const accordionItems = [
    {
      id: "details",
      title: "Description & Craft",
      content: product.description,
    },
    {
      id: "care",
      title: "Textile Heritage & Care",
      content: `${product.careInstructions ?? "Dry clean recommended."} Hand-finished in our Lagos atelier using authentic African ${product.textile} textile techniques. Slight organic variations in dye and weave are the hallmark of genuine artisan craft.`,
    },
    {
      id: "delivery",
      title: "Shipping & 14-Day Returns",
      content:
        "Complimentary Lagos delivery on orders over ₦150,000 (1–2 business days). Nationwide Nigeria delivery in 2–4 business days and DHL Express international shipping in 4–7 business days. Easy 14-day returns and complimentary size exchanges.",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Header Meta */}
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="blush">{product.textile}</Badge>
          {product.isNewArrival && <Badge variant="burgundy">New Arrival</Badge>}
          {totalStock === 0 && <Badge variant="dark">Archive Sold Out</Badge>}
        </div>

        <h1 className="font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
          {product.title}
        </h1>
        <p className="text-sm text-black/65">{product.subtitle}</p>

        <div className="mt-1 flex items-baseline gap-3">
          <span className="font-heading text-2xl font-extrabold text-black">
            {formatNaira(selectedVariant?.priceOverrideNgn ?? product.priceNgn)}
          </span>
          {product.compareAtPriceNgn && (
            <span className="text-sm text-black/45 line-through">
              {formatNaira(product.compareAtPriceNgn)}
            </span>
          )}
        </div>
      </div>

      {/* Stock Indicator */}
      <div>
        <Badge variant={stockStatus.tone}>{stockStatus.label}</Badge>
      </div>

      {/* Colour Picker */}
      <div className="flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-5">
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-black/70">
          Colour: <strong className="text-burgundy">{selectedColor}</strong>
        </span>
        <div className="flex flex-wrap gap-2.5">
          {product.colors.map((color) => {
            const active = color.name === selectedColor;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColor(color.name)}
                aria-pressed={active}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border px-3.5 text-xs font-medium transition-colors",
                  active
                    ? "border-burgundy bg-blush text-burgundy"
                    : "border-[var(--border-subtle)] bg-white text-black hover:border-muted-rose"
                )}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: color.hex }}
                  className="h-4 w-4 rounded-full border border-black/25"
                />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Picker + Size Guide Trigger */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-black/70">
            Size: <strong className="text-burgundy">{selectedSize}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSizeGuideOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-burgundy underline underline-offset-4 hover:text-black"
          >
            <Ruler className="h-3.5 w-3.5" />
            Size Guide
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {product.sizes.map((size) => {
            const variant = product.variants.find(
              (v) => v.color === selectedColor && v.size === size
            );
            const available = (variant?.stock ?? 0) > 0;
            const active = selectedSize === size;

            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                aria-pressed={active}
                className={cn(
                  "min-h-11 cursor-pointer rounded-[var(--radius-control)] border px-2 text-xs font-medium transition-colors",
                  active
                    ? "border-burgundy bg-burgundy text-white"
                    : available
                      ? "border-[var(--border-subtle)] bg-white text-black hover:border-muted-rose hover:bg-blush/60"
                      : "border-black/15 bg-black/5 text-black/40 line-through"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Actions */}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={stock === 0}
          onClick={handleAddToBag}
        >
          {stock === 0 ? (
            "Out of Stock"
          ) : addedFeedback ? (
            <>
              <Check className="h-4 w-4" />
              Added to Bag
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              Add to Bag — {formatNaira(selectedVariant?.priceOverrideNgn ?? product.priceNgn)}
            </>
          )}
        </Button>

        <Button
          variant={saved ? "secondary" : "outline"}
          size="lg"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          className="shrink-0 sm:px-5"
        >
          <Heart
            className={cn("h-4 w-4", saved && "fill-current")}
            strokeWidth={1.75}
          />
          <span>{saved ? "Saved" : "Wishlist"}</span>
        </Button>
      </div>

      {selectedVariant && (
        <p className="text-[11px] uppercase tracking-[0.12em] text-black/45">
          SKU: {selectedVariant.sku}
        </p>
      )}

      {/* Details & Care Accordion */}
      <div className="pt-2">
        <Accordion items={accordionItems} defaultOpenId="details" />
      </div>

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        isYouth={product.categorySlug === "youth-family"}
      />
    </div>
  );
}
