/**
 * Zero-CLS Skeleton Loader for /shop matching exact desktop sidebar & 3-column grid geometry.
 */

import { Container, ProductCardSkeleton, Skeleton } from "@/components/ui";

export default function ShopLoading() {
  return (
    <div className="py-10 lg:py-14">
      <Container>
        <div className="mb-10 border-b border-[var(--border-subtle)] pb-8">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="mt-3 h-11 w-64" />
          <Skeleton className="mt-3 h-5 w-full max-w-xl" />
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="hidden flex-col gap-6 lg:col-span-3 lg:flex">
            <Skeleton className="h-40 w-full rounded-[var(--radius-card)]" />
            <Skeleton className="h-32 w-full rounded-[var(--radius-card)]" />
            <Skeleton className="h-32 w-full rounded-[var(--radius-card)]" />
          </div>

          <div className="lg:col-span-9">
            <div className="mb-8 flex justify-between gap-4">
              <Skeleton className="h-11 w-full max-w-sm" />
              <Skeleton className="h-11 w-44" />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
