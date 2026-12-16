/**
 * Shop Page (/shop) — URL-synced filterable, sortable, searchable, paginated catalog.
 * Desktop uses a sticky sidebar; mobile uses a slide-in Drawer via ShopToolbar.
 */

import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { FilterSidebar } from "@/components/product/FilterSidebar";
import { ShopToolbar } from "@/components/product/ShopToolbar";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Pagination } from "@/components/product/Pagination";
import {
  parseShopSearchParams,
  type RawSearchParams,
} from "@/features/products/shop-params";
import { getShopFacets, listProducts } from "@/services/product-service";

export const metadata: Metadata = {
  title: "Shop the Collection",
  description:
    "Explore Afrilo's curated African-culture fashion crafted in adire, mudcloth, batik, and hand-loomed aso-oke. Inclusive sizes XS–4XL and Youth.",
};

interface ShopPageProps {
  searchParams: Promise<RawSearchParams>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const rawParams = await searchParams;
  const filters = parseShopSearchParams(rawParams);

  const [result, facets] = await Promise.all([
    listProducts(filters),
    getShopFacets(),
  ]);

  const activeCategory = facets.categories.find(
    (c) => c.slug === filters.category
  );
  const activeCollection = facets.collections.find(
    (c) => c.slug === filters.collection
  );

  const heading =
    activeCollection?.name ?? activeCategory?.name ?? "The Collection";
  const subheading =
    activeCollection?.tagline ??
    activeCategory?.description ??
    "Contemporary silhouettes rooted in Nigerian adire, mudcloth, batik, and hand-loomed textiles — available for all sizes and all ages.";

  return (
    <div className="py-10 lg:py-14">
      <Container>
        {/* Editorial Shop Header */}
        <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
            House of Afrilo
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
            {heading}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-black/70 sm:text-base">
            {subheading}
          </p>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Desktop Sticky Filters */}
          <aside
            aria-label="Catalog filters"
            className="hidden lg:sticky lg:top-24 lg:col-span-3 lg:block"
          >
            <FilterSidebar facets={facets} activeFilters={filters} />
          </aside>

          {/* Main Grid + Toolbar + Pagination */}
          <div className="lg:col-span-9">
            <ShopToolbar
              facets={facets}
              activeFilters={filters}
              totalResults={result.total}
            />

            <ProductGrid
              products={result.items}
              columns={3}
              priorityCount={3}
            />

            <Pagination
              currentPage={result.page}
              totalItems={result.total}
              pageSize={result.pageSize}
              activeFilters={filters}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
