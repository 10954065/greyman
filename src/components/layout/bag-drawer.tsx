"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";

import { BrandImage } from "@/components/ui/brand-image";
import { ButtonLink } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useModal } from "@/hooks/use-modal";
import { useCart } from "@/lib/cart/cart-context";
import { imagesForColor } from "@/lib/catalog/repository";
import type { PricedLine } from "@/lib/checkout/order";
import { formatMoney } from "@/lib/money";

const EASE = [0.22, 1, 0.36, 1] as const;

function BagLine({ line, onNavigate }: { line: PricedLine; onNavigate: () => void }) {
  const { setQuantity, removeItem } = useCart();
  const { colorId } = line;
  const cartLine = { productSlug: line.product.slug, colorId, size: line.size, quantity: line.quantity };
  const image = imagesForColor(line.product, colorId)[0];
  const href = `/products/${line.product.slug}?color=${colorId}`;

  return (
    <li className="flex gap-4 py-6">
      <Link href={href} onClick={onNavigate} className="relative block aspect-[4/5] w-24 shrink-0 overflow-hidden bg-paper">
        <BrandImage image={image} fill sizes="96px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={href} onClick={onNavigate} className="block truncate text-body font-medium">
              {line.product.name}
            </Link>
            <p className="text-label text-mute">
              {line.colorName} · Size {line.size}
            </p>
          </div>
          <p className="shrink-0 text-body tabular-nums">{formatMoney(line.lineTotal)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <QuantityStepper
            size="sm"
            allowZero
            value={line.quantity}
            onChange={(next) => setQuantity(cartLine, next)}
            label={`Quantity for ${line.product.name}`}
          />
          <button type="button" onClick={() => removeItem(cartLine)} className="link-draw pb-0.5 text-label text-mute">
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

export function BagDrawer() {
  const { order, count, isOpen, closeBag, isHydrated } = useCart();
  const panelRef = useModal(isOpen, closeBag);
  const isEmpty = isHydrated && order.lines.length === 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="bag"
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            type="button"
            aria-label="Close bag"
            tabIndex={-1}
            onClick={closeBag}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[28rem] flex-col bg-ivory text-ink shadow-[0_0_60px_rgba(17,17,17,0.12)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <header className="flex h-16 shrink-0 items-center justify-between border-b border-line px-6 lg:h-[4.5rem]">
              <h2 id="bag-title" className="eyebrow">
                Your bag {count > 0 && <span className="text-mute">({count})</span>}
              </h2>
              <button
                type="button"
                onClick={closeBag}
                className="-mr-2 inline-flex size-11 items-center justify-center"
                aria-label="Close bag"
              >
                <X className="size-5" strokeWidth={1.25} />
              </button>
            </header>

            {isEmpty ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="font-serif text-title font-light">Your bag is empty.</p>
                <p className="mt-3 max-w-xs text-body text-mute">
                  Pieces made slowly, chosen with intention. Begin with the collection.
                </p>
                <ButtonLink href="/shop" onClick={closeBag} className="mt-10">
                  Discover the collection
                </ButtonLink>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {order.lines.map((line) => (
                    <BagLine key={`${line.product.slug}-${line.colorName}-${line.size}`} line={line} onNavigate={closeBag} />
                  ))}
                </ul>
                <footer className="shrink-0 border-t border-line px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                  <dl className="flex items-baseline justify-between">
                    <dt className="eyebrow">Subtotal</dt>
                    <dd className="text-lede tabular-nums">{formatMoney(order.subtotal)}</dd>
                  </dl>
                  <p className="mt-2 text-label text-mute">Delivery is confirmed at checkout.</p>
                  <ButtonLink href="/checkout" onClick={closeBag} className="mt-6 w-full">
                    Proceed to checkout
                  </ButtonLink>
                  <button
                    type="button"
                    onClick={closeBag}
                    className="mt-4 w-full py-2 text-center text-label uppercase tracking-[0.2em] text-mute"
                  >
                    Continue shopping
                  </button>
                  <DemoNote className="mt-4 justify-center" />
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
