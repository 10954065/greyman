import type { Metadata } from "next";
import { Suspense } from "react";

import { ShopSkeleton } from "@/components/shop/shop-skeleton";
import { ShopView } from "@/components/shop/shop-view";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Shop",
  description: "Leather slides, refined apparel and signature pieces from GREYMAN, made slowly in Accra.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div className="pb-[var(--spacing-section)]">
      <PageHeader eyebrow="The collection" title="Every piece, made by hand." />
      {/* Filters live in the URL; the boundary keeps the page shell static. */}
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView />
      </Suspense>
    </div>
  );
}
