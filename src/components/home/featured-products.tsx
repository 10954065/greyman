"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { ProductTile } from "@/components/product/product-tile";
import { ButtonLink } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { Reveal } from "@/components/ui/reveal";
import { getFeaturedProducts, toListings } from "@/lib/catalog/repository";

/** Aligns the first tile with the site container at any viewport width. */
const RAIL_INSET = "max(var(--spacing-gutter), calc((100vw - var(--container-site)) / 2 + var(--spacing-gutter)))";
const RAIL_GAP_PX = 24;
const PROGRESS_FLOOR = 0.12;

/** A horizontal rail of pieces: swipe on touch, arrows or trackpad on desktop. */
export function FeaturedProducts() {
  const listings = toListings(getFeaturedProducts());
  const railRef = useRef<HTMLUListElement>(null);
  const { scrollXProgress } = useScroll({ container: railRef });
  const progress = useTransform(scrollXProgress, [0, 1], [PROGRESS_FLOOR, 1]);

  const step = (direction: 1 | -1) => {
    const rail = railRef.current;
    const tile = rail?.querySelector("li");
    if (!rail || !tile) return;
    rail.scrollBy({ left: direction * (tile.getBoundingClientRect().width + RAIL_GAP_PX), behavior: "smooth" });
  };

  const arrowClass =
    "inline-flex size-12 items-center justify-center border border-line transition-colors duration-500 ease-luxe hover:border-ink hover:bg-ink hover:text-ivory";

  return (
    <section aria-labelledby="featured-title" className="overflow-hidden border-t border-line bg-paper py-section">
      <div className="container-site">
        <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-mute">Selected pieces</p>
            <h2 id="featured-title" className="mt-4 font-serif text-headline font-light text-balance">
              Considered, in every <em className="font-light">detail.</em>
            </h2>
          </div>
          <div className="flex items-center gap-8">
            <ButtonLink href="/shop" variant="text">
              View all pieces
            </ButtonLink>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => step(-1)} className={arrowClass} aria-label="Previous pieces">
                <ArrowLeft className="size-4" strokeWidth={1.25} />
              </button>
              <button type="button" onClick={() => step(1)} className={arrowClass} aria-label="Next pieces">
                <ArrowRight className="size-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <ul
        ref={railRef}
        aria-label="Selected pieces"
        style={{ paddingInline: RAIL_INSET, scrollPaddingInline: RAIL_INSET }}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain sm:gap-6 lg:mt-20"
      >
        {listings.map((listing, index) => (
          <li
            key={`${listing.product.slug}-${listing.color.id}`}
            className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[27vw] lg:max-w-[28rem]"
          >
            <Reveal delay={Math.min(index, 3) * 0.08}>
              <ProductTile listing={listing} sizes="(min-width: 1024px) 27vw, (min-width: 640px) 42vw, 72vw" />
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="container-site mt-12">
        <div className="h-px w-full bg-line" aria-hidden="true">
          <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-ink" />
        </div>
        <DemoNote className="mt-8" />
      </div>
    </section>
  );
}
