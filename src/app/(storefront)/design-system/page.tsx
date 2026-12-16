"use client";

/**
 * Interactive Phase 1 Design System & Component Specimen (/design-system).
 * Lets the owner inspect and verify tokens, typography, logo colourways,
 * buttons, form controls, skeletons, drawers, and modals before Phase 2.
 */

import { useState } from "react";
import {
  Badge,
  Button,
  Container,
  Drawer,
  Input,
  Modal,
  ProductCardSkeleton,
  Select,
} from "@/components/ui";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { BRAND_TOKENS } from "@/config/tokens";
import { useCart } from "@/hooks/useCart";

const SWATCHES = [
  { name: "Burgundy (Primary)", hex: BRAND_TOKENS.colors.burgundy, bg: "bg-burgundy", text: "text-blush" },
  { name: "Blush (Background / Secondary)", hex: BRAND_TOKENS.colors.blush, bg: "bg-blush", text: "text-burgundy" },
  { name: "Muted Rose (Hovers / Borders)", hex: BRAND_TOKENS.colors.mutedRose, bg: "bg-muted-rose", text: "text-white" },
  { name: "Black (Neutral)", hex: BRAND_TOKENS.colors.black, bg: "bg-black", text: "text-white" },
  { name: "White (Neutral)", hex: BRAND_TOKENS.colors.white, bg: "bg-white border border-[var(--border-subtle)]", text: "text-black" },
];

export default function DesignSystemPage() {
  const { addItem, openCart } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleTestBagAdd = () => {
    addItem({
      variantKey: "demo-adire-coat-m-burgundy",
      productId: "demo-adire-coat",
      variantId: "demo-var-1",
      slug: "adire-belted-wrap-coat",
      title: "Adire Belted Wrap Coat (Preview)",
      imageUrl: "/images/editorial/adire-craft.jpg",
      size: "M",
      color: "Burgundy",
      unitPriceNgn: 145000,
      quantity: 1,
      maxStock: 8,
    });
  };

  return (
    <div className="py-12 lg:py-16">
      <Container className="flex flex-col gap-16">
        {/* Intro */}
        <header className="border-b border-[var(--border-subtle)] pb-10">
          <Badge variant="blush">Phase 1 Review</Badge>
          <h1 className="mt-4 font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
            Afrilo Design Tokens &amp; UI Primitives
          </h1>
          <p className="mt-3 max-w-2xl text-base text-black/75">
            Single source of truth defined in{" "}
            <code className="rounded bg-blush px-2 py-0.5 text-xs text-burgundy">
              src/styles/tokens.css
            </code>
            . Strict palette, self-hosted Aileron headings, Poppins body, placeholder SVG
            logo lockups, and responsive UI primitives.
          </p>
        </header>

        {/* 1. Strict Colour Palette */}
        <section className="flex flex-col gap-6">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            1. Colour Palette (Strict — No Extra Accents)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white"
              >
                <div className={`flex h-28 items-end p-4 ${swatch.bg} ${swatch.text}`}>
                  <span className="font-mono text-xs font-semibold uppercase">
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium text-black">{swatch.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Logo Lockups */}
        <section className="flex flex-col gap-6">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            2. Placeholder Logo Colourways
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] bg-burgundy p-10 text-center">
              <BrandLogo variant="blush" layout="lockup" size="lg" />
              <span className="text-xs uppercase tracking-[0.14em] text-blush/80">
                Blush Logo on Burgundy
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] bg-blush p-10 text-center">
              <BrandLogo variant="burgundy" layout="lockup" size="lg" />
              <span className="text-xs uppercase tracking-[0.14em] text-burgundy/80">
                Burgundy Logo on Blush
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-10 text-center">
              <BrandLogo variant="burgundy" layout="lockup" size="lg" />
              <span className="text-xs uppercase tracking-[0.14em] text-black/60">
                Burgundy Logo on White
              </span>
            </div>
          </div>
        </section>

        {/* 3. Typography */}
        <section className="flex flex-col gap-6">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            3. Typography — Self-hosted Aileron &amp; Poppins
          </h2>
          <div className="grid gap-8 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-8 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-rose">
                Headings — Aileron (.woff2 Self-hosted)
              </p>
              <p className="font-heading text-4xl font-extrabold text-burgundy">
                fashion rooted in culture.
              </p>
              <p className="font-heading text-2xl font-bold text-black">
                Hand-dyed Adire &amp; Mudcloth Tailoring
              </p>
              <p className="font-heading text-lg font-semibold text-black/80">
                Available for all sizes and all ages — XS to 4XL
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-rose">
                Body — Poppins (font-display: swap)
              </p>
              <p className="text-base leading-relaxed text-black/85">
                Every garment in the Afrilo atelier celebrates African textile craft
                with contemporary precision—cut for comfort, longevity, and understated
                editorial presence across generations.
              </p>
              <p className="text-sm text-black/65">
                ₦145,000 · In stock · Ships from Lagos within 2–4 business days.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Interactive Controls & Surfaces */}
        <section className="flex flex-col gap-6">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            4. Interactive Primitives &amp; Overlays
          </h2>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-black/60">
                Buttons &amp; Badges
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" onClick={handleTestBagAdd}>
                  Test Add to Bag
                </Button>
                <Button variant="secondary" onClick={openCart}>
                  Open Bag Drawer
                </Button>
                <Button variant="outline" onClick={() => setDrawerOpen(true)}>
                  Sample Filter Drawer
                </Button>
                <Button variant="ghost" onClick={() => setModalOpen(true)}>
                  Open Modal
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="burgundy">New Arrival</Badge>
                <Badge variant="blush">Adire</Badge>
                <Badge variant="outline">Limited Run</Badge>
                <Badge variant="dark">All Sizes</Badge>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-black/60">
                Form Inputs
              </p>
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                helperText="Used for order updates and Paystack receipts."
              />
              <Select
                label="Size Selection"
                options={[
                  { label: "Select size", value: "" },
                  { label: "XS / S", value: "xs-s" },
                  { label: "M / L", value: "m-l" },
                  { label: "XL / 2XL / 3XL", value: "xl-3xl" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* 5. Zero-CLS Skeletons */}
        <section className="flex flex-col gap-6">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            5. Zero-CLS Skeleton Loaders
          </h2>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <ProductCardSkeleton />
          </div>
        </section>
      </Container>

      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Sample Slide-In Drawer"
        side="left"
      >
        <p className="text-sm leading-relaxed text-black/75">
          This reusable Drawer primitive powers the Shopping Bag, Mobile Navigation,
          and Phase 2 Mobile Shop Filters with keyboard Escape support and focus-safe styling.
        </p>
      </Drawer>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Sample Modal Dialog"
      >
        <p className="text-sm leading-relaxed text-black/75">
          Reusable centered Modal component styled strictly with Afrilo design tokens.
        </p>
      </Modal>
    </div>
  );
}
