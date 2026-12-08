import Link from "next/link";

import { BrandImage } from "@/components/ui/brand-image";
import { Reveal } from "@/components/ui/reveal";
import { getCollections } from "@/lib/catalog/repository";
import type { Collection } from "@/types/catalog";

type FrameProps = {
  collection: Collection;
  index: number;
  aspect: string;
  sizes: string;
};

function CampaignFrame({ collection, index, aspect, sizes }: FrameProps) {
  return (
    <Link href={`/collections/${collection.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-paper ${aspect}`}>
        <BrandImage
          image={collection.image}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-6">
        <div>
          <p className="eyebrow text-mute">
            <span className="tabular-nums">0{index + 1}</span> — {collection.categoryLabel}
          </p>
          <h3 className="mt-3 font-serif text-title font-light">{collection.name}</h3>
          <p className="mt-1 text-body text-mute">{collection.statement}</p>
        </div>
        <span className="link-draw shrink-0 pb-0.5 eyebrow group-hover:bg-[length:100%_1px]">Explore</span>
      </div>
    </Link>
  );
}

export function CollectionsShowcase() {
  const [footwear, apparel, signature] = getCollections();

  return (
    <section aria-labelledby="collections-title" className="py-[var(--spacing-section)]">
      <div className="container-site">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <p className="eyebrow text-mute lg:col-span-3">The collections</p>
          <h2 id="collections-title" className="font-serif text-headline font-light text-balance lg:col-span-7">
            Three expressions of one quiet standard.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-7">
            <CampaignFrame
              collection={footwear}
              index={0}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:mt-40" delay={0.15}>
            <CampaignFrame
              collection={apparel}
              index={1}
              aspect="aspect-[3/4]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </Reveal>
        </div>

        <Reveal className="mt-20 lg:mt-32">
          <Link
            href={`/collections/${signature.slug}`}
            className="group grid items-center gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-x-10"
          >
            <div className="lg:col-span-6 lg:col-start-1">
              <p className="eyebrow text-mute">
                <span className="tabular-nums">03</span> — {signature.eyebrow}
              </p>
              <p className="mt-6 font-serif text-display font-light italic">{signature.statement}</p>
              <p className="mt-8 max-w-md text-lede text-charcoal">{signature.story[0]}</p>
              <span className="link-draw mt-10 inline-block pb-1 eyebrow group-hover:bg-[length:100%_1px]">
                Explore {signature.name}
              </span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:col-start-8">
              <BrandImage
                image={signature.image}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover transition-transform duration-[1800ms] ease-luxe group-hover:scale-[1.04]"
              />
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
