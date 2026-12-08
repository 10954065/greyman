import type { Metadata } from "next";
import Link from "next/link";

import { BrandImage } from "@/components/ui/brand-image";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { getCollections } from "@/lib/catalog/repository";

export const metadata: Metadata = {
  title: "Collections",
  description: "Aura footwear, Essentials apparel and the Crème de la Crème Owners' Club: the collections of GREYMAN.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  const collections = getCollections();

  return (
    <div className="pb-[var(--spacing-section)]">
      <PageHeader
        eyebrow="Collections"
        title="Three expressions of one quiet standard."
        lede="Each collection begins in the scrapbook and ends in the hand. Different forms, the same intention."
      />

      <div className="container-site space-y-24 lg:space-y-40">
        {collections.map((collection, index) => {
          const isReversed = index % 2 === 1;
          return (
            <Reveal key={collection.slug}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-x-10"
              >
                <div
                  className={`relative aspect-[4/5] overflow-hidden bg-paper lg:col-span-6 ${
                    isReversed ? "lg:order-2 lg:col-start-7" : ""
                  }`}
                >
                  <BrandImage
                    image={collection.image}
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.04]"
                  />
                </div>
                <div className={`lg:col-span-5 ${isReversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <p className="eyebrow text-mute">
                    <span className="tabular-nums">0{index + 1}</span> — {collection.eyebrow}
                  </p>
                  <h2 className="mt-5 font-serif text-headline font-light">{collection.name}</h2>
                  <p className="mt-3 font-serif text-title font-light italic text-charcoal">{collection.statement}</p>
                  <p className="mt-8 max-w-md text-body text-charcoal">{collection.story[0]}</p>
                  <span className="link-draw mt-10 inline-block pb-1 eyebrow group-hover:bg-[length:100%_1px]">
                    Discover {collection.name}
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
