import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProductTile } from "@/components/product/product-tile";
import { BrandImage } from "@/components/ui/brand-image";
import { ButtonLink } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { Reveal } from "@/components/ui/reveal";
import { getCollection, getCollections, getProducts, toListings } from "@/lib/catalog/repository";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getCollections().map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const collection = getCollection((await params).slug);
  if (!collection) return {};
  return {
    title: collection.name,
    description: `${collection.statement} ${collection.story[0]}`,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: { images: [{ url: collection.image.src, alt: collection.image.alt }] },
  };
}

async function CollectionContent({ params }: { params: Promise<Params> }) {
  const collection = getCollection((await params).slug);
  if (!collection) notFound();
  const listings = toListings(getProducts().filter((product) => product.category === collection.category));

  return (
    <>
      <section className="container-site grid gap-12 pt-12 lg:grid-cols-12 lg:gap-x-10 lg:pt-20">
        <div className="lg:col-span-5 lg:pt-10">
          <p className="eyebrow text-mute">{collection.eyebrow}</p>
          <h1 className="mt-5 font-serif text-display font-light">{collection.name}</h1>
          <p className="mt-6 font-serif text-title font-light italic text-charcoal">{collection.statement}</p>
          <div className="mt-10 max-w-md space-y-5 text-body text-charcoal">
            {collection.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-paper lg:col-span-6 lg:col-start-7">
          <BrandImage image={collection.image} fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
        </div>
      </section>

      {collection.detailImage && (
        <Reveal className="container-site mt-24 lg:mt-36">
          <figure className="grid items-end gap-6 lg:grid-cols-12 lg:gap-x-10">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper lg:col-span-5 lg:col-start-2">
              <BrandImage
                image={collection.detailImage}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="max-w-xs text-label text-mute lg:col-span-3 lg:col-start-8">
              {collection.detailImage.alt}
            </figcaption>
          </figure>
        </Reveal>
      )}

      <section aria-labelledby="collection-pieces" className="container-site mt-24 lg:mt-36">
        <div className="flex flex-col gap-6 border-t border-line pt-12 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="collection-pieces" className="font-serif text-title font-light">
            The pieces
          </h2>
          <ButtonLink href={`/shop?category=${collection.category}`} variant="text">
            Shop all {collection.categoryLabel.toLowerCase()}
          </ButtonLink>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
          {listings.map((listing) => (
            <li key={`${listing.product.slug}-${listing.color.id}`}>
              <ProductTile listing={listing} />
            </li>
          ))}
        </ul>
        <DemoNote className="mt-14" />
      </section>
    </>
  );
}

export default function CollectionPage({ params }: { params: Promise<Params> }) {
  return (
    <div className="pb-[var(--spacing-section)]">
      <Suspense fallback={<div className="container-site h-[80vh] animate-pulse bg-stone/40" aria-hidden="true" />}>
        <CollectionContent params={params} />
      </Suspense>
    </div>
  );
}
