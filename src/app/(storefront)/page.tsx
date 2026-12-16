/**
 * Afrilo Storefront Home Page.
 * Editorial hero, featured heritage collections, live New Arrivals grid,
 * Bestsellers / Featured Edit, and All-Sizes Brand Story split.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Container, buttonClasses } from "@/components/ui";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SITE_CONFIG } from "@/config/site";
import {
  getFeaturedProducts,
  getNewArrivals,
  listCollections,
} from "@/services/product-service";

export default async function HomePage() {
  const [collections, newArrivals, featured] = await Promise.all([
    listCollections(),
    getNewArrivals(4),
    getFeaturedProducts(4),
  ]);

  return (
    <div>
      {/* 1. Editorial Hero */}
      <section className="pt-6 pb-14 sm:pt-8 lg:pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[var(--radius-editorial)] bg-blush">
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:col-span-5 lg:p-14">
                <div className="flex flex-col gap-6">
                  <Badge variant="burgundy" className="w-fit">
                    House of Afrilo
                  </Badge>
                  <h1 className="font-heading text-[length:var(--text-hero)] font-extrabold leading-[1.03] tracking-[-0.03em] text-burgundy">
                    {SITE_CONFIG.brandLine}
                  </h1>
                  <p className="max-w-md text-base leading-relaxed text-black/80 sm:text-lg">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/shop"
                    className={buttonClasses({
                      variant: "primary",
                      size: "md",
                      className: "whitespace-nowrap",
                    })}
                  >
                    Shop All Pieces
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="/shop?sort=newest"
                    className={buttonClasses({
                      variant: "outline",
                      size: "md",
                      className: "whitespace-nowrap",
                    })}
                  >
                    New Arrivals
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[22rem] sm:min-h-[30rem] lg:col-span-7 lg:min-h-[38rem]">
                <Image
                  src="/images/editorial/hero-campaign.jpg"
                  alt="Two models of different generations wearing burgundy, blush, and ivory Adire and mudcloth tailored Afrilo pieces"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Featured Heritage Collections */}
      <section className="py-12 lg:py-18">
        <Container>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
                Featured Collections
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
                Woven with heritage, tailored for now.
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-burgundy transition-colors hover:text-black"
            >
              Explore full archive
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4">
            {collections.map((col) => (
              <Link
                key={col.slug}
                href={`/shop?collection=${col.slug}`}
                className="group flex flex-col gap-3.5"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-card)] border border-transparent bg-blush transition-colors duration-300 group-hover:border-muted-rose">
                  <Image
                    src={col.heroImageUrl}
                    alt={`${col.name} collection`}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col gap-1 px-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-burgundy sm:text-xl">
                      {col.name}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted-rose transition-transform duration-200 group-hover:translate-x-1 group-hover:text-burgundy"
                      strokeWidth={1.75}
                    />
                  </div>
                  <p className="line-clamp-2 text-xs text-black/65 sm:text-sm">
                    {col.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. New Arrivals */}
      <section className="border-t border-[var(--border-subtle)] py-14 lg:py-20">
        <Container>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
                Just Released
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-2 text-sm font-medium text-burgundy transition-colors hover:text-black"
            >
              Shop all new arrivals
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <ProductGrid products={newArrivals} columns={4} priorityCount={0} />
        </Container>
      </section>

      {/* 4. Editorial Brand Story Split (All Sizes & All Ages) */}
      <section className="bg-blush py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-editorial)] lg:col-span-5">
              <Image
                src="/images/editorial/youth-family.jpg"
                alt="Mother and child wearing coordinating ivory and burgundy Adire Afrilo pieces"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start gap-5 lg:col-span-7">
              <BrandLogo variant="burgundy" layout="mark" size="md" />
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-burgundy/80">
                The Afrilo Standard
              </p>
              <h2 className="font-heading text-3xl font-extrabold text-burgundy sm:text-4xl lg:text-5xl">
                Only the best for the best, available for all sizes and all ages.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-black/75">
                From XS through 4XL and Youth ages 4 to 15, every Afrilo garment
                begins in Nigerian dye pits and weaving houses—adire, mudcloth,
                batik, and hand-loomed aso-oke—tailored to move across generations.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/about"
                  className={buttonClasses({ variant: "primary" })}
                >
                  Read Our Story
                </Link>
                <Link
                  href="/shop?category=youth-family"
                  className={buttonClasses({ variant: "outline" })}
                >
                  Shop Youth &amp; Family
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Signature Bestsellers / Featured Edit */}
      <section className="py-14 lg:py-20">
        <Container>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
                Atelier Signatures
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
                Most-Loved Pieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-burgundy transition-colors hover:text-black"
            >
              Shop all 24 pieces
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <ProductGrid products={featured} columns={4} priorityCount={0} />
        </Container>
      </section>
    </div>
  );
}
