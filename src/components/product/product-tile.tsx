"use client";

import { Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { BrandImage } from "@/components/ui/brand-image";
import { ColorSwatches } from "@/components/ui/color-swatches";
import { useCart } from "@/lib/cart/cart-context";
import type { ProductListing } from "@/lib/catalog/repository";
import { formatMoney } from "@/lib/money";

type ProductTileProps = {
  listing: ProductListing;
  sizes?: string;
  priority?: boolean;
};

const DEFAULT_SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw";

export function ProductTile({ listing, sizes = DEFAULT_SIZES, priority = false }: ProductTileProps) {
  const { product, color, image, hoverImage, href } = listing;
  const [isPicking, setIsPicking] = useState(false);
  const { addItem } = useCart();

  const handleAdd = (size: string) => {
    addItem({ productSlug: product.slug, colorId: color.id, size, quantity: 1 });
    setIsPicking(false);
  };

  return (
    <article className="group/tile relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <BrandImage
            image={image}
            fill
            sizes={sizes}
            priority={priority}
            alt=""
            className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover/tile:scale-[1.035]"
          />
          {hoverImage && (
            <BrandImage
              image={hoverImage}
              fill
              sizes={sizes}
              alt=""
              className="object-cover opacity-0 transition-opacity duration-700 ease-luxe group-hover/tile:opacity-100"
            />
          )}
        </Link>

        {/* Quick add: revealed on hover (desktop) or via the + button (touch). */}
        <div className="absolute inset-x-0 bottom-0 z-10">
          <AnimatePresence initial={false} mode="wait">
            {isPicking ? (
              <motion.div
                key="sizes"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="bg-ivory/95 px-3 pt-3 pb-3 backdrop-blur-sm"
              >
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-micro uppercase text-mute">Select size</p>
                  <button
                    type="button"
                    onClick={() => setIsPicking(false)}
                    className="-mr-1 inline-flex size-8 items-center justify-center"
                    aria-label="Close size selection"
                  >
                    <X className="size-3.5" strokeWidth={1.5} />
                  </button>
                </div>
                <ul className="flex flex-wrap gap-1.5" aria-label={`Sizes for ${product.name}, ${color.name}`}>
                  {product.sizes.map((size) => {
                    const isSoldOut = product.soldOutSizes.includes(size);
                    return (
                      <li key={size}>
                        <button
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => handleAdd(size)}
                          aria-label={isSoldOut ? `Size ${size}, sold out` : `Add size ${size} to bag`}
                          className="inline-flex h-9 min-w-9 items-center justify-center border border-line px-2 text-label transition-colors hover:border-ink hover:bg-ink hover:text-ivory disabled:text-mute/60 disabled:line-through disabled:hover:border-line disabled:hover:bg-transparent"
                        >
                          {size}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ) : (
              <motion.div key="trigger" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <button
                  type="button"
                  onClick={() => setIsPicking(true)}
                  className="hidden w-full translate-y-full bg-ivory/92 py-3.5 text-label uppercase tracking-wide backdrop-blur-sm transition-transform duration-500 ease-luxe group-hover/tile:translate-y-0 focus-visible:translate-y-0 lg:block"
                >
                  Quick add
                </button>
                <button
                  type="button"
                  onClick={() => setIsPicking(true)}
                  className="absolute right-2 bottom-2 inline-flex size-10 items-center justify-center rounded-full bg-ivory/90 backdrop-blur-sm lg:hidden"
                  aria-label={`Quick add ${product.name}, ${color.name}`}
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Link href={href} className="mt-4 block">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-body leading-snug font-medium">{product.name}</h3>
            <p className="text-label text-mute">
              {product.colors.length > 1 ? color.name : product.descriptor}
              {product.note && <span> · {product.note}</span>}
            </p>
          </div>
          <p className="shrink-0 text-body tabular-nums">{formatMoney(product.price)}</p>
        </div>
      </Link>
      <ColorSwatches colors={product.colors} activeId={color.id} className="mt-3" />
    </article>
  );
}
