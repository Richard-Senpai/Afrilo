/**
 * Zero-CLS Skeleton Loader for /product/[slug].
 */

import { Container, Skeleton } from "@/components/ui";

export default function ProductDetailLoading() {
  return (
    <div className="py-8 lg:py-12">
      <Container>
        <Skeleton className="mb-8 h-4 w-56" />
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <Skeleton className="aspect-[3/4] w-full rounded-[var(--radius-editorial)]" />
            <div className="grid grid-cols-4 gap-3">
              <Skeleton className="aspect-[3/4] w-full" />
              <Skeleton className="aspect-[3/4] w-full" />
              <Skeleton className="aspect-[3/4] w-full" />
            </div>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-6">
            <Skeleton className="h-6 w-28 rounded-full" />
            <Skeleton className="h-11 w-4/5" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-8 w-36" />
            <Skeleton className="mt-4 h-12 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-13 w-full" />
          </div>
        </div>
      </Container>
    </div>
  );
}
