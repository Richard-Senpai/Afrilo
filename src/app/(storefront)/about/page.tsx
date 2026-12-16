/**
 * About Page (/about) — Editorial House of Afrilo brand story,
 * African textile craft (adire, mudcloth, batik, aso-oke), and inclusive ethos.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Container, buttonClasses } from "@/components/ui";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About Afrilo",
  description:
    "Discover the story behind Afrilo — fashion rooted in culture, handcrafted in adire, mudcloth, and batik for all sizes and all ages.",
};

const CRAFT_PILLARS = [
  {
    title: "Adire — Abeokuta & Ibadan",
    body: "Hand-tied, cassava-resist, and vat-dyed cloth produced in partnership with multi-generational Yoruba women's dyeing cooperatives.",
  },
  {
    title: "Mudcloth & Geometric Weaves",
    body: "Architectural West African bogolanfini-inspired jacquards and hand-printed cottons engineered for structured blazers and wide-leg tailoring.",
  },
  {
    title: "Wax-Resist Batik & Aso-Oke",
    body: "Fluid silk twill batik and narrow-strip Iseyin Aso-Oke translated into unhurried contemporary silhouettes with enduring finish.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="py-12 lg:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <Badge variant="burgundy" className="w-fit">
                House of Afrilo
              </Badge>
              <h1 className="font-heading text-4xl font-extrabold leading-[1.05] text-burgundy sm:text-5xl lg:text-6xl">
                {SITE_CONFIG.brandLine}
              </h1>
              <p className="text-lg font-medium text-black/85">
                {SITE_CONFIG.tagline}
              </p>
              <p className="text-base leading-relaxed text-black/75">
                Founded in Lagos, Afrilo exists to place West African textile
                heritage on the same minimalist editorial pedestal as the world&apos;s
                finest fashion houses—without ever losing warmth, wearability, or
                belonging. Every collection honours the hands that dye, weave, and
                tailor each garment.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/shop"
                  className={buttonClasses({ variant: "primary" })}
                >
                  Explore the Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className={buttonClasses({ variant: "outline" })}
                >
                  Contact the Atelier
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-editorial)] bg-blush lg:col-span-6 lg:aspect-[5/4]">
              <Image
                src="/images/editorial/hero-campaign.jpg"
                alt="Multi-generational Afrilo campaign showcasing tailored Adire and mudcloth pieces"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Inclusive Promise Band */}
      <section className="bg-blush py-16 lg:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                stat: "XS – 4XL",
                label: "Graded individually across every adult silhouette—never scaled lazily from a single block.",
              },
              {
                stat: "Ages 4 – 90+",
                label: "Coordinating Youth & Family capsules alongside timeless adult tailoring built for generations.",
              },
              {
                stat: "100% Artisan",
                label: "Small-batch adire, mudcloth, batik, and hand-loomed aso-oke sourced directly from West African makers.",
              },
            ].map((item) => (
              <div
                key={item.stat}
                className="rounded-[var(--radius-card)] bg-white p-8"
              >
                <p className="font-heading text-3xl font-extrabold text-burgundy">
                  {item.stat}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-black/75">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Textile Heritage Pillars */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
              Our Craft
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
              Three living textile traditions, reimagined for everyday luxury.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--border-subtle)] p-7"
              >
                <h3 className="font-heading text-xl font-bold text-burgundy">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-black/75">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
