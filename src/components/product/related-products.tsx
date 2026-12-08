import { Reveal } from "@/components/ui/reveal";
import { getRelatedProducts, toListings } from "@/lib/catalog/repository";
import type { Product } from "@/types/catalog";

import { ProductTile } from "./product-tile";

export function RelatedProducts({ product }: { product: Product }) {
  const listings = toListings(getRelatedProducts(product, 3)).slice(0, 4);
  if (listings.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className="border-t border-line py-[var(--spacing-section)]">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow text-mute">Complete the composition</p>
          <h2 id="related-title" className="mt-4 font-serif text-title font-light">
            You may also consider
          </h2>
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {listings.map((listing) => (
            <li key={`${listing.product.slug}-${listing.color.id}`}>
              <ProductTile listing={listing} sizes="(min-width: 1024px) 22vw, 50vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
