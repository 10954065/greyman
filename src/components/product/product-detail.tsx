"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { Disclosure } from "@/components/ui/disclosure";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCart } from "@/lib/cart/cart-context";
import { isProductAvailable } from "@/lib/catalog/query";
import { imagesForColor, productHref, resolveColor } from "@/lib/catalog/repository";
import { formatMoney } from "@/lib/money";
import type { Product } from "@/types/catalog";

import { ProductGallery } from "./product-gallery";
import { SizeGuide } from "./size-guide";

type ProductDetailProps = {
  product: Product;
  initialColorId: string;
  categoryLabel: string;
};

export function ProductDetail({ product, initialColorId, categoryLabel }: ProductDetailProps) {
  const [colorId, setColorId] = useState(initialColorId);
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const sizeGroupRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();
  const sizeLabelId = useId();
  const colorLabelId = useId();

  const color = resolveColor(product, colorId);
  const gallery = imagesForColor(product, color.id);
  const isAvailable = isProductAvailable(product);

  const selectColor = (id: string) => {
    setColorId(id);
    // Keep the URL shareable without a navigation round-trip.
    window.history.replaceState(null, "", productHref(product, id));
  };

  const selectSize = (value: string) => {
    setSize(value);
    setSizeError(false);
  };

  const handleAdd = () => {
    if (!size) {
      setSizeError(true);
      sizeGroupRef.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
      return;
    }
    addItem({ productSlug: product.slug, colorId: color.id, size, quantity });
    setQuantity(1);
  };

  const availabilityText = !isAvailable
    ? "Currently unavailable"
    : size
      ? `Size ${size} available`
      : "Available in most sizes";

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-7 lg:pl-[var(--spacing-gutter)]">
        <ProductGallery key={color.id} images={gallery} productName={product.name} />
      </div>

      <div className="container-site pt-8 lg:col-span-5 lg:px-0 lg:pt-0">
        <div className="lg:sticky lg:top-28 lg:pr-[var(--spacing-gutter)]">
          <nav aria-label="Breadcrumb" className="text-label text-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/shop" className="link-draw pb-0.5">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/shop?category=${product.category}`} className="link-draw pb-0.5">
                  {categoryLabel}
                </Link>
              </li>
            </ol>
          </nav>

          <p className="mt-8 eyebrow text-mute">
            {product.collection}
            {product.note && ` · ${product.note}`}
          </p>
          <h1 className="mt-3 font-serif text-headline font-light">{product.name}</h1>
          <p className="mt-2 text-body text-mute">{product.descriptor}</p>

          <p className="mt-6 text-lede tabular-nums">{formatMoney(product.price)}</p>
          <DemoNote className="mt-2" />

          {/* Colour */}
          <div className="mt-10" role="radiogroup" aria-labelledby={colorLabelId}>
            <p id={colorLabelId} className="eyebrow">
              Colour <span className="ml-2 font-normal tracking-normal normal-case text-mute">{color.name}</span>
            </p>
            <div className="mt-4 flex gap-3">
              {product.colors.map((option) => {
                const isActive = option.id === color.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    aria-label={option.name}
                    onClick={() => selectColor(option.id)}
                    className={`inline-flex size-11 items-center justify-center rounded-full border transition-colors ${
                      isActive ? "border-ink" : "border-transparent hover:border-line"
                    }`}
                  >
                    <span
                      className="block size-7 rounded-full border border-ink/15"
                      style={{ backgroundColor: option.swatch }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p id={sizeLabelId} className="eyebrow">
                Size {size && <span className="ml-2 font-normal tracking-normal normal-case text-mute">{size}</span>}
              </p>
              <SizeGuide system={product.sizeSystem} productName={product.name} />
            </div>
            <div
              ref={sizeGroupRef}
              role="radiogroup"
              aria-labelledby={sizeLabelId}
              aria-describedby={sizeError ? `${sizeLabelId}-error` : undefined}
              className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5"
            >
              {product.sizes.map((value) => {
                const isSoldOut = product.soldOutSizes.includes(value);
                const isActive = value === size;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    disabled={isSoldOut}
                    onClick={() => selectSize(value)}
                    aria-label={isSoldOut ? `${value}, sold out` : value}
                    className={`h-12 border text-label transition-colors duration-300 disabled:cursor-not-allowed disabled:text-mute/50 disabled:line-through ${
                      isActive ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
            <p id={`${sizeLabelId}-error`} role="alert" className="mt-3 min-h-5 text-label text-error">
              {sizeError ? "Please select a size." : ""}
            </p>
          </div>

          {/* Quantity + add */}
          <div className="mt-2 flex items-stretch gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} label="Quantity" />
            <Button onClick={handleAdd} disabled={!isAvailable} className="flex-1">
              {isAvailable ? "Add to bag" : "Unavailable"}
            </Button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-label text-charcoal">
            <span
              aria-hidden="true"
              className={`inline-block size-1.5 rounded-full ${isAvailable ? "bg-[#4f6b4a]" : "bg-mute"}`}
            />
            {availabilityText}
          </p>

          <div className="mt-10 border-t border-line">
            <Disclosure title="Description" defaultOpen>
              <p>{product.description}</p>
            </Disclosure>
            <Disclosure title="Details">
              <ul className="space-y-2">
                {product.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] block h-px w-3 shrink-0 bg-mute" />
                    {detail}
                  </li>
                ))}
              </ul>
            </Disclosure>
            <Disclosure title="Care">
              <ul className="space-y-2">
                {product.care.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </Disclosure>
            <Disclosure title="Delivery & returns">
              <p>
                Delivery options and fees are confirmed at checkout. Greyman&rsquo;s returns and exchange policy will be
                published here before launch. See <Link href="/shipping" className="underline underline-offset-4">shipping</Link>{" "}
                and <Link href="/returns" className="underline underline-offset-4">returns</Link>.
              </p>
            </Disclosure>
          </div>
        </div>
      </div>
    </div>
  );
}
