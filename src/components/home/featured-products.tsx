import { ProductTile } from "@/components/product/product-tile";
import { ButtonLink } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { Reveal } from "@/components/ui/reveal";
import { getFeaturedProducts, toListings } from "@/lib/catalog/repository";

export function FeaturedProducts() {
  const listings = toListings(getFeaturedProducts());

  return (
    <section aria-labelledby="featured-title" className="border-t border-line bg-paper py-[var(--spacing-section)]">
      <div className="container-site">
        <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-mute">Selected pieces</p>
            <h2 id="featured-title" className="mt-4 font-serif text-headline font-light text-balance">
              Considered, in every detail.
            </h2>
          </div>
          <ButtonLink href="/shop" variant="text">
            View all pieces
          </ButtonLink>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:mt-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-20">
          {listings.map((listing, index) => (
            <li key={`${listing.product.slug}-${listing.color.id}`}>
              <Reveal delay={(index % 3) * 0.08}>
                <ProductTile listing={listing} />
              </Reveal>
            </li>
          ))}
        </ul>

        <DemoNote className="mt-14" />
      </div>
    </section>
  );
}
