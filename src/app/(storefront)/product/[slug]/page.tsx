/**
 * Product Detail Page (/product/[slug]) — SSR/SSG product page with
 * full SEO metadata, Schema.org Product JSON-LD, zoom gallery, variant pickers,
 * size guide, stock status, and related products.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getPublicEnv } from "@/config/env";
import { SITE_CONFIG } from "@/config/site";
import {
  getProductBySlug,
  getProductTotalStock,
  getRelatedProducts,
  listProducts,
} from "@/services/product-service";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { items } = await listProducts({ page: 1, pageSize: 100 });
  return items.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Piece Not Found" };
  }

  const { siteUrl } = getPublicEnv();
  const primaryImage = product.images[0]?.url;

  return {
    title: product.title,
    description: `${product.subtitle}. ${product.description.slice(0, 140)}`,
    alternates: {
      canonical: `${siteUrl}/product/${product.slug}`,
    },
    openGraph: {
      title: `${product.title} | ${SITE_CONFIG.displayName}`,
      description: product.description,
      type: "website",
      url: `${siteUrl}/product/${product.slug}`,
      images: primaryImage
        ? [{ url: primaryImage, alt: product.title }]
        : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product, 4);
  const totalStock = getProductTotalStock(product);
  const { siteUrl } = getPublicEnv();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.map((img) =>
      img.url.startsWith("http") ? img.url : `${siteUrl}${img.url}`
    ),
    sku: product.variants[0]?.sku ?? product.id,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.displayName,
    },
    category: product.categorySlug,
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/product/${product.slug}`,
      priceCurrency: "NGN",
      price: product.priceNgn,
      availability:
        totalStock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <div className="py-8 lg:py-12">
      {/* Schema.org Product Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-black/60"
        >
          <Link href="/" className="hover:text-burgundy">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/shop" className="hover:text-burgundy">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/shop?collection=${product.collectionSlug}`}
            className="capitalize hover:text-burgundy"
          >
            {product.collectionSlug}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-burgundy">{product.title}</span>
        </nav>

        {/* Main 2-Column Editorial Product Layout */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} title={product.title} />
          </div>
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <ProductDetailClient product={product} />
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[var(--border-subtle)] pt-14">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
                  Curated Pairing
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-burgundy sm:text-3xl">
                  You May Also Admire
                </h2>
              </div>
              <Link
                href={`/shop?collection=${product.collectionSlug}`}
                className="text-xs font-medium uppercase tracking-[0.12em] text-burgundy underline underline-offset-4 hover:text-black"
              >
                View collection
              </Link>
            </div>
            <ProductGrid products={related} columns={4} priorityCount={0} />
          </section>
        )}
      </Container>
    </div>
  );
}
