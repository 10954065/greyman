import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProductDetail } from "@/components/product/product-detail";
import { ProductJsonLd } from "@/components/product/product-json-ld";
import { ProductSkeleton } from "@/components/product/product-skeleton";
import { RelatedProducts } from "@/components/product/related-products";
import {
  getCollectionForCategory,
  getProduct,
  getProducts,
  imagesForColor,
  productHref,
} from "@/lib/catalog/repository";

type Params = { slug: string; color?: string[] };

/** Prerender every product and every non-default colourway. */
export function generateStaticParams(): Params[] {
  return getProducts().flatMap((product) => [
    { slug: product.slug, color: [] },
    ...product.colors.slice(1).map((color) => ({ slug: product.slug, color: [color.id] })),
  ]);
}

/** Resolves the route or returns null for anything not in the catalogue. */
function resolve({ slug, color }: Params) {
  const product = getProduct(slug);
  if (!product) return null;
  if (color && color.length > 1) return null;
  const requested = color?.[0];
  const match = requested ? product.colors.find((option) => option.id === requested) : product.colors[0];
  // The default colourway lives at the bare URL only, so each page has one address.
  if (!match || (requested && match.id === product.colors[0].id)) return null;
  return { product, color: match };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const resolved = resolve(await params);
  if (!resolved) return {};
  const { product, color } = resolved;
  const title = product.colors.length > 1 ? `${product.name}, ${color.name}` : product.name;
  const image = imagesForColor(product, color.id)[0];
  return {
    title,
    description: `${product.descriptor}. ${product.description}`,
    alternates: { canonical: productHref(product, color.id) },
    openGraph: {
      title: `${title} — GREYMAN`,
      description: product.description,
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
  };
}

/** Reads the URL inside a Suspense boundary so the route shell stays shared. */
async function ProductContent({ params }: { params: Promise<Params> }) {
  const resolved = resolve(await params);
  if (!resolved) notFound();
  const { product, color } = resolved;
  const categoryLabel = getCollectionForCategory(product.category)?.categoryLabel ?? "Shop";

  return (
    <>
      <ProductJsonLd product={product} color={color} />
      <div className="pb-[var(--spacing-section)] lg:pt-6">
        <ProductDetail product={product} initialColorId={color.id} categoryLabel={categoryLabel} />
      </div>
      <RelatedProducts product={product} />
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}
